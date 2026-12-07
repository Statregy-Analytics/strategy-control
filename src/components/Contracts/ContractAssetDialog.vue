<template>
  <q-dialog
    :model-value="true"
    :persistent="saving || busy"
    @update:model-value="!$event && !saving && !busy && $emit('close')"
    ><q-card class="contract-asset-dialog" :class="{ 'contract-asset-dialog--crypto': cryptoMode }">
      <header>
        <h2>{{ asset ? 'Editar Ativo Elegível' : 'Adicionar Ativo Elegível' }}</h2>
        <q-btn
          flat
          round
          dense
          :disable="saving || busy"
          aria-label="Fechar ativo"
          @click="$emit('close')"
          ><span class="asset-close"
            ><img
              :src="
                cryptoMode
                  ? '/icons/contracts/ct06-crypto/close-a.svg'
                  : '/icons/contracts/ct06-vector.svg'
              "
              alt="" /><img
              :src="
                cryptoMode
                  ? '/icons/contracts/ct06-crypto/close-b.svg'
                  : '/icons/contracts/ct06-vector1.svg'
              "
              alt="" /></span
        ></q-btn>
      </header>
      <q-banner v-if="error" class="asset-dialog-error" role="alert">{{ error }}</q-banner>
      <label-form text-label="Tipo de Ativo *"
        ><div class="asset-types" role="radiogroup" aria-label="Tipo de ativo">
          <button
            type="button"
            role="radio"
            :aria-checked="!cryptoMode"
            :disabled="saving || busy || !!asset"
            class="asset-type"
            @click="selectType('ExchangeTraded')"
          >
            <span class="asset-radio"
              ><img v-if="!cryptoMode" src="/icons/contracts/ct06-circle.svg" alt="" /></span
            >Ativo de bolsa</button
          ><button
            type="button"
            role="radio"
            :aria-checked="cryptoMode"
            :disabled="saving || busy || !!asset"
            class="asset-type"
            @click="selectType('Crypto')"
          >
            <span class="asset-radio"
              ><img v-if="cryptoMode" src="/icons/contracts/ct06-crypto/circle.svg" alt="" /></span
            >Criptoativo
          </button>
        </div></label-form
      >
      <template v-if="cryptoMode">
        <resource-state :state="cryptos.state" @retry="loadCryptos">
          <label-form text-label="Criptoativo *"
            ><glass-select
              v-model="form.cryptoId"
              :options="cryptos.state.data || []"
              option-value="id"
              option-label="label"
              aria-label="Criptoativo *"
              placeholder="Selecione o criptoativo"
              :readonly="!!asset"
              dropdown-icon="img:/icons/contracts/ct06-crypto/chevron.svg"
              :disable="saving || busy"
          /></label-form>
          <label-form text-label="Rede *"
            ><glass-select
              v-model="form.networkId"
              :options="networkOptions"
              option-value="networkId"
              option-label="label"
              aria-label="Rede *"
              placeholder="Selecione a rede"
              popup-class="crypto-network-menu"
              dropdown-icon="img:/icons/contracts/ct06-crypto/chevron.svg"
              :disable="saving || busy || !selectedCrypto"
            >
              <template #option="scope"
                ><q-item
                  v-bind="scope.itemProps"
                  class="profile-glass-option"
                  :class="{ 'profile-glass-option--selected': scope.selected }"
                  ><q-item-section
                    ><div class="crypto-network-line">
                      <span>{{ scope.opt.name }}</span
                      ><small v-if="scope.opt.isPrimary"
                        >Principal<template v-if="scope.opt.allocationLabel">
                          · {{ scope.opt.allocationLabel }}</template
                        ></small
                      ><small v-else-if="scope.opt.allocationLabel">{{
                        scope.opt.allocationLabel
                      }}</small>
                    </div></q-item-section
                  ><q-item-section v-if="scope.selected" side
                    ><q-icon name="check" size="14px" /></q-item-section></q-item
              ></template> </glass-select
          ></label-form>
        </resource-state>
      </template>
      <template v-else>
        <resource-state :state="markets.state" @retry="loadMarkets"
          ><label-form text-label="Bolsa / Mercado *"
            ><glass-select
              v-model="form.marketId"
              :options="marketOptions"
              option-value="id"
              option-label="label"
              placeholder="Selecione a bolsa"
              aria-label="Bolsa / Mercado *"
              :disable="saving || busy" /></label-form
        ></resource-state>
        <label-form text-label="Nome da Empresa / Ativo *"
          ><q-input
            v-model="form.name"
            outlined
            dark
            dense
            placeholder="Ex: Ambev, Apple, LVMH"
            aria-label="Nome da Empresa / Ativo *"
            :disable="saving || busy"
        /></label-form>
      </template>
      <div class="asset-form-row">
        <label-form text-label="Tag / Ticker *"
          ><q-input
            :model-value="cryptoMode ? selectedNetwork?.ticker || '' : form.ticker"
            @update:model-value="!cryptoMode && (form.ticker = $event)"
            :readonly="cryptoMode"
            outlined
            dark
            dense
            placeholder="Ex: ABEV3, AAPL"
            aria-label="Tag / Ticker *"
            :disable="saving || busy" /></label-form
        ><label-form text-label="Moeda *"
          ><q-input
            :model-value="
              cryptoMode
                ? selectedNetwork?.currencyCode || selectedCrypto?.currencyCode || ''
                : form.currency
            "
            @update:model-value="!cryptoMode && (form.currency = $event)"
            :readonly="cryptoMode"
            outlined
            dark
            dense
            placeholder="Ex: BRL, USD"
            aria-label="Moeda do ativo *"
            :disable="saving || busy"
        /></label-form>
      </div>
      <q-banner v-if="!cryptoMode && currencies.state.error" class="asset-dialog-error"
        >Não foi possível carregar as moedas.<q-btn
          flat
          no-caps
          label="Tentar novamente"
          @click="loadCurrencies"
      /></q-banner>
      <p v-if="cryptoMode" class="asset-note asset-note--crypto">
        <strong
          >Nota: cada criptoativo tem até 3 redes. A principal é a de maior alocação: aparece
          sempre, vem primeiro e já vem marcada. As outras seguem por ordem de alocação e só entram
          com pelo menos 5% do ativo. No Bitcoin, as outras opções são versões em outras redes, com
          a tag própria (WBTC, BTCB). Tag e moeda vêm do criptoativo.</strong
        >
      </p>
      <p v-else class="asset-note">
        <strong>Nota:</strong> A moeda é preenchida automaticamente com base na bolsa, mas pode ser
        ajustada antes de salvar.
      </p>
      <footer>
        <q-btn
          outline
          no-caps
          label="Cancelar"
          :disable="saving || busy"
          @click="$emit('close')"
        /><q-btn
          outline
          no-caps
          label="Salvar Ativo"
          :loading="saving"
          :disable="busy || !canSave"
          @click="save"
        />
      </footer> </q-card
  ></q-dialog>
</template>
<script setup>
import { computed, onScopeDispose, ref, watch } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'
import LabelForm from 'src/components/Form/LabelForm.vue'
import GlassSelect from 'src/components/Entity/GlassSelect.vue'
import ResourceState from 'src/components/Finance/ResourceState.vue'
import { useFinanceResource } from 'src/composables/useFinanceResource'
import { readCurrentPages } from 'src/services/requestContext'
import { getPreferenceCatalog } from 'src/services/customerService'
import { financeGet, financeWrite } from 'src/services/financeService'
import {
  eligibleCryptoNetworks,
  cryptoLinkAsset,
  catalogCryptoAssets,
} from 'src/services/eligibleCryptoModel'
import { readEligibleCryptoCatalog } from 'src/services/eligibleCryptoCatalog'
import { eligibleAssetPayload, existingEligibleAsset } from 'src/services/eligibleAssetModel'
const props = defineProps({
  busy: Boolean,
  asset: { type: Object, default: null },
  submit: { type: Function, required: true },
  read: { type: Function, default: financeGet },
  readCurrencies: { type: Function, default: getPreferenceCatalog },
  readCryptoCatalog: { type: Function, default: readEligibleCryptoCatalog },
})
defineEmits(['close'])
const markets = useFinanceResource(),
  currencies = useFinanceResource(),
  cryptos = useFinanceResource(),
  saving = ref(false),
  error = ref(''),
  form = ref({
    assetType: props.asset?.assetType === 'Crypto' ? 'Crypto' : 'ExchangeTraded',
    marketId: null,
    name: '',
    ticker: '',
    currency: '',
    cryptoId: props.asset?.assetId || props.asset?.id || null,
    networkId: props.asset?.selectedNetwork?.id || props.asset?.network?.id || null,
  })
let active = true,
  created = null,
  createdSignature = ''
const cryptoMode = computed(() => form.value.assetType === 'Crypto')
const selectedCrypto = computed(() =>
  cryptos.state.data?.find((row) => row.id === form.value.cryptoId),
)
const networkOptions = computed(() => eligibleCryptoNetworks(selectedCrypto.value))
const selectedNetwork = computed(() =>
  networkOptions.value.find((row) => row.networkId === form.value.networkId),
)
const canSave = computed(() =>
  cryptoMode.value
    ? Boolean(
        selectedNetwork.value?.asset?.id &&
        (!props.asset ||
          form.value.networkId !== (props.asset.selectedNetwork || props.asset.network)?.id) &&
        (selectedNetwork.value.currencyCode || selectedCrypto.value?.currencyCode),
      )
    : Boolean(
        form.value.marketId &&
        form.value.name.trim() &&
        form.value.ticker.trim() &&
        form.value.currency.trim(),
      ),
)
const loadCryptos = () =>
  cryptos.load(() =>
    props.asset
      ? catalogCryptoAssets([props.asset], [], { includeAlternatives: false })
      : props.readCryptoCatalog(props.read, () => active),
  )
function selectType(type) {
  if (saving.value || props.busy || props.asset) return
  form.value.assetType = type
  error.value = ''
  if (type === 'Crypto' && !cryptos.state.data) loadCryptos()
}
watch(selectedCrypto, () => {
  const previous = props.asset && (props.asset.selectedNetwork || props.asset.network)?.id
  form.value.networkId = networkOptions.value.some((n) => n.networkId === previous)
    ? previous
    : networkOptions.value[0]?.networkId || null
})
const marketOptions = computed(() =>
  (markets.state.data || [])
    .filter((m) => m.isActive !== false)
    .map((m) => ({ ...m, label: m.name })),
)
const loadMarkets = () =>
  markets.load(async () => {
    const d = (await props.read('admin/contracts/catalog/markets')).data
    if (!Array.isArray(d)) throw Error('Catálogo indisponível.')
    return d
  })
const loadCurrencies = () =>
  currencies.load(async () => {
    const c = await props.readCurrencies()
    if (!Array.isArray(c.currencies)) throw Error('Catálogo indisponível.')
    return c.currencies
  })
watch(
  () => form.value.marketId,
  (id) => {
    form.value.currency =
      markets.state.data?.find((m) => m.id === id)?.defaultCurrency?.isoCode || ''
  },
)
async function save() {
  if (saving.value || props.busy || (props.asset && !canSave.value)) return
  error.value = ''
  if (cryptoMode.value) {
    saving.value = true
    try {
      const asset = cryptoLinkAsset(selectedCrypto.value, form.value.networkId)
      const linked = await props.submit(asset)
      if (active && !linked) error.value = 'Não foi possível vincular o ativo. Tente novamente.'
    } catch {
      if (active)
        error.value = 'Não foi possível vincular o ativo à rede escolhida. Tente novamente.'
    } finally {
      if (active) saving.value = false
    }
    return
  }
  let payload
  try {
    payload = eligibleAssetPayload(
      form.value,
      markets.state.data || [],
      currencies.state.data || [],
    )
  } catch (e) {
    error.value = e.message
    return
  }
  saving.value = true
  try {
    const signature = JSON.stringify(payload)
    let asset = createdSignature === signature ? created : null
    if (!asset) {
      const rows = await readCurrentPages(
        (page) =>
          financeGet('admin/contracts/catalog/assets', {
            search: payload.ticker,
            page,
            pageSize: 100,
          }),
        () => active,
      )
      if (!active) return
      asset = existingEligibleAsset(rows || [], payload)
      if (!asset) asset = await financeWrite('post', 'admin/contracts/catalog/assets', payload)
      if (!active) return
      if (!asset?.id) throw Error('O cadastro não retornou o ativo.')
      created = asset
      createdSignature = signature
    }
    const linked = await props.submit(asset)
    if (active && !linked) error.value = 'Não foi possível vincular o ativo. Tente novamente.'
  } catch (e) {
    if (active)
      error.value =
        e.response || e.isAxiosError
          ? 'Não foi possível salvar o ativo. Verifique a sessão e tente novamente.'
          : e.message || 'Não foi possível salvar o ativo. Tente novamente.'
  } finally {
    if (active) saving.value = false
  }
}
onBeforeRouteLeave(() => !saving.value)
onBeforeRouteUpdate(() => !saving.value)
if (props.asset?.assetType === 'Crypto') loadCryptos()
else {
  loadMarkets()
  loadCurrencies()
}
onScopeDispose(() => {
  active = false
  markets.reset()
  currencies.reset()
  cryptos.reset()
})
</script>
<style scoped>
.contract-asset-dialog {
  width: 512px;
  max-width: calc(100vw - 32px);
  padding: 24px 32px;
  color: var(--sa-text, #fff);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 12px;
  backdrop-filter: blur(20px);
  box-shadow: 4px 4px 12px rgba(0, 0, 0, 0.13);
}
.contract-asset-dialog header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}
.contract-asset-dialog h2 {
  font-size: 16px;
  line-height: 24px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  margin: 0;
}
.contract-asset-dialog .LabelForm {
  margin-bottom: 20px;
  min-width: 0;
}
.contract-asset-dialog :deep(.q-field__native),
.contract-asset-dialog :deep(.q-field__input) {
  color: var(--sa-text, #fff);
}
.contract-asset-dialog :deep(.q-field__control) {
  background: rgba(255, 255, 255, 0.04);
  border-radius: 8px;
}
.contract-asset-dialog :deep(.q-field__control::before) {
  border-color: rgba(255, 255, 255, 0.12);
}
.asset-types,
.asset-form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.asset-type {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  color: inherit;
  font: inherit;
  text-align: left;
}
.asset-type:disabled {
  opacity: 0.5;
}
.asset-radio {
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 16px;
  height: 16px;
}
.asset-note,
.asset-dialog-error {
  font-size: 13px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
}
.contract-asset-dialog footer {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding-top: 20px;
  margin-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}
.contract-asset-dialog footer .q-btn {
  font-size: 14px;
}
.asset-close {
  position: relative;
  width: 16px;
  height: 16px;
  display: block;
}
.asset-close img {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (max-width: 500px) {
  .contract-asset-dialog {
    padding: 20px;
  }
  .asset-form-row {
    grid-template-columns: 1fr;
  }
  .asset-types {
    gap: 8px;
  }
  .asset-type {
    font-size: 12px;
    gap: 8px;
    padding: 10px;
  }
}
</style>

<style scoped>
.contract-asset-dialog--crypto {
  padding: 24px;
}
.contract-asset-dialog--crypto header {
  margin-bottom: 16px;
}
.contract-asset-dialog--crypto h2 {
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.7px;
}
.contract-asset-dialog--crypto .LabelForm {
  margin-bottom: 16px;
}
.contract-asset-dialog--crypto :deep(.q-field__control),
.contract-asset-dialog--crypto :deep(.q-field__marginal) {
  height: 36px;
  min-height: 36px;
}
.contract-asset-dialog--crypto :deep(.q-select__dropdown-icon) {
  width: 16px;
  height: 16px;
  font-size: 16px;
}
.contract-asset-dialog--crypto .asset-type {
  gap: 8px;
  padding: 12px;
  font-size: 14px;
  line-height: 14px;
  border-radius: 10px;
}
.contract-asset-dialog--crypto .asset-form-row :deep(input) {
  font-family: ui-monospace, monospace;
}
.asset-note--crypto {
  font-size: 12px;
  line-height: 19.5px;
  padding: 12px;
  border-radius: 10px;
  margin: 0;
}
.contract-asset-dialog--crypto footer {
  margin-top: 16px;
  padding-top: 16px;
}
.contract-asset-dialog--crypto footer .q-btn {
  min-height: 36px;
}
.crypto-network-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}
.crypto-network-line small {
  font-size: 12px;
}
</style>
<style>
.crypto-network-menu {
  padding: 6px;
}
.crypto-network-menu .profile-glass-option {
  padding: 8px 10px;
  border-radius: 8px;
  font-size: 14px;
}
</style>
