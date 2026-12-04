<template>
  <q-layout class="qa-december" view="hHh lpR fFf"
    ><q-page-container
      ><q-page>
        <nav>
          <b>QA LOCAL · dados fictícios · nenhuma chamada ao backend</b
          ><select v-model="scenario" aria-label="Cenário QA">
            <option value="contract">Contrato vazio</option>
            <option value="filled">Contrato preenchido</option>
            <option value="deposit">Depósito</option>
            <option value="bank">Conta bancária</option>
            <option value="sets">Conjuntos</option>
          </select>
        </nav>
        <contract-workspace
          v-if="['contract', 'filled'].includes(scenario)"
          :key="scenario"
          :contract-id="scenario === 'filled' ? 'qa-contract' : null"
        />
        <transaction-create v-if="scenario === 'deposit'" :submit-operation="submit" />
        <q-btn
          v-if="scenario === 'bank'"
          label="Abrir modal bancário fictício"
          @click="bankPanel.addAccount()"
        /><client-bank-accounts-panel
          ref="bankPanel"
          v-if="scenario === 'bank'"
          customer-id="qa-customer"
          embedded
          customer-kind="Person"
          customer-name="Pessoa Fictícia QA"
        />
        <contract-market-sets
          v-if="scenario === 'sets'"
          :state="{ data: savedSets, loading: false, error: null }"
          :create-set="createSet"
          @use="used = $event.name"
        />
        <p v-if="used">Aplicado no cenário: {{ used }}</p>
      </q-page></q-page-container
    ></q-layout
  >
</template>
<script setup>
import { ref, onScopeDispose } from 'vue'
import { api } from 'src/boot/axios'
import ContractWorkspace from 'src/components/Contracts/ContractWorkspace.vue'
import TransactionCreate from 'src/components/Finance/TransactionCreate.vue'
import ClientBankAccountsPanel from 'src/components/Clients/ClientBankAccountsPanel.vue'
import ContractMarketSets from 'src/components/Contracts/ContractMarketSets.vue'
const bankPanel = ref(null)
const scenario = ref('contract'),
  savedSets = ref([]),
  used = ref('')
async function createSet(value) {
  const old = savedSets.value.find((row) => row.signature === value.signature)
  if (old) {
    old.lastUsedAtUtc = new Date().toISOString()
    return old
  }
  const row = {
    ...value,
    id: crypto.randomUUID(),
    marketCodes: value.codes,
    createdAtUtc: new Date().toISOString(),
    lastUsedAtUtc: new Date().toISOString(),
  }
  savedSets.value.push(row)
  return row
}
const submit = async () => {
  throw Error('Falha controlada de envio: arquivo mantido.')
}
const before = api.defaults.adapter
const currencies = [
  { id: 'brl', code: 'BRL', isoCode: 'BRL', name: 'Real' },
  { id: 'usd', code: 'USD', isoCode: 'USD', name: 'Dólar' },
]
const files = []
api.defaults.adapter = async (config) => {
  const path = String(config.url).replace('/api/v1/', ''),
    method = config.method
  let data
  if (method === 'get') {
    if (path === 'preferences/catalog')
      data = { currencies, themes: [], languages: [], timeZones: [] }
    else if (path.includes('customers/cards'))
      data = [
        {
          customerId: 'qa-customer',
          displayName: 'Pessoa Fictícia QA',
          maskedDocument: '******1234',
          primaryContact: 'q•••@example.test',
          customerKind: 'Person',
        },
      ]
    else if (path.includes('customers/lookup'))
      data = {
        customers: [
          {
            customerId: 'qa-customer',
            displayName: 'Pessoa Fictícia QA',
            maskedDocument: '******1234',
            maskedContact: 'q•••@example.test',
            kind: 'Person',
          },
        ],
      }
    else if (path === 'admin/banks') data = [{ id: 'bank', code: '001', name: 'Banco Fictício QA' }]
    else if (path.endsWith('/bank-accounts'))
      data = [
        {
          id: 'brl-account',
          bankId: 'bank',
          bankName: 'Banco Fictício QA',
          branch: '0001',
          accountNumberMasked: '******1234',
          currencyIsoCode: 'BRL',
          status: 'Active',
          isPrimary: true,
        },
        {
          id: 'usd-account',
          bankId: 'bank',
          bankName: 'Banco Internacional QA',
          accountNumberMasked: '******9999',
          currencyIsoCode: 'USD',
          status: 'Active',
        },
      ]
    else if (path.endsWith('/wallets'))
      data = [{ type: 'Free', currencyIsoCode: 'BRL', currencyId: 'brl', available: 1000 }]
    else if (path.endsWith('/capital-origins'))
      data = [
        {
          id: 'value',
          code: 'CONTRACT_VALUE',
          name: 'Atribuir valor do contrato ao cliente/clientes',
        },
      ]
    else if (path.endsWith('/statuses')) data = [{ id: 'status', code: 'OPEN', name: 'Aberto' }]
    else if (path.endsWith('/engines') && path.includes('catalog'))
      data = [{ id: 'engine', name: 'Motor Fictício QA' }]
    else if (path.endsWith('/asset-sets')) data = []
    else if (path === 'admin/contracts/qa-contract')
      data = {
        id: 'qa-contract',
        registrationStatus: 'Draft',
        name: 'Contrato Fictício QA',
        term: { value: 1, unit: 'Year' },
        startDate: '2026-12-04',
        currency: { id: 'brl', isoCode: 'BRL' },
        initialContractualCapital: 100,
        initialCapitalOrigin: { id: 'value', code: 'CONTRACT_VALUE' },
        primaryEngine: { id: 'engine' },
        businessStatus: { id: 'status', name: 'Aberto' },
        financialNotes: 'Teste fictício sem validade',
        participants: [
          { clientId: 'qa-customer', displayName: 'Pessoa Fictícia QA', allocatedAmount: 100 },
        ],
        strategicComposition: {},
      }
    else if (path.endsWith('/assets')) data = { items: [] }
    else if (path.endsWith('/files')) data = files
    else if (/history|audit|transactions|debts|documents|engines/.test(path)) data = []
    else throw Error('Leitura não prevista no cenário local: ' + path)
  } else if (path.endsWith('/files') && method === 'post') {
    const row = {
      fileId: crypto.randomUUID(),
      fileName: config.data.get('file').name,
      type: config.data.get('type'),
      uploadedAtUtc: new Date().toISOString(),
    }
    files.push(row)
    data = row
  } else if (path.includes('/contracts/') || path.endsWith('/bank-accounts'))
    data = { id: 'qa-contract' }
  else throw Error('Escrita bloqueada no cenário local')
  return {
    status: 200,
    statusText: 'OK',
    headers: {},
    config,
    data: {
      success: true,
      data,
      pagination: { page: 1, totalPages: 1, totalItems: Array.isArray(data) ? data.length : 1 },
    },
  }
}
onScopeDispose(() => (api.defaults.adapter = before))
</script>
<style scoped>
.qa-december {
  background: linear-gradient(120deg, #201522, #082d42);
  color: #fff;
}
nav {
  padding: 16px;
  display: flex;
  gap: 16px;
  background: #111;
  color: #fff;
}
nav select {
  color: #fff;
  background: #223;
}
.qa-december :deep(.q-page) {
  padding: 16px;
}
.qa-december :deep(.transaction-create) {
  margin: 32px auto;
}
.qa-december :deep(.market-sets) {
  max-width: 850px;
  margin: 40px auto;
}
</style>
