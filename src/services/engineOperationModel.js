import { numberInputValue } from './numberInputValue.js'

// Indices are points. A missing engine result must never become a zero balance.
export function engineValue(value) {
  if (value && typeof value === 'object') {
    if (value.calculationStatus !== 'Available') return null
    return numberInputValue(value.value)
  }
  return numberInputValue(value)
}

export const engineIntervals = [1, 5, 10, 15, 30, 60, 120, 240, 360, 720, 1440].map((value) => ({
  label: value < 60 ? `${value} min` : `${value / 60} h`,
  value,
}))

export function operationForm(operation) {
  const c = operation?.configuration
  const cycle = operation?.currentCycle
  const floor = (value) => (engineValue(value) === null ? null : -Math.abs(Number(value)))
  return {
    interval: c?.updateIntervalMinutes ?? null,
    updatesPerDay: c?.updatesPerDay ?? null,
    positive: c?.baseChances?.positivePercent ?? null,
    negative: c?.baseChances?.negativePercent ?? null,
    intensity: c?.intensityPercent ?? null,
    intensityMode: c ? 'Percentual da Banda Diária' : null,
    dailyCeiling: c?.dailyBand?.ceilingPercent ?? null,
    dailyFloor: floor(c?.dailyBand?.floorPercent),
    monthlyCeiling: c?.monthlyBand?.ceilingPercent ?? null,
    monthlyFloor: floor(c?.monthlyBand?.floorPercent),
    buffer: c?.dampingEnabled ?? false,
    initialIndex: cycle?.initialIndex ?? null,
    target: cycle?.targetPercent ?? null,
    startDate: engineDate(cycle?.startsAtUtc),
    endDate: engineDate(cycle?.endsAtUtc),
    closingAt: cycle?.endsAtUtc ?? null,
    dayOpeningIndex: operation?.dayOpeningIndex ?? null,
    monthOpeningIndex: operation?.monthOpeningIndex ?? null,
    lastRun: operation?.lastWindowStartUtc ?? null,
    status: operation?.status ?? null,
  }
}
export function operationMetrics(operation) {
  const cycle = operation?.currentCycle
  const current = engineValue(operation?.currentIndex),
    initial = engineValue(cycle?.initialIndex)
  return {
    currentIndex: current,
    index: current,
    target: cycle?.targetPercent ?? null,
    finalIndex: cycle?.sovereignFinalIndex ?? null,
    startDate: engineDate(cycle?.startsAtUtc),
    endDate: engineDate(cycle?.endsAtUtc),
    cycleStart: cycle?.startsAtUtc ?? null,
    cycleEnd: cycle?.endsAtUtc ?? null,
    performancePercent:
      initial !== null && initial !== 0 && current !== null ? (current / initial - 1) * 100 : null,
    interval: operation?.configuration?.updateIntervalMinutes ?? null,
    updatedAt: operation?.lastWindowStartUtc ?? null,
  }
}
export function engineDate(value) {
  return value && Number.isFinite(Date.parse(value))
    ? new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Sao_Paulo',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
      }).format(new Date(value))
    : null
}

export function engineConfiguration(form, configuration) {
  const n = (key) => {
    const value = numberInputValue(form[key])
    if (value === null) throw Error('Preencha os parâmetros operacionais do motor.')
    return value
  }
  const interval = n('interval')
  const positive = n('positive'),
    negative = n('negative'),
    intensity = n('intensity')
  const dailyCeiling = n('dailyCeiling'),
    dailyFloor = n('dailyFloor')
  const monthlyCeiling = n('monthlyCeiling'),
    monthlyFloor = n('monthlyFloor')
  if (!Number.isInteger(interval) || interval < 1 || interval > 1440)
    throw Error('Informe um intervalo entre 1 e 1440 minutos.')
  if (
    positive < 0 ||
    negative < 0 ||
    positive > 100 ||
    negative > 100 ||
    Math.abs(positive + negative - 100) > 1e-8
  )
    throw Error('As chances positiva e negativa devem somar 100%.')
  if (
    intensity < 0 ||
    intensity > 100 ||
    dailyCeiling < 0 ||
    dailyFloor > 0 ||
    monthlyCeiling < 0 ||
    monthlyFloor > 0
  )
    throw Error('Confira a intensidade e os sinais dos limites operacionais.')
  // The approved design names five regions but does not define their thresholds.
  // Preserve server-defined bands; never invent new probability ranges.
  if (form.buffer && !configuration?.dampingBands?.length)
    throw Error('As faixas de amortecimento precisam estar definidas para ativar esta opção.')
  return {
    updateIntervalMinutes: interval,
    dailyBand: { ceilingPercent: dailyCeiling, floorPercent: Math.abs(dailyFloor) },
    monthlyBand: { ceilingPercent: monthlyCeiling, floorPercent: Math.abs(monthlyFloor) },
    intensityPercent: intensity,
    baseChances: { positivePercent: positive, negativePercent: negative },
    dampingBands: form.buffer
      ? configuration.dampingBands.map(
          ({ fromPercent, toPercent, positiveChancePercent, negativeChancePercent }) => ({
            fromPercent,
            toPercent,
            positiveChancePercent,
            negativeChancePercent,
          }),
        )
      : [],
  }
}

export const enginePeriod = {
  Hoje: 'Today',
  '7D': 'Last7Days',
  '30D': 'Last30Days',
  Mês: 'Month',
  Ciclo: 'Cycle',
  'Ciclo trimestral': 'Cycle',
  Tudo: 'All',
}
export const engineGranularity = {
  Atualização: 'Update',
  Horário: 'Hour',
  Hora: 'Hour',
  Diário: 'Day',
  Dia: 'Day',
  Semanal: 'Week',
  Semana: 'Week',
  Mensal: 'Month',
  Mês: 'Month',
}
export function engineChartPoints(chart) {
  return (chart?.points || []).flatMap((p) =>
    Number.isFinite(Date.parse(p.timeUtc)) && engineValue(p.close) !== null
      ? [
          {
            ...p,
            timestamp: p.timeUtc,
            value: engineValue(p.close),
            ...Object.fromEntries(
              ['open', 'high', 'low', 'close'].map((key) => [key, engineValue(p[key])]),
            ),
          },
        ]
      : [],
  )
}
export function engineTime(value) {
  if (!value || !Number.isFinite(Date.parse(value))) return '—'
  return new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(value))
}
export function engineUpdateColumns(rows) {
  const fields = [
    'appliedIndex',
    'previousIndex',
    'rawIndex',
    'appliedIndex',
    'effectivePositiveChancePercent',
    'effectiveNegativeChancePercent',
    'direction',
    'drawnIntensityPercent',
    'realPositiveIntensityPercent',
    'realNegativeIntensityPercent',
    'dailyCeiling',
    'dailyFloor',
    'monthlyCeiling',
    'monthlyFloor',
    'effectiveCeiling',
    'effectiveFloor',
    'dampingApplied',
    null,
    null,
    'recalculatedLinksCount',
    'linkedValueTotal',
    'accumulatedResult',
  ]
  const format = (value) =>
    typeof value === 'boolean'
      ? value
        ? 'Sim'
        : 'Não'
      : typeof value === 'number'
        ? value.toLocaleString('pt-BR', { maximumFractionDigits: 6 })
        : (value ?? '—')
  return rows.map((row) => ({
    id: row.id,
    label: engineTime(row.windowStartUtc),
    values: fields.map((field, index) =>
      index === 17
        ? row.dampingBandFromPercent == null || row.dampingBandToPercent == null
          ? '—'
          : `${format(row.dampingBandFromPercent)}% a ${format(row.dampingBandToPercent)}%`
        : index === 18
          ? format(row.kind === 'SovereignClosing')
          : field === 'direction'
            ? { Positive: 'Positiva', Negative: 'Negativa', Neutral: 'Neutra' }[row[field]] || '—'
            : `${format(row[field])}${field?.endsWith('Percent') && engineValue(row[field]) !== null ? '%' : ''}`,
    ),
  }))
}
export function engineAggregatePeriods(rows) {
  const fields = {
    '1484:83623': 'openIndex',
    '1484:83677': 'closeIndex',
    '1484:83704': 'highIndex',
    '1484:83731': 'lowIndex',
    '1484:83962': 'averagePositiveChancePercent',
    '1484:83989': 'averageNegativeChancePercent',
    '1484:84016': 'positiveCount',
    '1484:84043': 'negativeCount',
    '1484:84562': 'locksCount',
    '1484:84862': 'recalculatedLinksCount',
  }
  return rows.map((row) => {
    const cells = Object.fromEntries(
      Object.entries(fields).map(([id, field]) => [
        id,
        engineValue(row[field]) === null
          ? '—'
          : Number(row[field]).toLocaleString('pt-BR', { maximumFractionDigits: 6 }),
      ]),
    )
    cells['1484:84070'] =
      { Positive: 'Positiva', Negative: 'Negativa', Neutral: 'Neutra', Balanced: 'Equilibrada' }[
        row.predominantDirection
      ] || '—'
    cells['1484:84700'] =
      typeof row.includesSovereignClosing === 'boolean'
        ? row.includesSovereignClosing
          ? 'Sim'
          : 'Não'
        : '—'
    return { id: row.periodStartUtc, label: engineTime(row.periodStartUtc), cells }
  })
}
export function engineError(error) {
  const code = error?.response?.data?.errors?.[0]?.code
  return (
    {
      'engine.execution_in_progress': 'O motor está em atualização. Aguarde e tente novamente.',
      'engine.not_active': 'O motor não está ativo. Atualize a consulta antes de continuar.',
      'engine.chart_too_many_points':
        'Há muitas atualizações neste período. Escolha uma granularidade maior.',
      'engine.operation_not_found': 'Este motor ainda não possui configuração operacional.',
      'engine.cycle_not_open': 'O motor não possui um ciclo aberto.',
      'engine.cycle_not_started': 'O ciclo ainda não começou.',
    }[code] ||
    (error?.response?.status === 401
      ? 'Sua sessão expirou. Entre novamente.'
      : error?.response?.status === 403
        ? 'Você não tem permissão para esta ação.'
        : 'Não foi possível concluir a operação do motor. Tente novamente.')
  )
}
