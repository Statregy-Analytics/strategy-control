<template>
  <div class="customer-select">
    <q-select
      :model-value="selection"
      outlined
      dense
      use-input
      :clearable="clearable"
      :placeholder="modelValue ? undefined : placeholder || 'Nome, ID, CPF/CNPJ...'"
      popup-content-class="customer-select-menu"
      :dropdown-icon="dropdownIcon"
      input-debounce="350"
      :options="options"
      :loading="loading || resolving"
      option-value="customerId"
      option-label="displayName"
      emit-value
      map-options
      aria-label="Cliente"
      @filter="search"
      @update:model-value="$emit('update:modelValue', $event)"
    >
      <template #option="scope"
        ><q-item v-bind="scope.itemProps" class="customer-select-option"
          ><q-item-section avatar
            ><q-icon
              :name="
                scope.opt.kind === 'Organization' ? 'business' : 'person_outline'
              " /></q-item-section
          ><q-item-section
            ><q-item-label>{{ scope.opt.displayName }}</q-item-label
            ><q-item-label caption>{{ details(scope.opt) }}</q-item-label></q-item-section
          ></q-item
        ></template
      >
      <template #no-option
        ><q-item
          ><q-item-section>{{
            error || 'Nenhum cliente encontrado. Digite um nome.'
          }}</q-item-section></q-item
        ></template
      > </q-select
    ><small v-if="showDetails && selectedCustomer">{{ details(selectedCustomer) }}</small>
  </div>
</template>
<script setup>
import { computed, ref, watch, onScopeDispose } from 'vue'
import { lookupCustomers, listCustomerCards } from 'src/services/customerService'
const props = defineProps({
  modelValue: { type: String, default: null },
  current: { type: Object, default: null },
  selectedLabel: { type: String, default: null },
  resolving: Boolean,
  showDetails: Boolean,
  clearable: { type: Boolean, default: true },
  placeholder: { type: String, default: undefined },
  dropdownIcon: { type: String, default: undefined },
  lookup: { type: Function, default: lookupCustomers },
})
const emit = defineEmits(['update:modelValue', 'resolved'])
const options = ref([]),
  loading = ref(false),
  error = ref('')
const selection = computed(() =>
  props.modelValue && props.selectedLabel !== null
    ? {
        customerId: props.modelValue,
        displayName:
          props.selectedLabel ||
          options.value.find((option) => option.customerId === props.modelValue)?.displayName ||
          '',
      }
    : props.modelValue,
)
watch(
  () => props.current,
  (value) => {
    if (value) options.value = [value]
  },
  { immediate: true },
)
watch(
  [() => props.modelValue, options],
  () => {
    const option = options.value.find((item) => item.customerId === props.modelValue)
    if (option?.displayName) emit('resolved', option)
  },
  { immediate: true },
)
const selectedCustomer = computed(
  () =>
    options.value.find((item) => item.customerId === props.modelValue) ||
    (props.current?.customerId === props.modelValue ? props.current : null),
)
const details = (row) =>
  [row.maskedDocument, 'ID: ' + (row.strategyId || row.customerId), row.maskedContact]
    .filter(Boolean)
    .join(' · ')
let sequence = 0
onScopeDispose(() => {
  sequence++
})
async function search(value, update) {
  const current = ++sequence
  loading.value = true
  error.value = ''
  try {
    const result =
      props.showDetails && props.lookup === lookupCustomers
        ? {
            customers: (await listCustomerCards({ search: value, page: 1, pageSize: 20 })).data.map(
              (row) => ({ ...row, kind: row.customerKind, maskedContact: row.primaryContact }),
            ),
          }
        : await props.lookup({ search: value, limit: 20 })
    if (current === sequence)
      update(() => {
        options.value = [
          ...new Map(
            [...(props.current ? [props.current] : []), ...(result.customers || [])].map((c) => [
              c.customerId,
              c,
            ]),
          ).values(),
        ]
      })
  } catch {
    if (current === sequence) {
      error.value = 'Falha na busca. Digite novamente para tentar.'
      update(() => {
        options.value = []
      })
    }
  } finally {
    if (current === sequence) loading.value = false
  }
}
</script>

<style scoped>
.customer-select {
  min-width: 0;
}
.customer-select > small {
  display: block;
  margin-top: 6px;
  color: #ffffffb8;
  font-size: 12px;
  overflow-wrap: anywhere;
}
.customer-select-option {
  border: 1px solid #ffffff29;
  border-radius: 8px;
  margin: 4px;
}
.customer-select-option :deep(.q-item__label--caption) {
  color: #ffffffb8;
  overflow-wrap: anywhere;
}
</style>

<style>
.customer-select-menu {
  background: linear-gradient(160deg, #263543f5, #141b29f5);
  color: #fff;
  border: 1px solid #ffffff29;
  border-radius: 8px;
  backdrop-filter: blur(20px);
}
.customer-select-menu .q-item--active {
  border-color: #ffffffb8;
  background: #ffffff12;
}
.customer-select-menu .q-item__label--caption {
  color: #ffffffb8;
}
</style>
