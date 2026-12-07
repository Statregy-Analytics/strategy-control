<template>
  <q-layout view="hHh lpR fFf" class="qa-crypto"
    ><q-page-container
      ><q-page padding
        ><p>QA LOCAL · dados fictícios · nenhuma escrita HTTP</p>
        <q-btn label="Adicionar Ativo" @click="openNew" /><q-select
          v-model="scenario"
          :options="['redes', 'vazio', 'erro', 'falha no vínculo', 'lento']"
          label="Cenário QA" />
        <p role="status">{{ result }}</p>
        <contract-assets
          :state="{ data: { items: rows }, loading: false, error: null }"
          editing
          :composition="{ stocks: 0, crypto: 100, cash: 0 }"
          @remove="rows = []"
          @edit="openEdit" /><contract-asset-dialog
          v-if="open"
          :read="read"
          :read-currencies="currencies"
          :read-crypto-catalog="catalog"
          :submit="submit"
          :asset="editingAsset"
          @close="open = false" /></q-page></q-page-container
  ></q-layout>
</template>
<script setup>
import { ref } from 'vue'
import ContractAssetDialog from 'src/components/Contracts/ContractAssetDialog.vue'
import { catalogCryptoAssets } from 'src/services/eligibleCryptoModel'
import ContractAssets from 'src/components/Contracts/ContractAssets.vue'
const editingAsset = ref(null)
const open = ref(false),
  scenario = ref('redes'),
  rows = ref([]),
  result = ref('')
function openNew() {
  editingAsset.value = null
  open.value = true
}
function openEdit(asset) {
  editingAsset.value = asset
  open.value = true
}
const network = (id, name, position, allocation) => ({
  network: { id, name },
  position,
  allocation,
})
const coins = catalogCryptoAssets([
  {
    id: 'usdt',
    assetType: 'Crypto',
    name: 'Tether USDt',
    ticker: 'USDT',
    tokenCode: 'USDT',
    network: { id: 'tron', name: 'Tron Mainnet' },
    networks: [
      network('tron', 'Tron Mainnet', 1, 0.53055051),
      network('eth', 'Ethereum', 2, 0.37366936),
      network('bsc', 'BNB Smart Chain', 3, 0.05340858),
    ],
  },
  {
    id: 'btc',
    assetType: 'Crypto',
    name: 'Bitcoin',
    ticker: 'BTC',
    tokenCode: 'BTC',
    network: { id: 'bitcoin', name: 'Bitcoin' },
    networks: [network('bitcoin', 'Bitcoin', 1, null)],
  },
])
const read = async () => ({
  data: [{ id: 'b3', name: 'B3', isActive: true, defaultCurrency: { isoCode: 'BRL' } }],
})
const currencies = async () => ({ currencies: [{ id: 'brl', value: 'BRL' }] })
async function catalog() {
  if (scenario.value === 'erro') throw Error('Falha controlada')
  if (scenario.value === 'lento') await new Promise((r) => setTimeout(r, 1500))
  return scenario.value === 'vazio' ? [] : coins
}
async function submit(asset) {
  if (scenario.value === 'falha no vínculo') return false
  rows.value = [{ ...asset, contractAssetId: asset.id }]
  result.value = 'Vinculado localmente: ' + asset.id
  open.value = false
  return true
}
</script>
<style scoped>
.qa-crypto {
  color: #fff;
  background: linear-gradient(110deg, #181321, #0b2034, #084967);
  min-height: 100vh;
}
.q-page {
  max-width: 1000px;
  margin: auto;
}
</style>
