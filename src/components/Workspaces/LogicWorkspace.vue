<template>
  <div class="workspace" :class="{ 'logic-creation': creationMode, 'logic-detail': !creationMode }">
    <logic-history v-if="historyOpen" :engine-id="recordId" @close="closeHistory" />
    <logic-detail-header
      v-if="!creationMode && !historyOpen"
      :record="source"
      :editing="editing"
      :dirty="dirty"
      :loading="resource.state.loading || operation.state.loading || saving"
      :metrics="operationMetrics"
      :operation-status="operation.state.data?.status"
      @close="$emit('close')"
      @edit="editing = true"
      @cancel="cancel"
      @save="confirm"
      @pause="openSchedule"
      @add-cycle="cyclesPanel?.open()"
      @cancel-schedule="cancelSchedule"
      :scheduled-change="operation.state.data?.scheduledChange"
      :current-cycle="operation.state.data?.currentCycle"
      :operation-loaded="Boolean(operation.state.data)"
    />
    <header v-if="creationMode" v-show="!historyOpen" class="workspace-header">
      <div>
        <q-btn v-if="recordId" flat no-caps label="Voltar para lógicas" @click="$emit('close')" />
        <h1>
          {{ 'Criar Novo Motor de Variação Indexada' }}
        </h1>
        <p v-if="creationMode">
          Configure identidade, ciclo, limites, intensidade, fechamento soberano e vínculos
          contratuais.
        </p>
      </div>
      <div class="workspace-actions">
        <template v-if="editing"
          ><q-btn outline no-caps label="Cancelar" :disable="saving" @click="cancel" /><q-btn
            v-if="creationMode"
            :disable="saving"
            outline
            no-caps
            @click="saveDraft"
            ><img src="/icons/logics/create/1484-77514-imgSave.svg" alt="" />Salvar Rascunho</q-btn
          ><q-btn
            outline
            no-caps
            :disable="
              saving || (recordId && !creationMode && (!dirty || resource.state.loading || !source))
            "
            :loading="saving"
            @click="confirm"
            ><img v-if="creationMode" src="/icons/logics/create/1484-77514-imgCheck.svg" alt="" />{{
              creationMode ? 'Confirmar e Criar' : 'Salvar Alterações'
            }}</q-btn
          ></template
        ><q-btn
          v-else
          outline
          no-caps
          label="Editar Lógica"
          :disable="resource.state.loading || (recordId && !source)"
          @click="editing = true"
        />
      </div>
    </header>
    <engine-schedule-dialog
      v-if="scheduleOpen"
      :status="operation.state.data?.status"
      :interval="Number(operation.state.data?.configuration?.updateIntervalMinutes) || 15"
      :busy="saving"
      :error="scheduleError"
      @close="scheduleOpen = false"
      @save="pause"
    />
    <main
      v-show="!historyOpen"
      class="workspace-main"
      :class="{ 'logic-detail-main': Boolean(recordId) }"
    >
      <q-banner v-if="catalogError" class="workspace-error" role="alert"
        >Não foi possível carregar as moedas.
        <q-btn flat no-caps label="Tentar novamente" @click="loadCatalog"
      /></q-banner>
      <q-banner v-if="error" class="workspace-error" role="alert">{{ error }}</q-banner>
      <resource-state v-if="recordId" :state="operation.state" @retry="loadOperation" />
      <q-banner
        v-for="alert in operation.state.data?.alerts || []"
        :key="alert.code + (alert.cycleId || '')"
        class="engine-operation-alert"
        :class="{ information: alert.severity === 'Information' }"
        role="status"
        >{{ engineAlertText(alert) }}</q-banner
      >
      <resource-state :state="resource.state" @retry="load">
        <logic-structural-definitions
          v-if="!creationMode && configurationExpanded"
          :model-value="form"
          @collapse="configurationExpanded = false"
          @patch="patchStructural"
          :baseline="baselineForm"
          :editing="editing && !saving && operation.state.data?.status !== 'Closed'"
          :interval-options="engineIntervals"
        />
        <logic-configuration
          v-else-if="!creationMode"
          v-model="configurationExpanded"
          enabled
          body-id="logic-configuration-fields"
          :intensity-invalid="intensityConstraint === false"
        />
        <div v-else class="workspace-editor" :inert="saving" :aria-busy="saving">
          <logic-configuration
            v-model="configurationExpanded"
            :enabled="false"
            body-id="logic-configuration-fields"
            :intensity-invalid="intensityConstraint === false"
          >
            <logic-identity
              v-if="creationMode"
              v-model="form"
              :currencies="currencyOptions"
              :code="source?.code || creation.code"
              :operational-only="true"
            />
            <template v-for="section in sections" :key="section.title">
              <logic-creation-fields
                v-if="creationMode && ['cycle', 'intensity'].includes(section.key)"
                v-model="form"
                :kind="section.key"
              />
              <logic-frequency
                v-else-if="section.key === 'frequency'"
                operational-only
                v-model="form"
                :disabled="!editing"
              />
              <logic-damping-zone
                v-else-if="section.key === 'buffer'"
                v-model="form.buffer"
                :disabled="!editing"
              />
              <logic-probability
                v-else-if="section.key === 'probability'"
                v-model:positive="form.positive"
                :negative="form.negative"
                :disabled="!editing"
              />
              <logic-limits
                v-else-if="section.key === 'limits'"
                v-model="form"
                :disabled="!editing"
              />
              <logic-sovereign v-else-if="section.key === 'sovereign'" :model-value="form" />
              <profile-section v-else :title="section.title" :caption="section.caption"
                ><div class="workspace-form-grid">
                  <template v-for="field in section.fields" :key="field.key"
                    ><workspace-field
                      v-if="!field.when || field.when(form)"
                      :model-value="field.computed ? field.computed(form) : form[field.key]"
                      :field="{ ...field, disabled: field.disabled || !editing }"
                      @update:model-value="form[field.key] = $event"
                  /></template>
                </div>
              </profile-section>
            </template>
            <logic-creation-links
              v-if="creationMode"
              v-model="form.contracts"
              :state="contracts.state"
              disabled
              @retry="loadContracts"
            />
          </logic-configuration>
          <logic-creation-preview
            v-if="creationMode"
            :model-value="form"
            :currencies="currencyOptions"
            :configuration-valid="!validationError"
          />
        </div>
        <template v-if="!creationMode"
          ><section
            ref="linksPanel"
            class="logic-links"
            tabindex="-1"
            aria-label="Papéis Vinculados ao Motor"
          >
            <engine-cycle-impact
              v-if="editing && operation.state.data?.currentCycle?.status === 'Running'"
              :operation="operation.state.data"
              :model-value="form"
            />
            <engine-cycles
              ref="cyclesPanel"
              :engine-id="recordId"
              :start-adding="startCycle"
              :operation="operation.state.data"
              :disabled="editing || saving"
              @changed="loadOperation"
            />
            <logic-detail-links
              :editing="editing"
              :state="papers.state"
              :operation="operation.state.data"
              @retry="loadPapers"
            />
          </section>
          <logic-performance
            ref="performance"
            :editing="editing"
            :engine-id="recordId"
            :operation="operation.state.data"
            @history="historyOpen = true"
          />
        </template>
      </resource-state>
    </main>
    <logic-validation
      v-if="validationOpen"
      :error="validationError"
      :rules="validationRules"
      @close="validationOpen = false"
    />
  </div>
</template>
<script setup>
import { computed, nextTick, onScopeDispose, ref, watch } from 'vue'
import { useQuasar } from 'quasar'
import { createEngineCreation, validateEngineCreation } from 'src/services/engineCreation'
import ProfileSection from 'src/components/Entity/ProfileSection.vue'
import ResourceState from 'src/components/Finance/ResourceState.vue'
import WorkspaceField from './WorkspaceField.vue'
import LogicPerformance from './LogicPerformance.vue'
import LogicValidation from './LogicValidation.vue'
import LogicHistory from './LogicHistory.vue'
import LogicConfiguration from './LogicConfiguration.vue'
import LogicDampingZone from './LogicDampingZone.vue'
import LogicProbability from './LogicProbability.vue'
import LogicLimits from './LogicLimits.vue'
import LogicSovereign from './LogicSovereign.vue'
import LogicFrequency from './LogicFrequency.vue'
import LogicCreationPreview from './LogicCreationPreview.vue'
import LogicCreationFields from './LogicCreationFields.vue'
import LogicCreationLinks from './LogicCreationLinks.vue'
import LogicIdentity from './LogicIdentity.vue'
import LogicDetailHeader from './LogicDetailHeader.vue'
import LogicStructuralDefinitions from './LogicStructuralDefinitions.vue'
import LogicDetailLinks from './LogicDetailLinks.vue'
import EngineCycles from './EngineCycles.vue'
import EngineCycleImpact from './EngineCycleImpact.vue'
import EngineScheduleDialog from './EngineScheduleDialog.vue'
import { catalogLogicForm, validateStructuralDraft } from 'src/services/logicStructuralModel'
import { useFinanceResource } from 'src/composables/useFinanceResource'
import { financeGet, financeWrite } from 'src/services/financeService'
import { readEnginePapers } from 'src/services/enginePapers'
import { getPreferenceCatalog } from 'src/services/customerService'
import {
  readEngineOperation,
  saveEngineConfiguration,
  scheduleEngineChange,
  cancelEngineSchedule,
  changeEngineCycle,
} from 'src/services/engineOperations'
import { engineMomentAt } from 'src/services/engineCycleModel'
import { numberInputValue } from 'src/services/numberInputValue'
import {
  operationForm,
  engineConfiguration,
  engineIntervals,
  engineError,
  engineAlertText,
  engineDate,
} from 'src/services/engineOperationModel'
import {
  initialLogic,
  projectedFinalIndex,
  logicRuleResults,
  logicIntensityConstraint,
} from 'src/services/adminWorkspaceModel'
const props = defineProps({
    recordId: { type: String, default: null },
    startEditing: Boolean,
    startCycle: Boolean,
    focusLinks: Boolean,
  }),
  emit = defineEmits(['close', 'readonly', 'saved'])
const $q = useQuasar()
const creation = createEngineCreation({
  write: financeWrite,
  read: readEngineOperation,
  id: props.recordId,
  current: () => active,
})
const creationReady = ref(!props.recordId)
const creationMode = computed(
  () =>
    !props.recordId ||
    (creationReady.value &&
      !operation.state.loading &&
      !operation.state.error &&
      (operation.state.data === null || operation.state.data?.status === 'Draft')),
)
const performance = ref(null)
const linksPanel = ref(null)
const cyclesPanel = ref(null),
  scheduleOpen = ref(false),
  scheduleError = ref('')
const configurationExpanded = ref(true)
const intensityConstraint = computed(() => logicIntensityConstraint(form.value))
async function closeHistory() {
  historyOpen.value = false
  await nextTick()
  performance.value?.focusHistory()
}
const form = ref(initialLogic()),
  source = ref(null),
  editing = ref(!props.recordId || props.startEditing),
  error = ref(''),
  resource = useFinanceResource(),
  operation = useFinanceResource(),
  papers = useFinanceResource(),
  saving = ref(false),
  contracts = useFinanceResource(),
  currencyOptions = ref([]),
  catalogError = ref(false),
  historyOpen = ref(false),
  validationOpen = ref(false)
let active = true
watch(
  () => props.focusLinks && !resource.state.loading && !!resource.state.data,
  async (ready) => {
    if (!ready) return
    await nextTick()
    if (!active) return
    linksPanel.value?.scrollIntoView({ block: 'start' })
    linksPanel.value?.focus({ preventScroll: true })
  },
)

const baseline = ref('')
const operationMetrics = computed(() => {
  const value = operation.state.data
  return {
    currentIndex: value?.currentIndex,
    linkCount:
      papers.state.loading || papers.state.error || !Array.isArray(papers.state.data)
        ? null
        : papers.state.data.filter((row) => row.binding.connectionStatus === 'Connected').length,
    configurationValid:
      value?.configuration?.validationStatus === 'Valid'
        ? true
        : value?.configuration?.validationStatus === 'Invalid'
          ? false
          : null,
    configurationStatus: value?.configuration?.validationStatus,
    lastRun: value?.lastWindowStartUtc,
    startDate: engineDate(value?.currentCycle?.startsAtUtc),
    endDate: engineDate(value?.currentCycle?.closingAtUtc),
  }
})
const baselineForm = computed(() => (baseline.value ? JSON.parse(baseline.value) : {}))
const dirty = computed(() => JSON.stringify(form.value) !== baseline.value),
  validationError = computed(() => validateEngineCreation(form.value))
const fields = (items) =>
  items.map(([key, label, kind = 'number', extra = {}]) => ({ key, label, kind, ...extra }))
const sections = computed(() => [
  {
    key: 'cycle',
    title: props.recordId ? 'Parâmetros do Ciclo Trimestral' : 'Ciclo Trimestral',
    caption: 'Defina o período, índices e alvo do ciclo operacional.',
    fields: fields([
      ['initialIndex', 'Índice Inicial do Motor'],
      ['target', 'Alvo do Ciclo Trimestral (%) *'],
      [
        'finalIndex',
        'Índice Final Obrigatório — calculado',
        'number',
        { computed: projectedFinalIndex, disabled: true },
      ],
      ['startDate', 'Data de Início do Ciclo', 'date'],
      ['endDate', 'Data de Fechamento do Ciclo', 'date'],
    ]),
  },
  {
    key: 'frequency',
    title: 'Frequência de Atualização',
    fields: [],
  },
  {
    key: 'probability',
    title: 'Probabilidade Direcional Base',
    fields: [],
  },
  {
    key: 'intensity',
    title: 'Intensidade por Atualização',
    caption: 'Configure a magnitude de cada variação dentro dos limites.',
    fields: fields([
      [
        'intensityMode',
        'Modo de Intensidade',
        'select',
        { options: ['Percentual da Banda Diária'] },
      ],
      ['intensity', 'Intensidade Configurada (%)', 'number', { min: 0, max: 100 }],
    ]),
  },
  {
    key: 'limits',
    title: 'Limites Operacionais',
    fields: [],
  },
  {
    key: 'buffer',
    title: 'Zona de Amortecimento das Bordas',
    fields: [],
  },
  {
    key: 'sovereign',
    title: 'Fechamento Soberano',
    fields: [],
  },
])
const validationRules = computed(() => logicRuleResults(form.value))
async function loadContracts() {
  await contracts.load(async () => {
    let all = [],
      page = 1,
      pages = 1
    do {
      const r = await financeGet('admin/contracts', { page, pageSize: 100 })
      all.push(...(r.data || []))
      pages = Math.max(1, Number(r.pagination?.totalPages || 1))
      if (pages > 10000) throw Error('Refine a consulta.')
      page++
    } while (active && page <= pages)
    return all
  })
}
async function load() {
  if (!props.recordId) {
    baseline.value = JSON.stringify(form.value)
    return
  }
  await resource.load(async () => {
    const result = await financeGet('admin/contracts/catalog/engines', {
      includeNonSelectable: true,
    })
    const row = result.data?.find((r) => r.id === props.recordId)
    if (!row) throw Error('Registro indisponível.')
    if (active) {
      source.value = row
      form.value = catalogLogicForm(row)
      baseline.value = JSON.stringify(form.value)
    }
    return row
  })
  if (active && source.value) await Promise.all([loadOperation(), loadPapers()])
}
async function loadPapers() {
  if (!props.recordId) return
  const id = props.recordId
  await papers.load(() => readEnginePapers(id, () => active && props.recordId === id))
}
async function loadOperation() {
  const value = await operation.load(() => readEngineOperation(props.recordId))
  if (!active || value === undefined) return
  if (value) {
    source.value = { ...source.value, status: value.status }
    form.value = { ...catalogLogicForm(source.value), ...operationForm(value) }
    if (value.status === 'Draft') {
      form.value = {
        ...initialLogic(),
        ...catalogLogicForm(source.value),
        ...operationForm(value),
        initialIndex: value.currentIndex ?? 100,
        status: 'Em Análise',
        createFirstCycle: Boolean(value.nextCycle),
        ...(value.nextCycle
          ? {
              target: value.nextCycle.targetPercent,
              startDate: value.nextCycle.start?.date || '',
              startMoment: value.nextCycle.start?.moment || 'FirstUpdate',
              startAtNextUpdate: !value.nextCycle.start && Boolean(value.nextCycle.startsAtUtc),
              endDate: value.nextCycle.closing?.date || '',
              closingMoment: value.nextCycle.closing?.moment || 'LastUpdate',
            }
          : {}),
      }
      editing.value = true
    }
    if (value.status === 'Closed') editing.value = false
  }
  if (!value && source.value) {
    form.value = {
      ...initialLogic(),
      name: source.value.name || '',
      description: source.value.description || '',
    }
    editing.value = true
  }
  baseline.value = JSON.stringify(form.value)
  creationReady.value = true
}
function patchStructural(patch) {
  form.value = { ...form.value, ...patch }
}
async function saveCreation(draft) {
  if (saving.value) return
  error.value = validateEngineCreation(form.value)
  if (error.value) {
    validationOpen.value = true
    return
  }
  saving.value = true
  try {
    const result = await creation.save({ ...form.value }, { draft })
    if (!active || !result) return
    source.value = { ...source.value, id: result.id, code: result.code }
    error.value = ''
    if (result.draft) {
      $q.notify({
        type: 'positive',
        message: 'Rascunho salvo. O índice inicial será gravado na ativação.',
      })
    } else {
      if (props.recordId) {
        await loadOperation()
        if (!active) return
        editing.value = false
      }
      emit('saved', result)
    }
  } catch (e) {
    if (active)
      error.value =
        (creation.id
          ? 'O motor já foi cadastrado; a etapa seguinte não terminou. Tente novamente para continuar no mesmo motor. '
          : '') + engineError(e)
  } finally {
    if (active) saving.value = false
  }
}
function saveDraft() {
  return saveCreation(true)
}
async function confirm() {
  if (saving.value) return
  if (creationMode.value) return saveCreation(false)
  if (props.recordId) {
    error.value = validateStructuralDraft(form.value, baselineForm.value)
    if (error.value) return
    if (
      operation.state.loading ||
      operation.state.error ||
      operation.state.data?.status === 'Closed'
    )
      return
    if (
      ['initialIndex', 'startDate', 'startMoment'].some(
        (key) => form.value[key] !== baselineForm.value[key],
      )
    ) {
      error.value = 'O índice inicial e o início de um ciclo em andamento não podem ser alterados.'
      return
    }
    const draft = { ...form.value }
    const cycleChanged = ['target', 'endDate', 'closingMoment'].some(
      (key) => draft[key] !== baselineForm.value[key],
    )
    const configChanged = [
      'interval',
      'positive',
      'negative',
      'intensity',
      'dailyCeiling',
      'dailyFloor',
      'monthlyCeiling',
      'monthlyFloor',
      'buffer',
    ].some((key) => draft[key] !== baselineForm.value[key])
    let payload, cyclePayload
    try {
      if (configChanged) payload = engineConfiguration(draft, operation.state.data?.configuration)
      if (cycleChanged) {
        if (operation.state.data?.currentCycle?.status !== 'Running')
          throw Error('O motor não possui um ciclo em andamento para alterar.')
        const target = numberInputValue(draft.target),
          at = engineMomentAt(draft.endDate, draft.closingMoment, draft.interval)
        if (target === null || target <= -100) throw Error('Informe um alvo maior que -100%.')
        if (at === null || at <= Date.now())
          throw Error('O fechamento do ciclo deve estar no futuro.')
        cyclePayload = {
          targetPercent: target,
          closing: { date: draft.endDate, moment: draft.closingMoment },
        }
      }
    } catch (e) {
      error.value = e.message
      return
    }
    if (!configChanged && !cycleChanged) return
    saving.value = true
    let configurationSaved = false
    try {
      if (configChanged) {
        await saveEngineConfiguration(props.recordId, payload, Boolean(operation.state.data))
        configurationSaved = true
      }
      if (!active) return
      if (cycleChanged)
        await changeEngineCycle(props.recordId, operation.state.data.currentCycle.id, cyclePayload)
      if (!active) return
      editing.value = false
      await loadOperation()
      cyclesPanel.value?.reload()
      emit('readonly')
    } catch (e) {
      if (active) {
        if (configurationSaved) {
          await loadOperation()
          if (active)
            form.value = {
              ...form.value,
              target: draft.target,
              endDate: draft.endDate,
              closingMoment: draft.closingMoment,
            }
        }
        if (active)
          error.value =
            (configurationSaved
              ? 'A configuração foi salva; a alteração do ciclo não foi concluída. '
              : '') + engineError(e)
      }
    } finally {
      if (active) saving.value = false
    }
    return
  }
}
function openSchedule() {
  if (saving.value || editing.value || !['Active', 'Paused'].includes(operation.state.data?.status))
    return
  scheduleError.value = ''
  scheduleOpen.value = true
}
async function cancelSchedule() {
  if (saving.value || editing.value || !operation.state.data?.scheduledChange) return
  saving.value = true
  error.value = ''
  try {
    await cancelEngineSchedule(props.recordId)
    if (active) await loadOperation()
  } catch (e) {
    if (active) error.value = engineError(e)
  } finally {
    if (active) saving.value = false
  }
}
async function pause(payload) {
  if (saving.value || editing.value) return
  saving.value = true
  error.value = ''
  try {
    await scheduleEngineChange(props.recordId, operation.state.data?.status, payload)
    if (active) {
      scheduleOpen.value = false
      await loadOperation()
    }
  } catch (e) {
    if (active) scheduleError.value = engineError(e)
  } finally {
    saving.value = false
  }
}
function cancel() {
  if (props.recordId && editing.value) {
    form.value = JSON.parse(baseline.value)
    editing.value = false
    error.value = ''
    emit('readonly')
  } else emit('close')
}
load()
if (!props.recordId) loadContracts()
async function loadCatalog() {
  catalogError.value = false
  try {
    const c = await getPreferenceCatalog()
    if (!Array.isArray(c.currencies)) throw Error('Catálogo indisponível.')
    if (active)
      currencyOptions.value = c.currencies.map((c) => ({
        label: c.label,
        value: c.value || c.code,
      }))
  } catch {
    if (active) catalogError.value = true
  }
}
loadCatalog()
onScopeDispose(() => {
  active = false
  resource.reset()
  operation.reset()
  papers.reset()
  contracts.reset()
})
</script>
<style scoped>
.engine-operation-alert {
  color: #fee685;
  border: 1px solid #fee68555;
  border-radius: 8px;
  background: #fee6850a;
  margin: 12px 0;
  font-size: 12px;
}
.engine-operation-alert.information {
  color: #a4dfff;
  border-color: #00a3ff55;
}
.logic-links {
  scroll-margin-top: 20px;
}
@media (max-width: 1023px) {
  .logic-links {
    scroll-margin-top: 72px;
  }
}
.logic-links:focus-visible {
  outline: 2px solid #00a3ff;
  outline-offset: 4px;
  border-radius: 14px;
}
.logic-existing {
  max-width: 1552px;
  margin: auto;
}
</style>

<style scoped lang="scss" src="./logicCreation.scss"></style>

<style scoped>
.logic-detail-main {
  max-width: 1600px;
  padding: 32px 24px;
  margin: auto;
}
.logic-detail:deep(.logic-performance) {
  border: 0;
  background: transparent;
  backdrop-filter: none;
  box-shadow: none;
  margin-top: 24px;
  border-radius: 0;
}
.logic-detail:deep(.logic-performance > .profile-section__heading) {
  padding: 0;
  border: 0;
  background: transparent;
  min-height: 28px;
  margin-bottom: 16px;
  align-items: center;
  flex-wrap: wrap;
}
.logic-detail:deep(.logic-performance > .profile-section__heading h2) {
  font-size: 12px;
  line-height: 20px;
  letter-spacing: 0.6px;
  text-transform: uppercase;
}
.logic-detail:deep(.logic-performance > .profile-section__body) {
  padding: 0;
}
.logic-detail:deep(.logic-performance > .profile-section__heading .q-btn) {
  font-size: 10px;
  min-height: 24px;
  line-height: 15px;
  padding: 2px 8px;
}
@media (max-width: 600px) {
  .logic-detail-main {
    padding: 24px 16px;
  }
}
</style>
