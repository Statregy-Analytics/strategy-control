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
    cycleId: cycle?.id ?? null,
    cycleStatus: cycle?.status ?? null,
    startMoment: cycle?.start?.moment ?? null,
    cycleStartsAt: cycle?.startsAtUtc ?? null,
    closingMoment: cycle?.closing?.moment ?? 'LastUpdate',
    noCycle: Boolean(operation) && !cycle,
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
    startDate: cycle?.start?.date ?? engineDate(cycle?.startsAtUtc),
    endDate: cycle?.closing?.date ?? engineDate(cycle?.closingAtUtc),
    closingAt: cycle?.closingAtUtc ?? null,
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
    noCycle: Boolean(operation) && !cycle,
    cycleSequence: cycle?.sequence ?? null,
    index: current,
    target: cycle?.targetPercent ?? null,
    finalIndex: cycle?.sovereignFinalIndex ?? null,
    startDate: cycle?.start?.date ?? engineDate(cycle?.startsAtUtc),
    endDate: cycle?.closing?.date ?? engineDate(cycle?.closingAtUtc),
    cycleStart: cycle?.startsAtUtc ?? null,
    cycleEnd: cycle?.closingAtUtc ?? null,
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
  const interval = numberInputValue(form.interval)
  const positive = n('positive'),
    negative = n('negative'),
    intensity = n('intensity')
  const dailyCeiling = n('dailyCeiling'),
    dailyFloor = n('dailyFloor')
  const monthlyCeiling = n('monthlyCeiling'),
    monthlyFloor = n('monthlyFloor')
  if (interval !== null && (!Number.isInteger(interval) || interval < 1 || interval > 1440))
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
    ...(interval === null ? {} : { updateIntervalMinutes: interval }),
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
// Chart Cycle bounds can be identical or end at the final applied window.
// History uses an exclusive upper bound; use its native cycle filter instead.
export function engineHistoryFilters(chart) {
  if (chart?.period === 'Cycle') {
    const pointIds = [
      ...new Set((chart.points || []).map((point) => point.cycleId).filter(Boolean)),
    ]
    const ids = pointIds.length
      ? pointIds
      : [...new Set((chart.cycles || []).map((cycle) => cycle.cycleId).filter(Boolean))]
    if (ids.length === 1) return { cycleId: ids[0] }
    if (!ids.length && !(chart.points || []).length) return null
    throw Error('Não foi possível identificar o ciclo deste histórico. Atualize a consulta.')
  }
  const from = chart?.fromUtc,
    to = chart?.toUtc
  if (
    (from && !Number.isFinite(Date.parse(from))) ||
    (to && !Number.isFinite(Date.parse(to))) ||
    (from && to && Date.parse(from) >= Date.parse(to))
  )
    throw Error('O intervalo do histórico está indisponível. Atualize a consulta.')
  return { ...(from ? { fromUtc: from } : {}), ...(to ? { toUtc: to } : {}) }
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
  const indices = new Set([
    'appliedIndex',
    'previousIndex',
    'rawIndex',
    'dailyCeiling',
    'dailyFloor',
    'monthlyCeiling',
    'monthlyFloor',
    'effectiveCeiling',
    'effectiveFloor',
  ])
  const format = (value, field) => {
    if (typeof value === 'boolean') return value ? 'Sim' : 'Não'
    const n = numberInputValue(value)
    if (n === null) return value ?? '—'
    const digits = indices.has(field)
      ? 4
      : ['linkedValueTotal', 'accumulatedResult'].includes(field)
        ? 2
        : field?.endsWith('Percent')
          ? 4
          : 0
    return n.toLocaleString('pt-BR', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    })
  }
  return rows.map((row) => ({
    id: row.id,
    label: [
      engineTime(row.windowStartUtc),
      ...(Object.hasOwn(row, 'cycleId')
        ? [row.cycleId && row.cycleSequence != null ? 'Ciclo ' + row.cycleSequence : 'Sem ciclo']
        : []),
      ...(row.kind === 'NotExecuted'
        ? [
            'Não executada: ' +
              ({ Paused: 'motor pausado', SystemUnavailable: 'sistema indisponível' }[
                row.notExecutedReason
              ] || 'motivo indisponível'),
          ]
        : []),
    ].join(' · '),
    values: fields.map((field, index) =>
      index === 17
        ? row.dampingBandFromPercent == null || row.dampingBandToPercent == null
          ? '—'
          : `${format(row.dampingBandFromPercent)}% a ${format(row.dampingBandToPercent)}%`
        : index === 18
          ? format(row.kind === 'SovereignClosing')
          : field === 'direction'
            ? { Positive: 'Positiva', Negative: 'Negativa', Neutral: 'Neutra' }[row[field]] || '—'
            : `${format(row[field], field)}${field?.endsWith('Percent') && engineValue(row[field]) !== null ? '%' : ''}`,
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
          : Number(row[field]).toLocaleString(
              'pt-BR',
              field.endsWith('Index')
                ? { minimumFractionDigits: 4, maximumFractionDigits: 4 }
                : field.endsWith('Percent')
                  ? { minimumFractionDigits: 4, maximumFractionDigits: 4 }
                  : { maximumFractionDigits: 0 },
            ) + (field.endsWith('Percent') ? '%' : ''),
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
    return {
      id: [row.periodStartUtc, row.periodEndUtc || '', row.cycleId || 'no-cycle'].join('|'),
      label:
        engineTime(row.periodStartUtc) +
        (row.cycleSequence != null ? ' · Ciclo ' + row.cycleSequence : ''),
      cells,
    }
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
      'engine.cycle_start_ambiguous': 'Escolha uma data de início ou a próxima atualização.',
      'engine.cycle_start_in_past': 'O início do ciclo deve estar no futuro.',
      'engine.cycle_closing_before_start': 'O fechamento deve ser posterior ao início.',
      'engine.cycle_closing_in_past': 'O fechamento deve estar no futuro.',
      'engine.cycle_moment_invalid': 'Escolha Primeira ou Última atualização.',
      'engine.cycle_change_empty': 'Altere o alvo ou o fechamento do ciclo.',
      'engine.cycle_overlaps': 'Este período coincide com outro ciclo. Revise as datas.',
      'engine.cycle_already_started': 'O ciclo já começou. Atualize a lista.',
      'engine.cycle_not_running': 'O ciclo não está em andamento. Atualize a consulta.',
      'engine.cycle_not_closed': 'A planilha fica disponível após o encerramento do ciclo.',
      'engine.cycle_target_invalid': 'Informe um alvo maior que -100%.',
      'engine.schedule_moment_invalid': 'Escolha Primeira ou Última atualização.',
      'engine.scheduled_change_in_past': 'A programação deve estar no futuro.',
      'engine.scheduled_change_exists':
        'Já existe uma programação. Cancele-a antes de programar outra.',
      'engine.scheduled_change_not_found':
        'A programação já não está disponível. Atualize o motor.',
      'engine.initial_index_not_allowed': 'A retomada não aceita um novo índice inicial.',
      'engine.initial_index_already_set': 'O índice inicial já foi definido. Atualize o motor.',
      'engine.index_not_set': 'Defina o índice inicial antes de iniciar o motor.',
      'engine.close_contracts_choice_required':
        'Escolha o destino dos contratos conectados antes de encerrar.',
      'engine.close_contracts_choice_invalid': 'Confira o destino dos contratos conectados.',
      'engine.close_target_required': 'Informe o motor de destino.',
      'engine.close_target_same_engine': 'Escolha outro motor como destino.',
      'engine.close_target_not_found': 'O motor de destino não está disponível.',
      'engine.close_target_not_active': 'O motor de destino precisa estar ativo.',
      'engine.closed': 'O motor está encerrado e não pode ser alterado.',
      'engine.configuration_invalid': 'Revise os parâmetros obrigatórios da configuração.',
      'contract_engine.not_connected': 'O contrato já não está conectado ao motor.',
    }[code] ||
    (error?.response?.status === 401
      ? 'Sua sessão expirou. Entre novamente.'
      : error?.response?.status === 403
        ? 'Você não tem permissão para esta ação.'
        : 'Não foi possível concluir a operação do motor. Tente novamente.')
  )
}

export function engineAlertText(alert) {
  const labels = {
    'engine.damping_zone_disabled':
      'A zona de amortecimento está desativada: as chances não mudam perto dos limites diários.',
    'engine.without_cycle':
      'O motor está rodando sem ciclo: não há alvo nem fechamento até um ciclo começar.',
    'engine.cycle_chances_against_target':
      'As chances direcionais estão contrárias ao alvo do ciclo.',
    'engine.current_index_outside_daily_band': 'O índice atual está fora da nova faixa diária.',
    'engine.current_index_outside_monthly_band': 'O índice atual está fora da nova faixa mensal.',
  }
  if (alert?.code === 'engine.cycle_target_not_positive') {
    const value = String(alert.message || '').match(/is\s+(-?\d+(?:\.\d+)?)\s*%/i)?.[1]
    return (
      'O alvo do ciclo é zero ou negativo' +
      (value ? ': ' + Number(value).toLocaleString('pt-BR') + '%.' : '.')
    )
  }
  return labels[alert?.code] || alert?.message || 'Há um aviso na configuração do motor.'
}
