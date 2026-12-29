import test from 'node:test'
import assert from 'node:assert/strict'
import { initialLogic } from '../src/services/adminWorkspaceModel.js'
import { createEngineCreation, validateEngineCreation } from '../src/services/engineCreation.js'
const now = Date.parse('2026-12-29T12:00:00Z')
const form = () => ({
  ...initialLogic(),
  name: 'QA motor fictício',
  description: 'Massa sem contratos',
  status: 'Ativo',
  createFirstCycle: false,
  intensityMode: 'Percentual da Banda Diária',
  intensity: 20,
  dailyCeiling: 0.5,
  dailyFloor: -0.5,
  monthlyCeiling: 3,
  monthlyFloor: -3,
})
function fixture() {
  const calls = []
  let op = null,
    fail = null
  const writer = async (method, path, payload) => {
    calls.push({ method, path, payload })
    if (fail && path.endsWith(fail)) {
      fail = null
      throw Error('falha controlada')
    }
    if (path.endsWith('/catalog/engines') && method === 'post')
      return { id: 'engine', code: 'MVI_TEST' }
    if (path.endsWith('/operation')) op = { status: 'Draft', configuration: payload }
    if (path.endsWith('/activate'))
      op = { ...op, status: 'Active', currentIndex: payload.initialIndex, currentCycle: null }
    if (path.endsWith('/pause')) op = { ...op, status: 'Paused' }
    return op
  }
  return {
    calls,
    get op() {
      return op
    },
    failAt(v) {
      fail = v
    },
    flow: createEngineCreation({
      write: writer,
      read: async () => op,
      uuid: () => '12345678-1234-1234-1234-123456789012',
    }),
  }
}
test('creation only sends supported fields and activates without a first cycle', async () => {
  const f = fixture()
  const result = await f.flow.save(form(), { now })
  assert.equal(result.id, 'engine')
  assert.equal(result.draft, false)
  assert.deepEqual(f.calls[0].payload, {
    code: 'MVI_12345678123412341234123456789012',
    name: 'QA motor fictício',
    description: 'Massa sem contratos',
    isSelectable: false,
  })
  assert.deepEqual(f.calls.find((x) => x.path.endsWith('/activate')).payload, { initialIndex: 100 })
  assert.equal(f.calls.at(-1).payload.isSelectable, true)
})
test('first cycle keeps chosen local moments and is sent only during activation', async () => {
  const f = fixture()
  await f.flow.save(
    {
      ...form(),
      createFirstCycle: true,
      target: -1,
      startDate: '2027-01-01',
      endDate: '2027-03-31',
      startMoment: 'LastUpdate',
      closingMoment: 'FirstUpdate',
    },
    { now },
  )
  const p = f.calls.find((x) => x.path.endsWith('/activate')).payload
  assert.equal(p.firstCycle.targetPercent, -1)
  assert.deepEqual(p.firstCycle.start, { date: '2027-01-01', moment: 'LastUpdate' })
  assert.equal(p.firstCycle.closing.moment, 'FirstUpdate')
})
test('draft saves configuration without silently activating or claiming an initial index was persisted', async () => {
  const f = fixture()
  const r = await f.flow.save(form(), { draft: true, now })
  assert.equal(r.draft, true)
  assert.equal(f.op.status, 'Draft')
  assert.equal(f.calls.length, 2)
  await f.flow.save(form(), { now })
  assert.equal(f.op.status, 'Active')
  assert.equal(
    f.calls.filter((x) => x.method === 'post' && x.path.endsWith('/catalog/engines')).length,
    1,
  )
})
test('partial failure resumes same catalog identity and activation retry does not create duplicates', async () => {
  const f = fixture()
  f.failAt('/activate')
  await assert.rejects(f.flow.save(form(), { now }))
  assert.equal(f.flow.id, 'engine')
  await f.flow.save(form(), { now })
  assert.equal(f.calls.filter((x) => x.path.endsWith('/catalog/engines')).length, 1)
  assert.equal(f.op.status, 'Active')
})
test('paused creation activates then pauses; validates unsupported selections before writing', async () => {
  const f = fixture()
  await f.flow.save({ ...form(), status: 'Pausado' }, { now })
  assert.equal(f.op.status, 'Paused')
  assert.ok(validateEngineCreation({ ...form(), contracts: ['x'] }, now))
  assert.ok(validateEngineCreation({ ...form(), status: 'Encerrado' }, now))
  assert.ok(validateEngineCreation({ ...form(), name: 'a'.repeat(121) }, now))
  assert.ok(validateEngineCreation({ ...form(), buffer: true }, now))
  assert.ok(validateEngineCreation({ ...form(), initialIndex: 100.123456789 }, now))
})
test('leaving between creation stages prevents further writes', async () => {
  let active = true
  let count = 0
  const f = createEngineCreation({
    uuid: () => 'x',
    current: () => active,
    read: async () => null,
    write: async () => {
      count++
      active = false
      return { id: 'e' }
    },
  })
  assert.equal(await f.save(form(), { now }), null)
  assert.equal(count, 1)
})

test('draft cycle is saved and activation reuses it instead of adding a duplicate', async () => {
  let op = null
  const calls = []
  const flow = createEngineCreation({
    uuid: () => 'safe',
    read: async () => op,
    write: async (method, path, payload) => {
      calls.push({ method, path, payload })
      if (path.endsWith('/catalog/engines')) return { id: 'e' }
      if (path.endsWith('/operation')) op = { status: 'Draft' }
      if (path.endsWith('/cycles')) op = { ...op, nextCycle: { id: 'cycle' } }
      if (path.endsWith('/activate')) op = { ...op, status: 'Active' }
      return op
    },
  })
  const f = {
    ...form(),
    createFirstCycle: true,
    target: 1,
    startDate: '2027-01-01',
    endDate: '2027-03-31',
  }
  await flow.save(f, { draft: true, now })
  assert.equal(op.nextCycle.id, 'cycle')
  await flow.save(f, { now })
  assert.equal(calls.filter((x) => x.method === 'post' && x.path.endsWith('/cycles')).length, 1)
  assert.equal(calls.find((x) => x.path.endsWith('/activate')).payload.firstCycle, undefined)
})
test('creation is single-flight while awaiting identity and a missing response id blocks a second create', async () => {
  let resolve,
    count = 0
  const flow = createEngineCreation({
    uuid: () => 'safe',
    read: async () => null,
    write: async () => {
      count++
      return new Promise((r) => {
        resolve = r
      })
    },
  })
  const pending = flow.save(form(), { now })
  assert.equal(await flow.save(form(), { now }), null)
  resolve({})
  await assert.rejects(pending)
  await assert.rejects(flow.save(form(), { now }))
  assert.equal(count, 1)
})
