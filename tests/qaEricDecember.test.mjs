import test from 'node:test'
import assert from 'node:assert/strict'
import { bankAccountEntry, validBankAccountEntry } from '../src/services/bankAccountEntry.js'
import { validReceiptFile } from '../src/services/receiptFile.js'
import {
  contractPendingFields,
  missingContractOptionals,
  contractApiIssues,
} from '../src/services/contractValidation.js'
import { marketSetSelection, recentMarketSets, normalizeMarketRegions } from '../src/services/contractMarketSets.js'
test('bank entry masks typing and paste, enforces 4 plus 13, and permits X only as final digit', () => {
  assert.deepEqual(bankAccountEntry('0001 / 123456-7'), {
    branch: '0001',
    accountNumber: '123456',
    accountDigit: '7',
    text: '0001 / 123456-7',
  })
  assert.equal(bankAccountEntry('0001123456X').text, '0001 / 123456-X')
  assert.equal(bankAccountEntry('000112345678901234567890').accountNumber.length, 12)
  assert.equal(validBankAccountEntry(bankAccountEntry('00011234567')), true)
  assert.equal(validBankAccountEntry(bankAccountEntry('0001')), false)
  assert.equal(bankAccountEntry('abc0001#123456!7').text, '0001 / 123456-7')
})
test('receipts accept PDF/PNG/JPEG and reject empty, text or mismatched content types', () => {
  for (const [name, type] of [
    ['a.pdf', 'application/pdf'],
    ['a.png', 'image/png'],
    ['a.jpeg', 'image/jpeg'],
    ['a.JPG', 'image/jpeg'],
  ])
    assert.equal(validReceiptFile({ name, type, size: 10 }), true)
  for (const file of [
    { name: 'a.pdf', size: 0 },
    { name: 'a.txt', size: 10 },
    { name: 'a.png', type: 'text/html', size: 10 },
  ])
    assert.equal(validReceiptFile(file), false)
})
const form = () => ({
  name: 'QA',
  startDate: '2026-12-04',
  currencyId: 'brl',
  initialContractualCapital: 100,
  initialCapitalOriginId: 'value',
  primaryEngineId: 'engine',
  initialContractStatusId: 'status',
  financialNotes: 'Fictício',
  clientAllocations: [{ clientId: 'customer', allocatedAmount: 100 }],
})
test('contract mandatory fields exclude optional assets/documents and clear as each field is fixed', () => {
  const origins = [{ id: 'value', code: 'CONTRACT_VALUE' }]
  assert.deepEqual(contractPendingFields(form(), 1, 'Year', origins), [])
  const draft = form()
  draft.name = ''
  draft.clientAllocations = []
  draft.primaryEngineId = null
  const errors = contractPendingFields(draft, 1, 'Year', origins)
  assert.deepEqual(
    errors.map((x) => x.field),
    ['name', 'primaryEngineId', 'clientAllocations'],
  )
  draft.name = 'Corrected'
  assert.equal(contractPendingFields(draft, 1, 'Year', origins).length, 2)
  assert.equal(missingContractOptionals(0, 0).length, 2)
  assert.equal(missingContractOptionals(1, 0).length, 1)
  assert.equal(missingContractOptionals(1, 1).length, 0)
  assert.equal(
    contractApiIssues({
      response: { data: { errors: [{ field: 'Name', message: 'sensitive' }] } },
    })[0].card,
    'Informações Básicas',
  )
})
test('market combinations have stable identity independent of order and exact approved exchange counts', () => {
  const result = marketSetSelection(['JP', 'US', 'EURONEXT', 'US'])
  assert.equal(result.name, 'EUA + Euronext + Japão')
  assert.equal(result.exchangeCount, 12)
  assert.equal(result.marketCount, 3)
  assert.equal(result.signature, marketSetSelection(['EURONEXT', 'US', 'JP']).signature)
  assert.equal(marketSetSelection(['unknown']).marketCount, 0)
  assert.deepEqual(
    recentMarketSets([
      { id: 'a', createdAtUtc: '2026-12-01' },
      { id: 'b', lastUsedAtUtc: '2026-12-04' },
    ]).map((x) => x.id),
    ['b', 'a'],
  )
})

test('API composition requirement points to the existing universe card without leaking server messages', () => {
  const [issue] = contractApiIssues({
    response: {
      data: {
        errors: [
          {
            field: 'strategicComposition',
            code: 'contract.strategic_composition_required',
            message: 'private',
          },
        ],
      },
    },
  })
  assert.equal(issue.card, 'Universo de Ativos do Contrato')
  assert.equal(issue.label, 'Composição Estratégica')
  assert.equal(issue.message.includes('private'), false)
})


test('server market IDs and exchange counts are preserved without deriving HTTP IDs from Figma labels', () => {
  const regions = normalizeMarketRegions([
    { id: 'japan-id', code: 'JAPAN', name: 'Japão', displayOrder: 9, exchangeCount: 1, exchanges: [{ name: 'Tóquio' }] },
    { id: 'usa-id', code: 'UNITED_STATES', name: 'EUA', displayOrder: 6, exchangeCount: 4, exchanges: [{ name: 'NASDAQ' }, { name: 'NYSE' }, { name: 'NYSE American' }, { name: 'CBOE' }] },
  ])
  const selection = marketSetSelection(['JAPAN','UNITED_STATES'], regions)
  assert.deepEqual(selection.regionIds, ['usa-id','japan-id'])
  assert.equal(selection.exchangeCount, 5)
  assert.equal(selection.name, 'EUA + Japão')
})
test('bank validation accepts optional check digit and enforces combined account length', () => {
  assert.equal(validBankAccountEntry({ branch: '0001', accountNumber: '1234567890123', accountDigit: null }), true)
  assert.equal(validBankAccountEntry({ branch: '0001', accountNumber: '1234567890123', accountDigit: 'X' }), false)
  assert.equal(validBankAccountEntry({ branch: '000', accountNumber: '1' }), false)
  assert.equal(validBankAccountEntry(bankAccountEntry('00011')), true)
})
