import test from 'node:test'
import assert from 'node:assert/strict'
import {
  cyclePayload,
  cycleDraft,
  cycleEditable,
  engineMomentAt,
  nextEngineWindow,
  schedulePayload,
  cycleMomentLabel,
  cycleFinalIndex,
  cycleDisplayRows,
} from '../src/services/engineCycleModel.js'
import {
  operationForm,
  operationMetrics,
  engineConfiguration,
  engineError,
} from '../src/services/engineOperationModel.js'
import { primaryEngineBinding } from '../src/services/indexedProjection.js'

const now = Date.parse('2026-12-28T18:10:00Z')
const draft = { ...cycleDraft(), target: 0, startDate: '2027-01-01', endDate: '2027-03-31' }
test('cycle payload uses local date/moment, accepts zero/negative target and never sends removed timestamp fields', () => {
  const payload = cyclePayload(draft, 30, now)
  assert.deepEqual(payload, {
    targetPercent: 0,
    start: { date: '2027-01-01', moment: 'FirstUpdate' },
    closing: { date: '2027-03-31', moment: 'LastUpdate' },
  })
  assert.equal(cyclePayload({ ...draft, target: -1 }, 30, now).targetPercent, -1)
  assert.throws(() => cyclePayload({ ...draft, target: -100 }, 30, now), /-100/)
  const next = cyclePayload({ ...draft, next: true, startDate: '' }, 30, now)
  assert.equal(next.start, undefined)
  assert.equal(next.startAtNextUpdate, true)
  assert.equal(next.startsAtUtc, undefined)
  assert.equal(next.endsAtUtc, undefined)
})
test('first/last moments use Brasilia and only full windows, including next day rollover', () => {
  assert.equal(
    new Date(engineMomentAt('2027-01-01', 'FirstUpdate', 30)).toISOString(),
    '2027-01-01T03:00:00.000Z',
  )
  assert.equal(
    new Date(engineMomentAt('2027-01-01', 'LastUpdate', 30)).toISOString(),
    '2027-01-02T02:30:00.000Z',
  )
  assert.equal(
    new Date(engineMomentAt('2027-01-01', 'LastUpdate', 50)).toISOString(),
    '2027-01-02T01:30:00.000Z',
  )
  assert.equal(
    new Date(engineMomentAt('2027-01-01', 'LastUpdate', 30, 'Pause')).toISOString(),
    '2027-01-02T03:00:00.000Z',
  )
  assert.equal(new Date(nextEngineWindow(30, now)).toISOString(), '2026-12-28T18:30:00.000Z')
  assert.equal(
    new Date(nextEngineWindow(50, Date.parse('2027-01-02T01:35:00Z'))).toISOString(),
    '2027-01-02T03:00:00.000Z',
  )
  assert.equal(engineMomentAt('2027-02-30', 'FirstUpdate', 30), null)
  assert.equal(engineMomentAt('2027-01-01', 'invalid', 30), null)
})
test('invalid/past dates and closing before start stop writes without inventing free times', () => {
  assert.throws(() => cyclePayload({ ...draft, startDate: '2026-01-01' }, 30, now), /futuro/)
  assert.throws(() => cyclePayload({ ...draft, endDate: '2026-12-31' }, 30, now), /posterior/)
  assert.throws(() => cyclePayload({ ...draft, startDate: 'invalid' }, 30, now), /datas/)
  assert.throws(
    () =>
      cyclePayload(
        {
          ...draft,
          startDate: '2027-01-01',
          endDate: '2027-01-01',
          startMoment: 'LastUpdate',
          endMoment: 'FirstUpdate',
        },
        30,
        now,
      ),
    /posterior/,
  )
})
test('resume sends no initial index/cycle; scheduling sends only at; pause last applies after the day', () => {
  assert.equal(schedulePayload({ next: true }, 'Paused', 30, now), undefined)
  const payload = schedulePayload({ date: '2027-01-01', moment: 'LastUpdate' }, 'Active', 30, now)
  assert.deepEqual(payload, { at: { date: '2027-01-01', moment: 'LastUpdate' } })
  assert.throws(
    () => schedulePayload({ date: '2026-01-01', moment: 'FirstUpdate' }, 'Paused', 30, now),
    /futura/,
  )
  assert.throws(() => schedulePayload({ next: true }, 'Closed', 30, now), /estado/)
})
test('cycle state has no synthetic initial/final index until started and no-cycle is explicit', () => {
  assert.equal(cycleEditable({ status: 'Scheduled', initialIndex: null }), true)
  assert.equal(cycleEditable({ status: 'OnHold', initialIndex: null }), true)
  assert.equal(cycleEditable({ status: 'Running', initialIndex: 100 }), false)
  const f = operationForm({
    configuration: { updateIntervalMinutes: 15 },
    currentCycle: null,
    status: 'Active',
  })
  assert.equal(f.noCycle, true)
  assert.equal(f.initialIndex, null)
  assert.equal(operationMetrics({ currentCycle: null }).cycleEnd, null)
  const current = operationForm({
    currentCycle: {
      id: 'c',
      status: 'Running',
      closingAtUtc: '2027-01-02T02:30:00Z',
      closing: { date: '2027-01-01', moment: 'LastUpdate' },
    },
  })
  assert.equal(current.endDate, '2027-01-01')
  assert.equal(current.closingAt, '2027-01-02T02:30:00Z')
  assert.equal(
    cycleMomentLabel({ date: '2027-01-01', moment: 'LastUpdate' }),
    '01/01/2027 · Última',
  )
})
test('omitting interval preserves backend default/current interval instead of sending null', () => {
  const form = {
    interval: null,
    positive: 50,
    negative: 50,
    intensity: 20,
    dailyCeiling: 0.5,
    dailyFloor: -0.5,
    monthlyCeiling: 3,
    monthlyFloor: -3,
    buffer: false,
  }
  assert.equal(Object.hasOwn(engineConfiguration(form, {}), 'updateIntervalMinutes'), false)
})
test('Move chooses connected primary instead of the first old disconnected link', () => {
  const old = { engineId: 'old', role: 'Primary', connectionStatus: 'Disconnected' },
    next = { engineId: 'new', role: 'Primary', connectionStatus: 'Connected' }
  assert.equal(primaryEngineBinding([old, next]), next)
  assert.equal(primaryEngineBinding([old]), old)
})
test('new business errors have actionable messages and removed cycle codes are no longer presented as current rules', () => {
  const error = (code) => engineError({ response: { status: 409, data: { errors: [{ code }] } } })
  assert.match(error('engine.cycle_overlaps'), /coincide/)
  assert.match(error('engine.cycle_not_closed'), /planilha/)
  assert.match(error('engine.scheduled_change_exists'), /programação/)
  assert.match(error('engine.close_target_not_active'), /ativo/)
  assert.doesNotMatch(error('engine.cycle_not_open'), /ciclo aberto/)
})

test('closing an engine uses its frozen index for the matching cycle window, never the unexecuted sovereign target', () => {
  const cycle = {
    status: 'Closed',
    sovereignFinalIndex: 102,
    closing: { date: '2027-01-12', moment: 'LastUpdate' },
    closingAtUtc: '2026-12-28T18:34:00Z',
  }
  assert.equal(
    cycleFinalIndex(cycle, {
      status: 'Closed',
      lastWindowStartUtc: cycle.closingAtUtc,
      currentIndex: 100.0412301,
    }),
    100.0412301,
  )
  assert.equal(
    cycleFinalIndex(cycle, { status: 'Active', configuration: { updateIntervalMinutes: 1 } }),
    null,
  )
})

test('proven complete date gaps appear without invented money or cycle IDs', () => {
  const rows = cycleDisplayRows(
    [
      {
        id: 'a',
        sequence: 1,
        status: 'Closed',
        initialIndex: 100,
        sovereignFinalIndex: 104.8,
        closing: { date: '2027-06-30', moment: 'LastUpdate' },
        closingAtUtc: '2027-07-01T02:30:00Z',
      },
      {
        id: 'b',
        sequence: 2,
        status: 'Scheduled',
        initialIndex: null,
        start: { date: '2027-07-15', moment: 'FirstUpdate' },
      },
    ],
    { status: 'Active', currentCycle: null, configuration: { updateIntervalMinutes: 30 } },
  )
  assert.equal(rows[0].id, 'b')
  assert.equal(rows[1].kind, 'NoCycle')
  assert.equal(rows[1].start.date, '2027-07-01')
  assert.equal(rows[1].closing.date, '2027-07-14')
  assert.equal(rows[1].initialIndex, 104.8)
  assert.equal(rows[1].sovereignFinalIndex, null)
})
