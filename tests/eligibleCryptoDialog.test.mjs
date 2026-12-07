import test from 'node:test'
import assert from 'node:assert/strict'
import { nextTick } from 'vue'
import { componentModel, tick, deferred } from './helpers/componentModel.mjs'
import { useFinanceResource } from '../src/composables/useFinanceResource.js'
import * as crypto from '../src/services/eligibleCryptoModel.js'
import * as eligible from '../src/services/eligibleAssetModel.js'
import * as context from '../src/services/requestContext.js'
const network = (id, allocationPercent, ticker) => ({
  networkId: id,
  name: id,
  allocationPercent,
  ticker,
  asset: { id: ticker + '-' + id, assetType: 'Crypto', network: { id } },
})
const coins = [
  {
    id: 'btc',
    currencyCode: 'BTC',
    networks: [network('eth', 6, 'WBTC'), network('btc', 90, 'BTC')],
  },
  { id: 'usdt', currencyCode: 'USDT', networks: [network('tron', 53.1, 'USDT')] },
]
async function setup(extra = {}) {
  const props = {
    busy: false,
    read: async () => ({ data: [] }),
    readCurrencies: async () => ({ currencies: [] }),
    readCryptoCatalog: async () => coins,
    submit: async () => true,
    ...extra,
  }
  return componentModel('src/components/Contracts/ContractAssetDialog.vue', {
    props,
    exports:
      'form,selectedCrypto,networkOptions,selectedNetwork,canSave,selectType,save,loadCryptos,cryptos,saving,error',
    modules: {
      'vue-router': { onBeforeRouteLeave() {}, onBeforeRouteUpdate() {} },
      'src/composables/useFinanceResource': { useFinanceResource },
      'src/services/requestContext': context,
      'src/services/customerService': { getPreferenceCatalog: props.readCurrencies },
      'src/services/financeService': {
        financeGet: props.read,
        financeWrite: () => {
          throw Error('unexpected catalog write')
        },
      },
      'src/services/eligibleCryptoModel': crypto,
      'src/services/eligibleCryptoCatalog': { readEligibleCryptoCatalog: props.readCryptoCatalog },
      'src/services/eligibleAssetModel': eligible,
    },
  })
}
test('CT06.1 defaults highest allocation, resets network on coin change, forwards exact asset without catalog writes', async () => {
  const submitted = []
  const t = await setup({
      submit: async (x) => {
        submitted.push(x)
        return true
      },
    }),
    m = t.m
  m.selectType('Crypto')
  await tick()
  m.form.value.cryptoId = 'btc'
  await nextTick()
  assert.equal(m.form.value.networkId, 'btc')
  assert.equal(m.canSave.value, true)
  m.form.value.networkId = 'eth'
  await m.save()
  assert.equal(submitted[0].id, 'WBTC-eth')
  m.form.value.cryptoId = 'usdt'
  await nextTick()
  assert.equal(m.form.value.networkId, 'tron')
  assert.equal(m.selectedNetwork.value.ticker, 'USDT')
  t.dispose()
})
test('loading/error/retry, failed link keeps selection, saving blocks repeated submit', async () => {
  let fail = true
  const wait = deferred()
  let calls = 0
  const t = await setup({
      readCryptoCatalog: async () => {
        if (fail) throw Error()
        return coins
      },
      submit: () => {
        calls++
        return wait.promise
      },
    }),
    m = t.m
  m.selectType('Crypto')
  await tick()
  assert.ok(m.cryptos.state.error)
  assert.equal(m.canSave.value, false)
  fail = false
  await m.loadCryptos()
  m.form.value.cryptoId = 'btc'
  await nextTick()
  const pending = m.save()
  await m.save()
  assert.equal(calls, 1)
  assert.equal(m.saving.value, true)
  wait.resolve(false)
  await pending
  assert.ok(m.error.value)
  assert.equal(m.form.value.cryptoId, 'btc')
  assert.equal(m.form.value.networkId, 'btc')
  t.dispose()
})
test('empty catalog never enables save; stale response after disposal cannot populate it', async () => {
  const t = await setup({ readCryptoCatalog: async () => [] })
  t.m.selectType('Crypto')
  await tick()
  assert.equal(t.m.canSave.value, false)
  assert.equal(t.m.networkOptions.value.length, 0)
  t.dispose()
  const wait = deferred(),
    u = await setup({ readCryptoCatalog: () => wait.promise })
  u.m.selectType('Crypto')
  u.dispose()
  wait.resolve(coins)
  await tick()
  assert.equal(u.m.cryptos.state.data, null)
})

test('editing a contract network resumes selectedNetwork, locks unchanged save and never reloads the shared catalog', async () => {
  const asset = {
    assetId: 'usdt',
    contractAssetId: 'link',
    assetType: 'Crypto',
    name: 'Tether',
    ticker: 'USDT',
    tokenCode: 'USDT',
    network: { id: 'tron', name: 'Tron' },
    selectedNetwork: { id: 'eth', name: 'Ethereum' },
    networks: [
      { network: { id: 'tron', name: 'Tron' }, position: 1, allocation: 0.53 },
      { network: { id: 'eth', name: 'Ethereum' }, position: 2, allocation: 0.37 },
    ],
  }
  const sent = []
  const t = await setup({
    asset,
    readCryptoCatalog: () => {
      throw Error('should not fetch full catalog')
    },
    submit: async (a) => {
      sent.push(a)
      return true
    },
  })
  await tick()
  assert.equal(t.m.form.value.assetType, 'Crypto')
  assert.equal(t.m.form.value.networkId, 'eth')
  assert.equal(t.m.canSave.value, false)
  t.m.selectType('ExchangeTraded')
  assert.equal(t.m.form.value.assetType, 'Crypto')
  t.m.form.value.networkId = 'tron'
  await nextTick()
  assert.equal(t.m.canSave.value, true)
  await t.m.save()
  assert.equal(sent[0].id, 'usdt')
  assert.equal(sent[0].selectedNetwork.id, 'tron')
  t.dispose()
})

test('choosing a Bitcoin alternative changes readonly tag/currency and submits the version ID', async () => {
  const root = {
    id: 'btc',
    assetType: 'Crypto',
    name: 'Bitcoin',
    ticker: 'BTC',
    tokenCode: 'BTC',
    network: { id: 'btc-net', name: 'Bitcoin' },
    networks: [{ network: { id: 'btc-net', name: 'Bitcoin' }, position: 1, allocation: null }],
    alternatives: [
      {
        assetId: 'wbtc',
        ticker: 'WBTC',
        name: 'Wrapped Bitcoin',
        network: { id: 'eth', name: 'Ethereum' },
      },
    ],
  }
  const version = {
    id: 'wbtc',
    assetType: 'Crypto',
    name: 'Wrapped Bitcoin',
    ticker: 'WBTC',
    tokenCode: 'WBTC',
    network: { id: 'eth', name: 'Ethereum' },
    networks: [{ network: { id: 'eth', name: 'Ethereum' }, position: 1, allocation: null }],
    alternativeOf: { assetId: 'btc' },
  }
  const sent = []
  const t = await setup({
    readCryptoCatalog: async () => crypto.catalogCryptoAssets([root, version]),
    submit: async (a) => {
      sent.push(a)
      return true
    },
  })
  t.m.selectType('Crypto')
  await tick()
  t.m.form.value.cryptoId = 'btc'
  await nextTick()
  assert.equal(t.m.form.value.networkId, 'btc-net')
  t.m.form.value.networkId = 'eth'
  await nextTick()
  assert.equal(t.m.selectedNetwork.value.ticker, 'WBTC')
  assert.equal(t.m.selectedNetwork.value.currencyCode, 'WBTC')
  await t.m.save()
  assert.equal(sent[0].id, 'wbtc')
  assert.equal(sent[0].selectedNetwork.id, 'eth')
  t.dispose()
})
