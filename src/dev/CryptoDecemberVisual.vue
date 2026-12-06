<template>
  <q-layout view="hHh lpR fFf" class="qa-crypto"
    ><q-page-container
      ><q-page padding
        ><p>QA LOCAL · dados fictícios · nenhuma escrita HTTP</p>
        <q-btn label="Adicionar Ativo" @click="open = true" /><q-select
          v-model="scenario"
          :options="['redes', 'vazio', 'erro', 'falha no vínculo', 'lento']"
          label="Cenário QA" />
        <p role="status">{{ result }}</p>
        <contract-assets
          :state="{ data: { items: rows }, loading: false, error: null }"
          editing
          :composition="{ stocks: 0, crypto: 100, cash: 0 }"
          @remove="rows = []" /><contract-asset-dialog
          v-if="open"
          :read="read"
          :read-currencies="currencies"
          :read-crypto-catalog="catalog"
          :submit="submit"
          @close="open = false" /></q-page></q-page-container
  ></q-layout>
</template>
<script setup>
import { ref } from 'vue'
import ContractAssetDialog from 'src/components/Contracts/ContractAssetDialog.vue'
import ContractAssets from 'src/components/Contracts/ContractAssets.vue'
const open = ref(false),
  scenario = ref('redes'),
  rows = ref([]),
  result = ref('')
const network = (id, name, ticker, allocationPercent) => ({
  networkId: id,
  name,
  ticker,
  allocationPercent,
  asset: {
    id: ticker + '-' + id,
    assetType: 'Crypto',
    name: ticker,
    ticker,
    currencyCode: ticker,
    network: { id, name },
  },
})
const coins = [
  {
    id: 'usdt',
    name: 'Tether',
    label: 'Tether · USDT',
    currencyCode: 'USDT',
    networks: [
      network('bsc', 'BNB Smart Chain', 'USDT', 5.3),
      network('eth', 'Ethereum Mainnet', 'USDT', 37.4),
      network('tron', 'Tron Mainnet', 'USDT', 53.1),
      network('other', 'Outra rede', 'USDT', 4.2),
    ],
  },
  {
    id: 'btc',
    name: 'Bitcoin',
    label: 'Bitcoin · BTC',
    currencyCode: 'BTC',
    networks: [
      network('bitcoin', 'Bitcoin Mainnet', 'BTC', 88),
      network('eth', 'Ethereum Mainnet', 'WBTC', 6),
      network('bsc', 'BNB Smart Chain', 'BTCB', 6),
    ],
  },
]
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
