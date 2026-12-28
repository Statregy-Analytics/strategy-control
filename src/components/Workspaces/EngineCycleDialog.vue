<template>
  <q-dialog
    :model-value="true"
    :persistent="busy"
    @update:model-value="!$event && !busy && $emit('close')"
  >
    <q-card class="engine-dialog">
      <header>
        <h2>{{ cycle ? 'Editar Ciclo ' + cycle.sequence : 'Adicionar Ciclo' }}</h2>
        <button type="button" aria-label="Fechar ciclo" :disabled="busy" @click="$emit('close')">
          <img src="/icons/logics/m4/923c6cf326296439.svg" alt="" />
        </button>
      </header>
      <main>
        <form @submit.prevent="submit">
          <p>
            {{
              cycle
                ? 'Ciclo agendado: início, fechamento e alvo podem mudar enquanto ele não começa.'
                : 'O ciclo define o alvo e o fechamento soberano do motor no período.'
            }}
          </p>
          <div class="engine-dialog-fields">
            <engine-moment-field
              v-model:date="form.startDate"
              v-model:moment="form.startMoment"
              v-model:next="form.next"
              label="Início do ciclo"
              allow-next
              :next-label="nextLabel"
              :disabled="busy"
            />
            <engine-moment-field
              v-model:date="form.endDate"
              v-model:moment="form.endMoment"
              label="Fechamento do ciclo"
              :disabled="busy"
            />
            <percent-input
              v-model="form.target"
              label="Alvo do Ciclo (%)"
              :label-size="10"
              :label-line-height="14"
              localized
              :disabled="busy"
            />
          </div>
          <div class="engine-dialog-indices">
            <div>
              <span class="engine-dialog-label"
                ><img src="/icons/logics/m4/b58389d7a7c280e7.svg" alt="" />Índice inicial do
                ciclo<img src="/icons/logics/m4/e347c2ae6474a06d.svg" alt=""
              /></span>
              <div class="engine-readonly">Definido no início</div>
              <small>Índice do motor {{ startDescription }}</small>
            </div>
            <div>
              <span class="engine-dialog-label"
                >Índice Final Soberano<img src="/icons/logics/m4/e347c2ae6474a06d.svg" alt=""
              /></span>
              <div class="engine-readonly">Definido no início</div>
              <small>Calculado: índice inicial × (1 + {{ percent(form.target) }})</small>
            </div>
          </div>
          <aside class="engine-dialog-rules">
            <strong>Regras do ciclo</strong>
            <p>
              Começa {{ startDescription }} e fecha em
              {{ cycleMomentLabel({ date: form.endDate, moment: form.endMoment }) }}.
            </p>
            <p v-if="lastTime">
              Neste motor, de {{ interval }} em {{ interval }} min: primeira às 00:00 e última às
              {{ lastTime }}.
            </p>
            <p>O início e o fechamento são sempre no futuro.</p>
            <p>Dois ciclos não ocupam o mesmo período.</p>
          </aside>
          <p v-if="validation || error" class="engine-dialog-error" role="alert">
            {{ validation || error }}
          </p>
          <footer>
            <q-btn flat no-caps label="Cancelar" :disable="busy" @click="$emit('close')" /><q-btn
              flat
              no-caps
              type="submit"
              :loading="busy"
              :disable="busy || (Boolean(cycle) && !dirty)"
              ><img src="/icons/logics/m4/da5923375ee20679.svg" alt="" />{{
                cycle ? 'Salvar alterações' : 'Adicionar ciclo'
              }}</q-btn
            >
          </footer>
        </form>
      </main>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { computed, reactive, ref } from 'vue'
import EngineMomentField from './EngineMomentField.vue'
import PercentInput from 'src/components/Form/PercentInput.vue'
import {
  cycleDraft,
  cyclePayload,
  nextEngineWindow,
  engineMomentAt,
  cycleMomentLabel,
} from 'src/services/engineCycleModel'
import { engineTime } from 'src/services/engineOperationModel'
import { structuralPercent as percent } from 'src/services/logicStructuralModel'
const props = defineProps({
  cycle: { type: Object, default: null },
  interval: { type: Number, default: 15 },
  busy: Boolean,
  error: String,
})
const emit = defineEmits(['close', 'save'])
const form = reactive(cycleDraft(props.cycle)),
  baseline = JSON.stringify(form),
  validation = ref('')
const dirty = computed(() => JSON.stringify(form) !== baseline)
const nextLabel = computed(() =>
  engineTime(new Date(nextEngineWindow(props.interval)).toISOString()),
)
const startDescription = computed(() =>
  form.next
    ? 'na próxima atualização (' + nextLabel.value + ')'
    : 'em ' + cycleMomentLabel({ date: form.startDate, moment: form.startMoment }),
)
const lastTime = computed(() => {
  const at = engineMomentAt('2027-01-01', 'LastUpdate', props.interval)
  return at === null
    ? ''
    : new Intl.DateTimeFormat('pt-BR', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
      }).format(at)
})
function submit() {
  if (props.busy) return
  validation.value = ''
  try {
    emit('save', cyclePayload(form, props.interval))
  } catch (e) {
    validation.value = e.message
  }
}
</script>
<style lang="scss" src="./engineDialogs.scss"></style>
