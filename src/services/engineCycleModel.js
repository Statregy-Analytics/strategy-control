import { numberInputValue } from './numberInputValue.js'

export const cycleStatuses = {
  Scheduled: 'Agendado',
  OnHold: 'Em espera',
  Running: 'Em andamento',
  Closed: 'Encerrado',
}
export const momentOptions = [
  { label: 'Primeira', value: 'FirstUpdate' },
  { label: 'Última', value: 'LastUpdate' },
]
export const cycleEditable = (cycle) =>
  ['Scheduled', 'OnHold'].includes(cycle?.status) && cycle?.initialIndex == null
export function cycleDraft(cycle) {
  return {
    target: cycle?.targetPercent ?? null,
    startDate: cycle?.start?.date || '',
    startMoment: cycle?.start?.moment || 'FirstUpdate',
    endDate: cycle?.closing?.date || '',
    endMoment: cycle?.closing?.moment || 'LastUpdate',
    next: Boolean(cycle?.startsAtUtc) && !cycle?.start,
  }
}
export function validEngineDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false
  const value = Date.parse(date + 'T00:00:00Z')
  return Number.isFinite(value) && new Date(value).toISOString().slice(0, 10) === date
}
export function engineMomentAt(date, moment, interval = 15, action = '') {
  const minutes = numberInputValue(interval)
  if (
    !validEngineDate(date) ||
    !['FirstUpdate', 'LastUpdate'].includes(moment) ||
    !Number.isInteger(minutes) ||
    minutes < 1 ||
    minutes > 1440
  )
    return null
  const start = Date.parse(date + 'T00:00:00-03:00')
  const offset =
    moment === 'FirstUpdate'
      ? 0
      : action === 'Pause'
        ? 1440
        : (Math.floor(1440 / minutes) - 1) * minutes
  return start + offset * 60000
}
export function nextEngineWindow(interval, now = Date.now()) {
  const date = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
  const start = engineMomentAt(date, 'FirstUpdate', interval)
  if (start === null) return null
  const next = start + (Math.floor((now - start) / (interval * 60000)) + 1) * interval * 60000
  return next <= engineMomentAt(date, 'LastUpdate', interval) ? next : start + 86400000
}
export function cyclePayload(form, interval = 15, now = Date.now()) {
  const target = numberInputValue(form.target)
  if (target === null || target <= -100) throw Error('Informe um alvo maior que -100%.')
  const start = form.next
    ? nextEngineWindow(interval, now)
    : engineMomentAt(form.startDate, form.startMoment, interval)
  const closing = engineMomentAt(form.endDate, form.endMoment, interval)
  if (start === null || closing === null) throw Error('Confira as datas e a atualização do dia.')
  if (start <= now) throw Error('O início do ciclo deve estar no futuro.')
  if (closing <= start) throw Error('O fechamento deve ser posterior ao início do ciclo.')
  return {
    targetPercent: target,
    ...(form.next
      ? { startAtNextUpdate: true }
      : { start: { date: form.startDate, moment: form.startMoment } }),
    closing: { date: form.endDate, moment: form.endMoment },
  }
}
export function schedulePayload(form, status, interval, now = Date.now()) {
  if (!['Active', 'Paused'].includes(status))
    throw Error('Atualize o estado do motor antes de programar.')
  if (form.next) return undefined
  const at = engineMomentAt(
    form.date,
    form.moment,
    interval,
    status === 'Active' ? 'Pause' : 'Start',
  )
  if (at === null || at <= now) throw Error('Escolha uma atualização futura para a programação.')
  return { at: { date: form.date, moment: form.moment } }
}
export function cycleMomentLabel(value) {
  if (!validEngineDate(value?.date)) return '—'
  return `${value.date.split('-').reverse().join('/')} · ${momentOptions.find((option) => option.value === value.moment)?.label || '—'}`
}

export function cycleFinalIndex(cycle, operation) {
  if (cycle?.kind === 'NoCycle') return numberInputValue(cycle.sovereignFinalIndex)
  // A manual engine close does not apply the sovereign target. The frozen
  // operation index is the actual cycle end only when both reference the same window.
  if (
    cycle?.status === 'Closed' &&
    operation?.status === 'Closed' &&
    cycle.closingAtUtc &&
    Date.parse(cycle.closingAtUtc) === Date.parse(operation.lastWindowStartUtc)
  )
    return numberInputValue(operation.currentIndex)
  if (cycle?.status === 'Closed') {
    const planned = engineMomentAt(
      cycle.closing?.date,
      cycle.closing?.moment,
      Number(operation?.configuration?.updateIntervalMinutes) || 15,
    )
    if (planned !== Date.parse(cycle.closingAtUtc)) return null
  }
  return numberInputValue(cycle?.sovereignFinalIndex)
}

// Calendar gaps are display rows, never synthetic cycles sent back to the API.
// Restrict historical gaps to complete local dates that the two cycle bounds prove.
export function cycleDisplayRows(cycles, operation) {
  const ordered = [...cycles].sort((a, b) => Number(a.sequence) - Number(b.sequence)),
    rows = []
  for (let i = 0; i < ordered.length; i++) {
    const cycle = ordered[i],
      next = ordered[i + 1]
    rows.push(cycle)
    if (
      cycle.status !== 'Closed' ||
      cycle.closing?.moment !== 'LastUpdate' ||
      !validEngineDate(cycle.closing.date)
    )
      continue
    const start = new Date(Date.parse(cycle.closing.date + 'T00:00:00Z') + 86400000)
      .toISOString()
      .slice(0, 10)
    const nextDate =
      next?.start?.moment === 'FirstUpdate' && validEngineDate(next.start.date)
        ? next.start.date
        : null
    const end = nextDate
      ? new Date(Date.parse(nextDate + 'T00:00:00Z') - 86400000).toISOString().slice(0, 10)
      : null
    if (!end || end < start) continue
    rows.push({
      id: 'gap-' + cycle.id,
      kind: 'NoCycle',
      start: { date: start },
      closing: { date: end },
      initialIndex: cycleFinalIndex(cycle, operation),
      sovereignFinalIndex: numberInputValue(next.initialIndex),
      status: next.initialIndex == null && !operation?.currentCycle ? 'Running' : 'Closed',
    })
  }
  if (
    operation &&
    !operation.currentCycle &&
    ['Active', 'Paused'].includes(operation.status) &&
    !rows.some((row) => row.kind === 'NoCycle' && row.status === 'Running')
  ) {
    const row = {
      id: 'current-no-cycle',
      kind: 'NoCycle',
      start: null,
      closing: null,
      initialIndex: null,
      sovereignFinalIndex: null,
      status: 'Running',
    }
    const upcoming = rows.findIndex((item) => ['Scheduled', 'OnHold'].includes(item.status))
    if (upcoming >= 0) rows.splice(upcoming, 0, row)
    else rows.push(row)
  }
  return rows.reverse()
}

export function cycleClosingLabel(cycle, interval) {
  const actual = Date.parse(cycle?.closingAtUtc)
  if (
    cycle?.status === 'Closed' &&
    Number.isFinite(actual) &&
    actual !== engineMomentAt(cycle.closing?.date, cycle.closing?.moment, interval)
  )
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      dateStyle: 'short',
      timeStyle: 'short',
    }).format(actual)
  return cycleMomentLabel(cycle?.closing)
}
