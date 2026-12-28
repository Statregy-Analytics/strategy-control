<template>
  <q-dialog
    :model-value="true"
    :persistent="busy"
    @update:model-value="!$event && !busy && $emit('close')"
  >
    <q-card class="engine-dialog">
      <header>
        <h2>{{ pausing ? 'Pausar Lógica' : 'Iniciar Lógica' }}</h2>
        <button
          type="button"
          aria-label="Fechar programação"
          :disabled="busy"
          @click="$emit('close')"
        >
          <img src="/icons/logics/m4/923c6cf326296439.svg" alt="" />
        </button>
      </header>
      <main>
        <form @submit.prevent="submit">
          <p>
            {{
              pausing
                ? 'O motor para de atualizar e fica pausado até ser iniciado de novo.'
                : 'O motor volta a atualizar a partir da atualização escolhida.'
            }}
          </p>
          <engine-moment-field
            v-model:date="form.date"
            v-model:moment="form.moment"
            v-model:next="form.next"
            :label="pausing ? 'Data da pausa' : 'Data do início'"
            allow-next
            :next-text="
              pausing ? 'Pausar na próxima atualização' : 'Iniciar na próxima atualização'
            "
            :next-label="'Próxima atualização'"
            :disabled="busy"
          />
          <aside class="engine-dialog-rules">
            <strong>{{ pausing ? 'Regras da pausa' : 'Regras do início' }}</strong>
            <p v-if="form.next">
              {{
                pausing
                  ? 'A pausa vale agora; a próxima atualização já não é feita.'
                  : 'O motor volta a atualizar, sem recuperar as janelas do período pausado.'
              }}
            </p>
            <p v-else>
              {{ pausing ? 'Pausa programada para ' : 'O motor volta em '
              }}{{ cycleMomentLabel({ date: form.date, moment: form.moment }) }}.
            </p>
            <template v-if="pausing"
              ><p>
                Com “Primeira”, a pausa vale desde o começo do dia: nesse dia o motor não atualiza.
              </p>
              <p>Com “Última”, o motor faz a última atualização do dia e pausa.</p>
              <p>Pausado, os contratos continuam aceitando aporte e resgate.</p>
              <p>
                O ciclo em andamento fecha na data dele, e nenhum ciclo começa com o motor pausado.
              </p></template
            >
            <template v-else
              ><p>Com “Última”, o motor volta na última atualização do dia.</p>
              <p>O ciclo que estiver em espera começa quando o motor voltar.</p>
              <p>Se o fechamento de um ciclo em espera já passou, ele não começa mais.</p></template
            >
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
              :disable="busy"
              ><img src="/icons/logics/m4/da5923375ee20679.svg" alt="" />{{
                form.next
                  ? pausing
                    ? 'Pausar lógica'
                    : 'Iniciar lógica'
                  : pausing
                    ? 'Programar pausa'
                    : 'Programar início'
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
import { schedulePayload, cycleMomentLabel } from 'src/services/engineCycleModel'
const props = defineProps({
  status: String,
  interval: { type: Number, default: 15 },
  busy: Boolean,
  error: String,
})
const emit = defineEmits(['close', 'save']),
  validation = ref(''),
  form = reactive({ date: '', moment: 'FirstUpdate', next: false })
const pausing = computed(() => props.status === 'Active')
function submit() {
  if (props.busy) return
  validation.value = ''
  try {
    emit('save', schedulePayload(form, props.status, props.interval))
  } catch (e) {
    validation.value = e.message
  }
}
</script>
<style lang="scss" src="./engineDialogs.scss"></style>
