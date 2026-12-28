<template>
  <profile-section
    v-if="kind === 'cycle'"
    class="logic-create-cycle"
    title="Ciclo"
    caption="Defina o período, índices e alvo do ciclo operacional."
    icon-src="/icons/logics/limits/calendar.svg"
  >
    <div class="logic-create-first">
      <div>
        <strong>Criar com o primeiro ciclo</strong>
        <p>
          Desativado, o motor é criado sem ciclo e roda sem alvo nem fechamento até um ciclo ser
          adicionado.
        </p>
      </div>
      <q-toggle
        :model-value="modelValue.createFirstCycle !== false"
        aria-label="Criar com o primeiro ciclo"
        @update:model-value="set('createFirstCycle', $event)"
      />
    </div>
    <div class="logic-create-three">
      <label-form text-label="Índice Inicial do Motor"
        ><q-input
          :model-value="indexText"
          aria-label="Índice Inicial do Motor"
          inputmode="decimal"
          outlined
          dense
          dark
          hide-bottom-space
          @focus="indexEditing = true"
          @blur="indexEditing = false"
          @update:model-value="updateIndex"
      /></label-form>
      <percent-input
        :model-value="modelValue.target"
        label="Alvo do Ciclo (%) *"
        :disabled="modelValue.createFirstCycle === false"
        localized
        @update:model-value="set('target', $event)"
      />
      <label-form text-label="Índice Final Obrigatório — calculado"
        ><q-input
          :model-value="indexDisplay(finalIndex)"
          aria-label="Índice Final Obrigatório — calculado"
          disable
          outlined
          dense
          dark
          hide-bottom-space
      /></label-form>
    </div>
    <div class="logic-create-two">
      <engine-moment-field
        :date="modelValue.startDate"
        :moment="modelValue.startMoment || 'FirstUpdate'"
        :next="modelValue.startAtNextUpdate"
        :disabled="modelValue.createFirstCycle === false"
        label="Data de Início do Ciclo"
        allow-next
        @update:date="set('startDate', $event)"
        @update:moment="set('startMoment', $event)"
        @update:next="set('startAtNextUpdate', $event)"
      />
      <engine-moment-field
        :date="modelValue.endDate"
        :moment="modelValue.closingMoment || 'LastUpdate'"
        :disabled="modelValue.createFirstCycle === false"
        label="Data de Fechamento do Ciclo"
        @update:date="set('endDate', $event)"
        @update:moment="set('closingMoment', $event)"
      />
    </div>
    <p class="logic-create-note">
      <img src="/icons/logics/create/1484-77672-imgTarget.svg" alt="" />O índice final obrigatório
      <template v-if="modelValue.createFirstCycle !== false"
        >será alcançado no fechamento do ciclo, independentemente das oscilações
        intermediárias.</template
      ><template v-else
        >fica sem efeito até um ciclo ser adicionado. Sem ciclo, o motor roda sem alvo nem
        fechamento.</template
      >
    </p>
  </profile-section>
  <profile-section
    v-else
    title="Intensidade por Atualização"
    caption="Configure a magnitude de cada variação dentro dos limites."
    icon-src="/icons/logics/create/1484-77833-imgActivity.svg"
  >
    <div class="logic-create-two">
      <label-form text-label="Modo de Intensidade"
        ><glass-select
          :model-value="modelValue.intensityMode"
          :options="[{ label: 'Percentual da Banda Diária', value: 'Percentual da Banda Diária' }]"
          aria-label="Modo de Intensidade"
          dropdown-icon="img:/icons/logics/frequency/chevron.svg"
          @update:model-value="set('intensityMode', $event)" /></label-form
      ><percent-input
        :model-value="modelValue.intensity"
        label="Intensidade Configurada (%)"
        localized
        :min="0"
        :max="100"
        @update:model-value="set('intensity', $event)"
      />
    </div>
  </profile-section>
</template>
<script setup>
import { computed, ref } from 'vue'
import EngineMomentField from './EngineMomentField.vue'
import ProfileSection from 'src/components/Entity/ProfileSection.vue'
import LabelForm from 'src/components/Form/LabelForm.vue'
import PercentInput from 'src/components/Form/PercentInput.vue'
import GlassSelect from 'src/components/Entity/GlassSelect.vue'
import { projectedFinalIndex } from 'src/services/adminWorkspaceModel'
import { decimalInputValue, numberInputValue } from 'src/services/numberInputValue'
const props = defineProps({
  modelValue: { type: Object, required: true },
  kind: { type: String, required: true },
})
const emit = defineEmits(['update:modelValue'])
const indexEditing = ref(false),
  rawIndex = ref('')
const finalIndex = computed(() =>
  props.modelValue.createFirstCycle === false ? null : projectedFinalIndex(props.modelValue),
)
function indexDisplay(value) {
  const n = numberInputValue(value)
  return n === null
    ? ''
    : n.toLocaleString('pt-BR', {
        minimumFractionDigits: 4,
        maximumFractionDigits: 4,
        useGrouping: false,
      })
}
const indexText = computed(() =>
  indexEditing.value && rawIndex.value !== ''
    ? rawIndex.value
    : indexDisplay(props.modelValue.initialIndex),
)
function set(key, value) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}
function updateIndex(value) {
  rawIndex.value = String(value ?? '')
  set('initialIndex', decimalInputValue(value))
}
</script>
<style scoped>
.logic-create-first {
  display: flex;
  gap: 16px;
  justify-content: space-between;
  margin-bottom: 24px;
  font-size: 14px;
}
.logic-create-first p {
  color: #ffffff99;
  font-size: 12px;
  margin: 4px 0 0;
}
.logic-create-two,
.logic-create-three {
  display: grid;
  gap: 24px;
  min-width: 0;
}
.logic-create-two {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.logic-create-three {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-bottom: 24px;
}
.logic-create-note {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 24px 0 0;
  padding: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
  color: #fee685;
  font-size: 12px;
  line-height: 20px;
}
.logic-create-note img {
  flex: none;
}
@media (max-width: 600px) {
  .logic-create-two,
  .logic-create-three {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
