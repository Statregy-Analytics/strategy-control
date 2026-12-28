import test from 'node:test'
import assert from 'node:assert/strict'
import {
  engineValue,
  operationForm,
  engineConfiguration,
  engineChartPoints,
  engineError,
  engineAggregatePeriods,
  engineUpdateColumns,
  engineTime,
} from '../src/services/engineOperationModel.js'

const configuration = {
  updateIntervalMinutes: 30,
  updatesPerDay: 48,
  dailyBand: { ceilingPercent: 0.5, floorPercent: 0.4 },
  monthlyBand: { ceilingPercent: 3, floorPercent: 2 },
  intensityPercent: 20,
  baseChances: { positivePercent: 60, negativePercent: 40 },
  dampingEnabled: false,
  dampingBands: [],
}
test('unavailable engine values never become zero; real zero remains available', () => {
  for (const value of [
    null,
    undefined,
    false,
    '',
    Infinity,
    { calculationStatus: 'NotAvailable', value: 99 },
  ])
    assert.equal(engineValue(value), null)
  assert.equal(engineValue({ calculationStatus: 'Available', value: 0 }), 0)
})
test('configuration round trip converts signed UI floors into API magnitudes without extra keys', () => {
  const form = operationForm({ configuration, status: 'Paused', currentIndex: 111 })
  assert.equal(form.dailyFloor, -0.4)
  assert.equal(form.monthlyFloor, -2)
  assert.deepEqual(engineConfiguration(form, configuration), {
    updateIntervalMinutes: 30,
    dailyBand: configuration.dailyBand,
    monthlyBand: configuration.monthlyBand,
    intensityPercent: 20,
    baseChances: configuration.baseChances,
    dampingBands: [],
  })
  assert.equal(form.status, 'Paused')
  assert.equal(form.initialIndex, null)
})
test('invalid probabilities and empty inputs stop writes; zero intensity is valid', () => {
  const form = operationForm({ configuration })
  assert.throws(() => engineConfiguration({ ...form, positive: 61 }, configuration), /100%/)
  assert.throws(() => engineConfiguration({ ...form, dailyFloor: null }, configuration), /Preencha/)
  assert.throws(() => engineConfiguration({ ...form, dailyFloor: 1 }, configuration), /sinais/)
  assert.equal(engineConfiguration({ ...form, intensity: 0 }, configuration).intensityPercent, 0)
})
test('server damping ranges are preserved exactly and absent ranges are not fabricated', () => {
  const form = operationForm({ configuration })
  assert.throws(() => engineConfiguration({ ...form, buffer: true }, configuration), /faixas/)
  const band = {
    fromPercent: -0.5,
    toPercent: 0,
    positiveChancePercent: 70,
    negativeChancePercent: 30,
  }
  const configured = { ...configuration, dampingBands: [{ ...band, id: 'do-not-send' }] }
  assert.deepEqual(engineConfiguration({ ...form, buffer: true }, configured).dampingBands, [band])
})
test('chart points retain OHLC values as points and reject invalid dates/missing closes', () => {
  const p = engineChartPoints({
    points: [
      { timeUtc: '2026-12-15T12:00:00Z', open: '100', high: '102', low: '99', close: '101' },
      { timeUtc: 'invalid', close: 20 },
      { timeUtc: '2026-12-15T12:00:00Z', close: null },
    ],
  })
  assert.equal(p.length, 1)
  assert.equal(p[0].value, 101)
  assert.equal(p[0].open, 100)
  assert.equal(engineChartPoints(null).length, 0)
})
test('aggregates only fill fields supplied by API and retain zero counts', () => {
  const [period] = engineAggregatePeriods([
    { periodStartUtc: '2026-12-15T03:00:00Z', openIndex: 100, locksCount: 0 },
  ])
  assert.equal(period.cells['1484:83623'], '100,0000')
  assert.equal(period.cells['1484:84562'], '0')
  assert.equal(period.cells['1484:83677'], '—')
  assert.equal(period.cells['1484:83650'], undefined)
  assert.equal(engineTime('2026-12-15T03:00:00Z'), '15/12/2026, 00:00')
})
test('update columns preserve sovereign closing and negative monetary results without currency inference', () => {
  const [column] = engineUpdateColumns([
    {
      id: 'u',
      windowStartUtc: '2026-12-15T12:00:00Z',
      appliedIndex: 0,
      direction: 'Negative',
      dampingApplied: false,
      kind: 'SovereignClosing',
      accumulatedResult: -10,
    },
  ])
  assert.equal(column.values[0], '0,0000')
  assert.equal(column.values[6], 'Negativa')
  assert.equal(column.values[16], 'Não')
  assert.equal(column.values[18], 'Sim')
  assert.equal(column.values[21], '-10,00')
})
test('API errors are localized by code and never expose backend messages', () => {
  assert.match(
    engineError({
      response: { data: { errors: [{ code: 'engine.chart_too_many_points', message: 'secret' }] } },
    }),
    /granularidade/,
  )
  assert.ok(
    !engineError({ response: { data: { errors: [{ message: 'secret' }] } } }).includes('secret'),
  )
})
