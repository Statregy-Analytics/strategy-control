<template>
  <section class="market-sets">
    <h3>Usar conjunto pronto</h3>
    <header>
      <h4>Conjuntos salvos</h4>
      <q-btn-toggle
        v-model="filter"
        no-caps
        outline
        :options="[
          { label: 'Mais recentes', value: 'recent' },
          { label: `Todos (${rows.length})`, value: 'all' },
        ]"
      />
    </header>
    <resource-state :state="state" @retry="$emit('retry')">
      <div v-if="!rows.length" class="market-sets-empty">Nenhum conjunto salvo.</div>
      <article v-for="row in visibleRows" :key="row.id" class="saved-market-set">
        <div>
          <strong>{{ row.name }}</strong>
          <p>
            {{ row.marketCount ?? row.markets?.length ?? row.marketCodes?.length ?? '—' }} mercados
            · {{ row.exchangeCount ?? '—' }} bolsas
          </p>
          <small
            >Criado em {{ dateLabel(row.createdAtUtc) }} · último uso em
            {{ dateLabel(row.lastUsedAtUtc) }}</small
          >
        </div>
        <q-btn
          outline
          no-caps
          label="Usar conjunto"
          :loading="busy === row.id"
          :disable="Boolean(busy)"
          @click="$emit('use', row)"
        />
      </article>
    </resource-state>
    <h4>Montar um conjunto novo</h4>
    <p>
      Marque os mercados que entram no conjunto. Ao juntar, o conjunto fica salvo na lista de cima,
      para os próximos contratos.
    </p>
    <resource-state :state="regionState" @retry="$emit('retry-regions')"
      ><div class="market-grid">
        <label
          v-for="market in markets"
          :key="market.code"
          :class="{ 'market-selected': codes.includes(market.code) }"
          ><div>
            <q-checkbox
              dark
              color="white"
              v-model="codes"
              :val="market.code"
              :disable="creating"
              :aria-label="market.name"
              dense
            /><strong>{{ market.name }}</strong>
          </div>
          <p>
            {{ market.exchanges.length }} {{ market.exchanges.length === 1 ? 'bolsa' : 'bolsas' }}
          </p>
          <small>{{ market.exchanges.join(', ') }}</small></label
        >
      </div></resource-state
    >
    <footer>
      <span
        >{{ selection.marketCount }} mercados marcados · {{ selection.exchangeCount }} bolsas</span
      ><q-input
        v-model="name"
        outlined
        dense
        aria-label="Nome do conjunto"
        :disable="creating"
        maxlength="200"
      /><q-btn
        outline
        no-caps
        label="Juntar e Usar"
        :disable="!createSet || !codes.length || !name.trim() || creating"
        :loading="creating"
        @click="create"
        ><q-tooltip v-if="!createSet"
          >Gravação de mercados e último uso ainda indisponível na API.</q-tooltip
        ></q-btn
      >
    </footer>
    <p v-if="error" role="alert" class="text-negative">{{ error }}</p>
  </section>
</template>
<script setup>
import { computed, ref, watch } from 'vue'
import ResourceState from 'src/components/Finance/ResourceState.vue'
import {
  contractMarkets,
  marketSetSelection,
  recentMarketSets,
  normalizeMarketRegions,
} from 'src/services/contractMarketSets'
import { dateLabel } from 'src/services/financeService'
const props = defineProps({
  state: { type: Object, required: true },
  regions: { type: Object, default: null },
  busy: { type: String, default: null },
  createSet: { type: Function, default: null },
})
const emit = defineEmits(['retry', 'retry-regions', 'use', 'created'])
const codes = ref([]),
  name = ref(''),
  filter = ref('recent'),
  creating = ref(false),
  error = ref('')
const markets = computed(() =>
    props.regions ? normalizeMarketRegions(props.regions.data || []) : contractMarkets,
  ),
  regionState = computed(
    () => props.regions || { data: markets.value, loading: false, error: null },
  ),
  selection = computed(() => marketSetSelection(codes.value, markets.value)),
  rows = computed(() => recentMarketSets(props.state.data || [])),
  visibleRows = computed(() => (filter.value === 'all' ? rows.value : rows.value.slice(0, 5)))
watch(selection, (next, previous) => {
  if (!name.value || name.value === previous?.name) name.value = next.name
})
async function create() {
  if (!props.createSet || creating.value || !codes.value.length || !name.value.trim()) return
  creating.value = true
  error.value = ''
  try {
    const result = await props.createSet({ ...selection.value, name: name.value.trim() })
    if (!result?.id) throw Error('unconfirmed')
    emit('created', result)
    emit('use', result)
  } catch {
    error.value = 'Não foi possível salvar o conjunto. A seleção foi mantida.'
  } finally {
    creating.value = false
  }
}
</script>
<style scoped>
.market-sets {
  color: #fff;
  font-size: 12px;
}
.market-sets h3,
.market-sets h4 {
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  margin: 0 0 12px;
}
.market-sets h4 {
  margin-top: 16px;
}
.market-sets header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.market-sets header h4 {
  margin: 0;
}
.market-sets p {
  margin: 6px 0;
  color: #ffffffb8;
}
.market-sets small {
  font-size: 10px;
  color: #ffffffb8;
}
.saved-market-set {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  align-items: center;
  padding: 12px 16px;
  border: 1px solid #ffffff40;
  border-radius: 10px;
  margin-top: 8px;
  background: #ffffff08;
}
.saved-market-set > div {
  min-width: 0;
  overflow-wrap: anywhere;
}
.saved-market-set > .q-btn {
  flex: none;
}
.market-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 12px;
}
.market-grid > label {
  padding: 12px;
  border: 1px solid #ffffff40;
  border-radius: 12px;
  background: #ffffff08;
  cursor: pointer;
  min-width: 0;
}
.market-grid > label.market-selected {
  border: 2px solid #ffffffb8;
  padding: 11px;
}
.market-grid > label > div {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}
.market-grid strong {
  overflow-wrap: anywhere;
}
.market-grid :deep(.q-checkbox) {
  color: #fff;
}
.market-sets footer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  margin-top: 12px;
  border: 1px solid #ffffff40;
  border-radius: 8px;
  background: #ffffff08;
  flex-wrap: wrap;
}
.market-sets footer > .q-input {
  flex: 1;
  min-width: 160px;
}
.market-sets :deep(.q-btn) {
  font-size: 12px;
}
.market-sets-empty {
  padding: 12px;
  color: #ffffffb8;
}
@media (max-width: 650px) {
  .market-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .saved-market-set {
    flex-wrap: wrap;
  }
}
@media (max-width: 420px) {
  .market-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style scoped>
.market-sets :deep(.q-field__native),
.market-sets :deep(.q-field__input) {
  color: #fff;
}
.market-sets :deep(.q-field__control:before) {
  border-color: #ffffff40;
}
</style>
