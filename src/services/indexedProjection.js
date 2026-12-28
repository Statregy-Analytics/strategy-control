import { numberInputValue } from './numberInputValue.js'

export function availableIndexedValue(metric) {
  if (!metric || typeof metric !== 'object') return null
  const status = Object.hasOwn(metric, 'calculationStatus')
    ? metric.calculationStatus
    : metric.status
  return status === 'Available' ? numberInputValue(metric.value) : null
}

// The API owns monetary consolidation and variation. Never recompute them from
// an engine index, other customers' balances, or a sum of native currencies.
export function indexedWalletRow(row, item, type) {
  if (type !== 'strategy' || !Object.hasOwn(item, 'variation')) return row
  const variation = item.variation
  const available = variation?.status === 'Available'
  return {
    ...row,
    yieldPercentage: available ? numberInputValue(variation.percentage) : null,
    yieldAmount: available ? numberInputValue(variation.amount) : null,
    variationAsOfUtc: variation?.asOfUtc ?? null,
    valueSource: variation?.source ?? null,
  }
}

export function contractEngineState(binding, operation) {
  if (!binding) return 'Não conectado'
  if (binding.connectionStatus === 'Disconnected') return 'Encerrado'
  if (binding.connectionStatus === 'PendingConnection') return 'Conexão pendente'
  if (binding.connectionStatus === 'Failed') return 'Falha na conexão'
  if (binding.connectionStatus !== 'Connected') return '—'
  return (
    { Active: 'Ativo', Paused: 'Pausado', Closed: 'Encerrado' }[operation?.status] || 'Conectado'
  )
}

export function primaryEngineBinding(rows) {
  const candidates = (Array.isArray(rows) ? rows : []).filter((row) => row.role === 'Primary')
  return (
    candidates.find((row) => row.connectionStatus === 'Connected') ||
    candidates.find((row) => row.connectionStatus === 'PendingConnection') ||
    candidates
      .filter((row) => row.connectionStatus === 'Disconnected')
      .sort(
        (a, b) =>
          Date.parse(b.disconnectedAtUtc || b.connectedAtUtc || '') -
          Date.parse(a.disconnectedAtUtc || a.connectedAtUtc || ''),
      )[0] ||
    candidates[0] ||
    null
  )
}
