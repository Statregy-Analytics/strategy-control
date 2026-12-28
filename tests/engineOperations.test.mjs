import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
async function service(
  get,
  write = () => {
    throw Error('Unexpected write')
  },
) {
  const context = vm.createContext({})
  const module = new vm.SourceTextModule(readFileSync('src/services/engineOperations.js', 'utf8'), {
    context,
  })
  await module.link(
    () =>
      new vm.SyntheticModule(
        ['financeGet', 'financeWrite'],
        function () {
          this.setExport('financeGet', get)
          this.setExport('financeWrite', write)
        },
        { context },
      ),
  )
  await module.evaluate()
  return module.namespace
}
test('only operation_not_found means unconfigured; permissions and other 404 failures propagate', async () => {
  for (const [status, code, expectedNull] of [
    [404, 'engine.operation_not_found', true],
    [404, 'route.missing', false],
    [403, 'forbidden', false],
  ]) {
    const error = { response: { status, data: { errors: [{ code }] } } }
    const api = await service(() => {
      throw error
    })
    if (expectedNull) assert.equal(await api.readEngineOperation('engine'), null)
    else await assert.rejects(api.readEngineOperation('engine'), (e) => e === error)
  }
})
test('create/configure/pause/resume use existing idempotent writer with exact routes and no resume body', async () => {
  const calls = []
  const api = await service(
    () => {},
    (...args) => calls.push(args),
  )
  const payload = { updateIntervalMinutes: 30 }
  await api.saveEngineConfiguration('engine', payload, false)
  await api.saveEngineConfiguration('engine', payload)
  await api.toggleEnginePause('engine', 'Active')
  await api.toggleEnginePause('engine', 'Paused')
  assert.deepEqual(calls, [
    ['post', 'admin/engines/engine/operation', payload],
    ['put', 'admin/engines/engine/operation/configuration', payload],
    ['post', 'admin/engines/engine/operation/pause', undefined],
    ['post', 'admin/engines/engine/operation/activate', undefined],
  ])
  assert.throws(() => api.toggleEnginePause('engine', 'Closed'))
  assert.equal(calls.length, 4)
})
test('operational history loads every page and preserves the selected date range', async () => {
  const calls = []
  const api = await service((path, params) => {
    calls.push([path, params])
    return { data: [{ id: params.page }], pagination: { totalPages: 3 } }
  })
  const data = await api.readEngineUpdates('engine', { fromUtc: 'from', toUtc: 'to' })
  assert.deepEqual(JSON.parse(JSON.stringify(data)), [{ id: 1 }, { id: 2 }, { id: 3 }])
  assert.equal(calls.length, 3)
  assert.equal(calls[2][1].fromUtc, 'from')
  assert.equal(calls[2][1].pageSize, 200)
})
test('abandoned history does not continue pagination', async () => {
  let calls = 0
  const api = await service(() => {
    calls++
    return { data: [], pagination: { totalPages: 20 } }
  })
  assert.equal((await api.readEngineUpdates('engine', {}, () => false)).length, 0)
  assert.equal(calls, 1)
})

test('cycle/schedule endpoints keep exact new bodies, DELETE no body and explicit close choice', async () => {
  const calls = []
  const api = await service(
    () => ({ data: [] }),
    (...args) => {
      calls.push(args)
      return {}
    },
  )
  const payload = {
    targetPercent: 0,
    startAtNextUpdate: true,
    closing: { date: '2027-01-31', moment: 'LastUpdate' },
  }
  await api.saveEngineCycle('e', payload)
  await api.saveEngineCycle('e', payload, 'c')
  await api.deleteEngineCycle('e', 'c')
  await api.changeEngineCycle('e', 'c', { targetPercent: 1 })
  await api.scheduleEngineChange('e', 'Active', {
    at: { date: '2027-01-01', moment: 'FirstUpdate' },
  })
  await api.cancelEngineSchedule('e')
  await api.activateEngine('e', { initialIndex: 100 })
  await api.closeEngine('e', { contracts: 'Disconnect' })
  assert.deepEqual(
    calls.map((c) => c[0]),
    ['post', 'put', 'delete', 'put', 'post', 'delete', 'post', 'post'],
  )
  assert.equal(calls[0][1], 'admin/engines/e/operation/cycles')
  assert.equal(calls[2][2], undefined)
  assert.equal(calls[3][1], 'admin/engines/e/operation/cycles/c/target-and-closing')
  assert.equal(calls[5][2], undefined)
  assert.deepEqual(calls[6][2], { initialIndex: 100 })
  assert.deepEqual(calls[7][2], { contracts: 'Disconnect' })
})
