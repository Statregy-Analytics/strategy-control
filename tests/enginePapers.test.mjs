import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { readCurrentPages } from '../src/services/requestContext.js'
import { numberInputValue } from '../src/services/numberInputValue.js'
import { contractEngineState } from '../src/services/indexedProjection.js'

async function service(read) {
  const context = vm.createContext({})
  const mod = new vm.SourceTextModule(readFileSync('src/services/enginePapers.js', 'utf8'), {
    context,
  })
  const deps = {
    './financeService': { financeGet: read },
    './requestContext': { readCurrentPages },
    './numberInputValue': { numberInputValue },
    './indexedProjection': { contractEngineState },
  }
  await mod.link((name) => {
    const values = deps[name]
    return new vm.SyntheticModule(
      Object.keys(values),
      function () {
        for (const [key, value] of Object.entries(values)) this.setExport(key, value)
      },
      { context },
    )
  })
  await mod.evaluate()
  return mod.namespace
}
test('paper table pages all contracts and keeps closed links without using their new motor balance', async () => {
  const calls = []
  const api = await service(async (path, params) => {
    calls.push({ path, params })
    if (path === 'admin/contracts')
      return {
        data: [
          {
            id: params.page === 1 ? 'active' : 'closed',
            name: 'FICTICIO',
            currencyCode: 'BRL',
            primaryEngine: { engineId: 'motor' },
          },
        ],
        pagination: { totalPages: 2 },
      }
    if (path.endsWith('/engines'))
      return {
        data: [
          {
            contractEngineId: path,
            engineId: 'motor',
            connectionStatus: path.includes('closed') ? 'Disconnected' : 'Connected',
            entryValue: '1000',
            indexAtConnection: 100,
            currentIndex: 99.9,
            variationSinceConnectionPercentage: -0.1,
            valueAtDisconnection: 999,
          },
          { contractEngineId: 'other', engineId: 'another' },
        ],
      }
    return { data: { currentBalance: 999 } }
  })
  const rows = await api.readEnginePapers('motor')
  assert.equal(rows.length, 2)
  assert.equal(rows[0].entryAmount, 1000)
  assert.equal(rows[0].currentAmount, 999)
  assert.equal(rows[1].currentAmount, null)
  assert.equal(rows[1].currentIndex, null)
  assert.equal(api.enginePaperStatus(rows[0], { status: 'Paused' }), 'Pausado')
  assert.equal(api.enginePaperStatus(rows[1], { status: 'Closed' }), 'Encerrado')
  assert.equal(calls.filter((c) => c.path === 'admin/contracts/closed').length, 0)
})
test('missing position is not capital or a calculation from entry and indices; zero remains zero', async () => {
  for (const value of [null, 0]) {
    const api = await service(async (path) => {
      if (path === 'admin/contracts')
        return { data: [{ id: 'a', primaryEngine: { engineId: 'e' }, currentCapital: 1000 }] }
      if (path.endsWith('/engines'))
        return {
          data: [
            {
              engineId: 'e',
              connectionStatus: 'Connected',
              entryValue: 1000,
              indexAtConnection: 100,
              currentIndex: 102,
            },
          ],
        }
      return { data: { currentBalance: value } }
    })
    assert.equal((await api.readEnginePapers('e'))[0].currentAmount, value)
  }
})
test('a failed link read propagates instead of declaring no papers; disposed reads do not fetch details', async () => {
  let current = true,
    calls = 0
  const failure = Error('403')
  const api = await service(async (path) => {
    calls++
    if (path === 'admin/contracts') return { data: [{ id: 'a' }] }
    throw failure
  })
  await assert.rejects(api.readEnginePapers('e'), (e) => e === failure)
  const stopped = await service(async () => {
    current = false
    return { data: [{ id: 'a' }] }
  })
  assert.equal(await stopped.readEnginePapers('e', () => current), null)
  assert.equal(calls, 2)
})
