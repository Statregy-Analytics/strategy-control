import test from 'node:test'
import assert from 'node:assert/strict'
import {
  availableIndexedValue,
  indexedWalletRow,
  contractEngineState,
} from '../src/services/indexedProjection.js'
import { projectClientContract } from '../src/services/clientProfileProjection.js'

test('participant position belongs to that participant and respects calculation status', () => {
  const dto = {
    currentBalance: 999999,
    participants: [
      { clientId: 'a', currentValue: { calculationStatus: 'Available', value: 120 } },
      { clientId: 'b', currentValue: { calculationStatus: 'NotAvailable', value: 80 } },
    ],
  }
  assert.equal(projectClientContract(dto, 'a').currentValue, 120)
  assert.equal(projectClientContract(dto, 'b').currentValue, null)
  assert.equal(projectClientContract(dto, 'c'), null)
  assert.equal(projectClientContract(dto, 'a').blockedValue, null)
})
test('metric status is authoritative and preserves genuine zero', () => {
  assert.equal(availableIndexedValue({ calculationStatus: 'Available', value: 0 }), 0)
  assert.equal(
    availableIndexedValue({ status: 'Available', calculationStatus: 'NotAvailable', value: 10 }),
    null,
  )
  for (const value of [null, '', false, Infinity])
    assert.equal(availableIndexedValue({ calculationStatus: 'Available', value }), null)
})
test('Strategy uses server variation including losses; no invented zero on unavailable engine', () => {
  const row = { total: 999, yieldPercentage: 0, yieldAmount: 0 }
  const item = {
    variation: {
      status: 'Available',
      percentage: -1.2,
      amount: -12,
      source: 'IndexedVariationEngine',
    },
  }
  const result = indexedWalletRow(row, item, 'strategy')
  assert.equal(result.yieldPercentage, -1.2)
  assert.equal(result.yieldAmount, -12)
  assert.equal(result.total, 999)
  const unavailable = indexedWalletRow(
    row,
    { variation: { status: 'NotAvailable', percentage: 10, amount: 12 } },
    'strategy',
  )
  assert.equal(unavailable.yieldPercentage, null)
  assert.equal(unavailable.yieldAmount, null)
  assert.equal(indexedWalletRow(row, item, 'deposit'), row)
})
test('contract badges distinguish connection state from current operational state', () => {
  assert.equal(
    contractEngineState({ connectionStatus: 'Connected' }, { status: 'Paused' }),
    'Pausado',
  )
  assert.equal(
    contractEngineState({ connectionStatus: 'Connected' }, { status: 'Active' }),
    'Ativo',
  )
  assert.equal(
    contractEngineState({ connectionStatus: 'Disconnected' }, { status: 'Active' }),
    'Encerrado',
  )
  assert.equal(
    contractEngineState({ connectionStatus: 'PendingConnection' }, { status: 'Active' }),
    'Conexão pendente',
  )
  assert.equal(contractEngineState({ connectionStatus: 'Connected' }, null), 'Conectado')
})
