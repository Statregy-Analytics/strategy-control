import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
import { parse, compileScript, compileTemplate } from '@vue/compiler-sfc'
import * as Vue from 'vue'
import * as model from '../src/services/engineCycleModel.js'
import * as operation from '../src/services/engineOperationModel.js'
import * as structural from '../src/services/logicStructuralModel.js'
const flush = async () => {
  await Vue.nextTick()
  for (let i = 0; i < 25; i++) await Promise.resolve()
}
async function harness() {
  const context = vm.createContext({}),
    reads = [],
    writes = [],
    events = []
  const deps = {
    vue: Vue,
    'src/services/engineCycleModel': model,
    'src/services/engineOperationModel': operation,
    'src/services/logicStructuralModel': structural,
    'src/services/engineOperations': {
      readEngineCycles: (id) =>
        new Promise((resolve, reject) => reads.push({ id, resolve, reject })),
      saveEngineCycle: (...args) =>
        new Promise((resolve, reject) => writes.push({ args, resolve, reject })),
      deleteEngineCycle: (...args) =>
        new Promise((resolve, reject) => writes.push({ args, resolve, reject })),
      operationPath: (id) => 'admin/engines/' + id + '/operation',
    },
    'src/services/financeService': { financeExport: () => {} },
  }
  const source = compileScript(
    parse(readFileSync('src/components/Workspaces/EngineCycles.vue', 'utf8')).descriptor,
    { id: 'cycles' },
  ).content
  const root = new vm.SourceTextModule(source, { context })
  await root.link(async (name) => {
    if (name === 'src/composables/useFinanceResource') {
      const resource = new vm.SourceTextModule(
        readFileSync('src/composables/useFinanceResource.js', 'utf8'),
        { context },
      )
      await resource.link(
        () =>
          new vm.SyntheticModule(
            ['reactive'],
            function () {
              this.setExport('reactive', Vue.reactive)
            },
            { context },
          ),
      )
      return resource
    }
    const values = deps[name] || { default: {} }
    return new vm.SyntheticModule(
      Object.keys(values),
      function () {
        for (const [k, v] of Object.entries(values)) this.setExport(k, v)
      },
      { context },
    )
  })
  await root.evaluate()
  const props = Vue.reactive({
    engineId: 'e',
    operation: { status: 'Active', configuration: { updateIntervalMinutes: 30 } },
    disabled: false,
  })
  const scope = Vue.effectScope(),
    h = scope.run(() =>
      root.namespace.default.setup(props, { expose() {}, emit: (...args) => events.push(args) }),
    )
  return { h, props, reads, writes, events, stop: () => scope.stop() }
}
test('all operational templates compile, including modal confirmation handlers', () => {
  for (const file of [
    'EngineCycles',
    'EngineCycleDialog',
    'EngineMomentField',
    'EngineScheduleDialog',
    'EngineCycleImpact',
    'LogicWorkspace',
    'LogicDetailHeader',
  ]) {
    const { descriptor } = parse(readFileSync('src/components/Workspaces/' + file + '.vue', 'utf8'))
    const script = compileScript(descriptor, { id: file })
    const result = compileTemplate({
      source: descriptor.template.content,
      filename: file + '.vue',
      id: file,
      compilerOptions: { bindingMetadata: script.bindings },
    })
    assert.deepEqual(result.errors, [], file)
  }
})
test('cycle save is single-flight, waits for server then refreshes before emitting changed', async () => {
  const x = await harness()
  x.reads[0].resolve([])
  await flush()
  x.h.openCycle(null)
  const saving = x.h.save({ targetPercent: 0 })
  const duplicate = x.h.save({ targetPercent: 0 })
  assert.equal(x.writes.length, 1)
  assert.equal(x.h.busy.value, true)
  x.writes[0].resolve({ id: 'c' })
  await flush()
  assert.equal(x.events.length, 0)
  x.reads[1].resolve([{ id: 'c', status: 'Scheduled', sequence: 1 }])
  await saving
  await duplicate
  assert.equal(x.h.dialogOpen.value, false)
  assert.equal(x.h.ordered.value.filter((row) => row.kind !== 'NoCycle').length, 1)
  assert.equal(x.events[0][0], 'changed')
  x.stop()
})
test('API rejection preserves form/dialog, exposes business reason and allows retry', async () => {
  const x = await harness()
  x.reads[0].resolve([])
  await flush()
  x.h.openCycle(null)
  const saving = x.h.save({ targetPercent: 1 })
  x.writes[0].reject({
    response: { status: 409, data: { errors: [{ code: 'engine.cycle_overlaps' }] } },
  })
  await saving
  assert.equal(x.h.dialogOpen.value, true)
  assert.match(x.h.actionError.value, /coincide/)
  assert.equal(x.h.busy.value, false)
  assert.equal(x.events.length, 0)
  x.stop()
})
test('leaving a motor discards delayed save responses and does not refresh/emit for another screen', async () => {
  const x = await harness()
  x.reads[0].resolve([])
  await flush()
  x.h.openCycle(null)
  const saving = x.h.save({ targetPercent: 1 })
  x.stop()
  x.writes[0].resolve({ id: 'c' })
  await saving
  assert.equal(x.events.length, 0)
  assert.equal(x.reads.length, 1)
  assert.equal(x.h.cycles.state.data, null)
})
test('failed cycle read never becomes a confirmed empty list or allows edits', async () => {
  const x = await harness()
  x.reads[0].reject({ response: { status: 403 } })
  await flush()
  assert.match(x.h.cycles.state.error, /permissão/)
  assert.equal(x.h.writable.value, false)
  x.h.openCycle(null)
  assert.equal(x.h.dialogOpen.value, false)
  x.stop()
})
