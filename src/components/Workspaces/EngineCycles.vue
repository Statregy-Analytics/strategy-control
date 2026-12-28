<template>
  <section class="engine-cycles" aria-labelledby="engine-cycles-heading">
    <header>
      <h2 id="engine-cycles-heading">Ciclos do Motor</h2>
      <button type="button" :disabled="!writable" @click="openCycle(null)">
        <img src="/icons/logics/m4/55134636428aeb1e.svg" alt="" />Adicionar ciclo
      </button>
    </header>
    <div class="engine-cycles-panel">
      <p>
        Cada ciclo tem início, fechamento e alvo próprios. Ao fechar, a planilha com o histórico
        completo fica disponível nesta lista.
      </p>
      <resource-state :state="cycles.state" @retry="load">
        <div class="engine-cycles-scroll" role="region" aria-label="Ciclos do motor" tabindex="0">
          <table>
            <thead>
              <tr>
                <th>Ciclo</th>
                <th>Início</th>
                <th>Fechamento</th>
                <th>Alvo</th>
                <th>Índice inicial</th>
                <th>Índice final</th>
                <th>Situação</th>
                <th>Arquivos e ações</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in ordered" :key="row.id">
                <th scope="row">
                  {{ row.kind === 'NoCycle' ? 'Sem ciclo' : 'Ciclo ' + row.sequence }}
                </th>
                <td>
                  {{
                    row.kind === 'NoCycle'
                      ? dateOnly(row.start?.date)
                      : row.start
                        ? cycleMomentLabel(row.start)
                        : engineTime(row.startsAtUtc)
                  }}
                </td>
                <td>
                  {{
                    row.kind === 'NoCycle'
                      ? dateOnly(row.closing?.date)
                      : cycleClosingLabel(row, interval)
                  }}
                </td>
                <td>{{ row.kind === 'NoCycle' ? '—' : percent(row.targetPercent, 2, true) }}</td>
                <td>{{ row.initialIndex == null ? '—' : num(row.initialIndex, 4) }}</td>
                <td>
                  {{
                    cycleFinalIndex(row, operation) == null
                      ? '—'
                      : num(cycleFinalIndex(row, operation), 4)
                  }}<small v-if="row.status === 'Running' && row.kind !== 'NoCycle'">
                    (previsto)</small
                  >
                </td>
                <td>
                  <span class="engine-cycle-status" :class="'status-' + row.status">{{
                    cycleStatuses[row.status] || 'Indisponível'
                  }}</span>
                </td>
                <td>
                  <span v-if="row.kind === 'NoCycle'">—</span
                  ><template v-else-if="row.status === 'Closed'"
                    ><button type="button" disabled title="PDF do ciclo ainda indisponível">
                      <img src="/icons/logics/m4/501a4f100a2e467f.svg" alt="" />PDF</button
                    ><button type="button" :disabled="Boolean(downloading)" @click="download(row)">
                      <img src="/icons/logics/m4/f4f42424e8b137f5.svg" alt="" />{{
                        downloading === row.id ? 'Baixando…' : 'Planilha'
                      }}
                    </button></template
                  >
                  <template v-else-if="cycleEditable(row)"
                    ><button type="button" :disabled="!writable" @click="openCycle(row)">
                      <img src="/icons/logics/m4/d94e83b27f9fb079.svg" alt="" />Editar</button
                    ><button type="button" :disabled="!writable" @click="confirmDelete(row)">
                      <img src="/icons/logics/m4/9ac475037de586c9.svg" alt="" />Apagar
                    </button></template
                  >
                  <span v-else>Gerados no fechamento</span>
                </td>
              </tr>
              <tr v-if="!ordered.length">
                <td colspan="8">Nenhum ciclo cadastrado.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </resource-state>
      <p v-if="downloadError" role="alert">{{ downloadError }}</p>
      <aside>
        <strong>Importante:</strong> quando um ciclo fecha, o motor continua atualizando sem ciclo,
        com os mesmos parâmetros e sem alvo nem fechamento, até outro ciclo ser adicionado.
      </aside>
    </div>
    <engine-cycle-dialog
      v-if="dialogOpen"
      :cycle="selected"
      :interval="interval"
      :busy="busy"
      :error="actionError"
      @close="dialogOpen = false"
      @save="save"
    />
    <q-dialog
      :model-value="Boolean(deleting)"
      :persistent="busy"
      @update:model-value="!$event && !busy && (deleting = null)"
      ><q-card v-if="deleting" class="engine-dialog">
        <header>
          <h2>Apagar Ciclo {{ deleting.sequence }}</h2>
          <button
            type="button"
            :disabled="busy"
            aria-label="Fechar confirmação"
            @click="deleting = null"
          >
            <img src="/icons/logics/m4/923c6cf326296439.svg" alt="" />
          </button>
        </header>
        <main>
          <p>
            O Ciclo {{ deleting.sequence }} ainda não começou. Ao apagar, ele sai da lista e o motor
            segue como está.
          </p>
          <aside class="engine-dialog-rules">
            <strong>Ciclo que será apagado</strong>
            <p>Situação: {{ cycleStatuses[deleting.status] }}.</p>
            <p>Início: {{ cycleMomentLabel(deleting.start) }}.</p>
            <p>Fechamento: {{ cycleMomentLabel(deleting.closing) }}.</p>
            <p>Alvo do ciclo: {{ percent(deleting.targetPercent, 2, true) }}.</p>
          </aside>
          <p v-if="actionError" role="alert" class="engine-dialog-error">{{ actionError }}</p>
          <footer>
            <q-btn flat no-caps label="Cancelar" :disable="busy" @click="deleting = null" /><q-btn
              flat
              no-caps
              :loading="busy"
              :disable="busy"
              @click="remove"
              ><img src="/icons/logics/m4/1fdc4ae7d280d5b7.svg" alt="" />Apagar ciclo</q-btn
            >
          </footer>
        </main>
      </q-card></q-dialog
    >
  </section>
</template>
<script setup>
import { computed, onScopeDispose, ref, watch } from 'vue'
import ResourceState from 'src/components/Finance/ResourceState.vue'
import { useFinanceResource } from 'src/composables/useFinanceResource'
import {
  readEngineCycles,
  saveEngineCycle,
  deleteEngineCycle,
  operationPath,
} from 'src/services/engineOperations'
import { financeExport } from 'src/services/financeService'
import {
  cycleMomentLabel,
  cycleStatuses,
  cycleEditable,
  cycleFinalIndex,
  cycleDisplayRows,
  cycleClosingLabel,
} from 'src/services/engineCycleModel'
import { engineTime, engineError } from 'src/services/engineOperationModel'
import {
  structuralNumber as num,
  structuralPercent as percent,
  structuralDate as dateOnly,
} from 'src/services/logicStructuralModel'
import EngineCycleDialog from './EngineCycleDialog.vue'
const props = defineProps({
    engineId: String,
    disabled: Boolean,
    startAdding: Boolean,
    operation: { type: Object, default: null },
  }),
  emit = defineEmits(['changed'])
const cycles = useFinanceResource(),
  busy = ref(false),
  dialogOpen = ref(false),
  selected = ref(null),
  deleting = ref(null),
  actionError = ref(''),
  downloading = ref(null),
  downloadError = ref('')
let active = true,
  revision = 0
const interval = computed(() => Number(props.operation?.configuration?.updateIntervalMinutes) || 15)
const writable = computed(
  () =>
    active &&
    !props.disabled &&
    !busy.value &&
    !cycles.state.loading &&
    !cycles.state.error &&
    ['Draft', 'Active', 'Paused'].includes(props.operation?.status),
)
const ordered = computed(() => cycleDisplayRows(cycles.state.data || [], props.operation))

async function load() {
  const id = props.engineId,
    request = ++revision
  await cycles.load(async () => {
    const data = await readEngineCycles(id)
    if (!active || request !== revision || id !== props.engineId) return null
    if (!Array.isArray(data)) throw Error('Ciclos indisponíveis.')
    return data
  })
}
function openCycle(row) {
  if (!writable.value) return
  selected.value = row
  actionError.value = ''
  dialogOpen.value = true
}
function confirmDelete(row) {
  deleting.value = row
  actionError.value = ''
}
let openedFromRoute = false
watch(
  () => props.startAdding && writable.value && Array.isArray(cycles.state.data),
  (ready) => {
    if (ready && !openedFromRoute) {
      openedFromRoute = true
      openCycle(null)
    }
  },
  { immediate: true },
)
defineExpose({ open: () => openCycle(null), reload: load })
async function save(payload) {
  if (!writable.value || (selected.value && !cycleEditable(selected.value))) return
  busy.value = true
  actionError.value = ''
  const id = props.engineId
  try {
    await saveEngineCycle(id, payload, selected.value?.id)
    if (!active || id !== props.engineId) return
    dialogOpen.value = false
    await load()
    emit('changed')
  } catch (e) {
    if (active) actionError.value = engineError(e)
  } finally {
    if (active) busy.value = false
  }
}
async function remove() {
  if (!writable.value || !cycleEditable(deleting.value)) return
  busy.value = true
  actionError.value = ''
  const id = props.engineId
  try {
    await deleteEngineCycle(id, deleting.value.id)
    if (!active || id !== props.engineId) return
    deleting.value = null
    await load()
    emit('changed')
  } catch (e) {
    if (active) actionError.value = engineError(e)
  } finally {
    if (active) busy.value = false
  }
}
async function download(row) {
  if (downloading.value || row.status !== 'Closed') return
  downloading.value = row.id
  downloadError.value = ''
  const id = props.engineId
  try {
    await financeExport(
      `${operationPath(id)}/cycles/${encodeURIComponent(row.id)}/history.csv`,
      {},
      `ciclo-${row.sequence}-historico.csv`,
      () => active && id === props.engineId,
    )
  } catch (e) {
    if (active) downloadError.value = engineError(e)
  } finally {
    if (active) downloading.value = null
  }
}
watch(
  () => props.engineId,
  () => {
    dialogOpen.value = false
    deleting.value = null
    load()
  },
  { immediate: true },
)
onScopeDispose(() => {
  active = false
  revision++
  cycles.reset()
})
</script>
<style scoped>
.engine-cycles {
  margin-top: 24px;
  min-width: 0;
}
.engine-cycles > header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}
h2 {
  margin: 0;
  padding-left: 12px;
  font:
    700 14px/20px Inter,
    sans-serif;
  letter-spacing: 0.7px;
  text-transform: uppercase;
  color: #ffffffb8;
}
.engine-cycles button {
  font:
    500 12px/16px Inter,
    sans-serif;
  padding: 7px 12px;
  color: #ffffffb8;
  border: 1px solid #ffffff33;
  border-radius: 8px;
  background: #ffffff0f;
  cursor: pointer;
}
.engine-cycles > header button {
  display: flex;
  align-items: center;
  gap: 16px;
}
.engine-cycles button img {
  width: 16px;
  height: 16px;
}
.engine-cycles button:disabled {
  opacity: 0.45;
  cursor: default;
}
.engine-cycles button:focus-visible {
  outline: 2px solid #00a3ff;
  outline-offset: 2px;
}
.engine-cycles-panel {
  margin-top: 16px;
  padding: 24px;
  border: 1px solid #ffffff1f;
  border-radius: 14px;
  background: linear-gradient(183deg, #0000001e, #00000005);
  backdrop-filter: blur(20px);
}
.engine-cycles-panel > p {
  margin: 0 0 16px;
  font:
    500 12px/16px Inter,
    sans-serif;
  color: #ffffff99;
}
.engine-cycles-scroll {
  overflow: auto;
}
table {
  border-collapse: collapse;
  width: 100%;
  min-width: 1200px;
  font:
    400 14px/20px Inter,
    sans-serif;
  color: #ffffffb8;
}
th,
td {
  text-align: left;
  padding: 9px 8px;
  border-top: 1px solid #ffffff40;
  border-bottom: 1px solid #ffffff40;
}
thead th {
  font-weight: 500;
}
td:nth-child(4),
td:nth-child(5),
td:nth-child(6) {
  text-align: right;
}
td:last-child {
  white-space: nowrap;
}
td button img {
  vertical-align: middle;
  margin-right: 6px;
}
td button + button {
  margin-left: 8px;
}
.engine-cycle-status {
  border: 1px solid #ffffff80;
  border-radius: 8px;
  background: #00000033;
  padding: 3px 9px;
  font-size: 12px;
  white-space: nowrap;
}
.status-Closed {
  color: #74ffa0;
  border-color: #74ffa0;
}
.status-OnHold {
  color: #fee685;
  border-color: #fee685;
}
aside {
  color: #fee685;
  font:
    500 12px/16px Inter,
    sans-serif;
  padding: 12px;
  margin-top: 12px;
}
@media (max-width: 599px) {
  .engine-cycles-panel {
    padding: 16px;
  }
  h2 {
    font-size: 12px;
  }
}
</style>
