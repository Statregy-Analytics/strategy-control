import test from 'node:test'
import assert from 'node:assert/strict'
import {
  catalogCryptoAssets,
  stageContractAsset,
  contractAssetSelection,
  legacyCryptoCatalog,
  eligibleCryptoNetworks,
  cryptoLinkAsset,
  contractAssetVenue,
} from '../src/services/eligibleCryptoModel.js'
const n = (networkId, allocationPercent, ticker = 'BTC') => ({
  networkId,
  name: networkId,
  allocationPercent,
  ticker,
  asset: { id: ticker + networkId, assetType: 'Crypto', network: { id: networkId }, ticker },
})
test('CT06.1 ranks by allocation, keeps main even below 5 and caps at 3', () => {
  const coin = { networks: [n('b', 5.3), n('d', 4.2), n('c', 37.4), n('a', 53.1), n('e', 5)] }
  const list = eligibleCryptoNetworks(coin)
  assert.deepEqual(
    list.map((x) => x.networkId),
    ['a', 'c', 'b'],
  )
  assert.equal(list[0].isPrimary, true)
  assert.equal(list[0].allocationLabel, '53,1%')
  assert.deepEqual(
    eligibleCryptoNetworks({ networks: [n('main', 4), n('low', 1)] }).map((x) => x.networkId),
    ['main'],
  )
  assert.deepEqual(eligibleCryptoNetworks({ networks: [n('bad', NaN), n('tooMuch', 101)] }), [])
})
test('CT06.1 wrapped Bitcoin links the exact network-specific catalog ID and tag', () => {
  const coin = { networks: [n('bitcoin', 90), n('ethereum', 6, 'WBTC'), n('bsc', 5, 'BTCB')] }
  assert.equal(cryptoLinkAsset(coin, 'ethereum').id, 'WBTCethereum')
  assert.equal(cryptoLinkAsset(coin, 'bsc').ticker, 'BTCB')
  assert.throws(() => cryptoLinkAsset(coin, 'unknown'))
  coin.networks[1].asset.network.id = 'wrong'
  assert.throws(() => cryptoLinkAsset(coin, 'ethereum'))
})
test('legacy catalog preserves single networks without manufacturing allocations, principal or wrapped relationships', () => {
  const asset = {
    id: 'btc',
    assetType: 'Crypto',
    name: 'Bitcoin',
    ticker: 'BTC',
    tokenCode: 'BTC',
    network: { id: 'bitcoin' },
  }
  const list = legacyCryptoCatalog(
    [asset, { ...asset, id: 'stock', assetType: 'ExchangeTraded' }],
    [{ id: 'bitcoin', name: 'Bitcoin Mainnet', isActive: true }],
  )
  assert.equal(list.length, 1)
  assert.equal(list[0].networks.length, 1)
  const options = eligibleCryptoNetworks(list[0])
  assert.equal(options[0].allocationLabel, undefined)
  assert.equal(options[0].isPrimary, undefined)
  assert.equal(cryptoLinkAsset(list[0], 'bitcoin').id, asset.id)
  assert.equal(
    legacyCryptoCatalog([asset], [{ id: 'bitcoin', isActive: false }])[0].networks.length,
    0,
  )
})
test('crypto lists network instead of exchange; exchange presentation unchanged', () => {
  assert.equal(
    contractAssetVenue({
      assetType: 'Crypto',
      network: { name: 'Tron Mainnet' },
      market: { code: 'WRONG' },
    }),
    'Tron Mainnet',
  )
  assert.equal(contractAssetVenue({ assetType: 'ExchangeTraded', market: { code: 'B3' } }), 'B3')
})

test('modern catalog converts allocation fractions, preserves API rank and links one asset ID with an explicit network', () => {
  const asset = {
    id: 'usdt',
    assetType: 'Crypto',
    name: 'Tether',
    ticker: 'USDT',
    tokenCode: 'USDT',
    network: { id: 'tron' },
    networks: [
      { network: { id: 'eth', name: 'Ethereum' }, position: 2, allocation: 0.37366936 },
      { network: { id: 'tron', name: 'Tron Mainnet' }, position: 1, allocation: 0.53055051 },
      { network: { id: 'bsc', name: 'BNB' }, position: 3, allocation: 0.05340858 },
    ],
  }
  const [coin] = catalogCryptoAssets([asset])
  const rows = eligibleCryptoNetworks(coin)
  assert.deepEqual(
    rows.map((n) => n.networkId),
    ['tron', 'eth', 'bsc'],
  )
  assert.equal(rows[0].allocationLabel, '53,1%')
  assert.equal(rows[0].isPrimary, true)
  const selected = cryptoLinkAsset(coin, 'eth')
  assert.equal(selected.id, 'usdt')
  assert.equal(selected.selectedNetwork.id, 'eth')
  assert.equal(selected.network.id, 'eth')
  assert.deepEqual(contractAssetSelection([selected]), {
    presetSetId: null,
    marketSetId: null,
    assetIds: ['usdt'],
    assets: null,
    assetNetworks: [{ assetId: 'usdt', networkId: 'eth' }],
  })
})
test('null allocation never becomes zero or a fabricated percentage; current selectedNetwork overrides legacy main on reads and draft saves', () => {
  const asset = {
    assetId: 'btc',
    assetType: 'Crypto',
    ticker: 'BTC',
    tokenCode: 'BTC',
    network: { id: 'main', name: 'Main' },
    selectedNetwork: { id: 'chosen', name: 'Chosen' },
    networks: [
      { network: { id: 'main', name: 'Main' }, position: 1, allocation: null },
      { network: { id: 'chosen', name: 'Chosen' }, position: 2, allocation: 0.1 },
    ],
  }
  const [coin] = catalogCryptoAssets([asset])
  const rows = eligibleCryptoNetworks(coin)
  assert.equal(rows[0].isPrimary, true)
  assert.equal(rows[0].allocationLabel, undefined)
  assert.equal(contractAssetVenue(asset), 'Chosen')
  assert.equal(contractAssetSelection([asset], 'set').assetNetworks[0].networkId, 'chosen')
  assert.equal(
    contractAssetSelection([{ id: 'stock', assetType: 'ExchangeTraded' }]).assetNetworks,
    undefined,
  )
  assert.throws(() => cryptoLinkAsset(coin, 'absent'))
})

test('choosing the same draft coin in another network updates its single existing row', () => {
  const old = {
    assetId: 'usdt',
    contractAssetId: 'link',
    assetType: 'Crypto',
    selectedNetwork: { id: 'tron' },
  }
  const rows = stageContractAsset([old], {
    id: 'usdt',
    assetType: 'Crypto',
    selectedNetwork: { id: 'eth' },
  })
  assert.equal(rows.length, 1)
  assert.equal(rows[0].contractAssetId, 'link')
  assert.equal(rows[0].selectedNetwork.id, 'eth')
  assert.deepEqual(contractAssetSelection(rows).assetNetworks, [
    { assetId: 'usdt', networkId: 'eth' },
  ])
})

test('highest known allocation is primary even when API position contradicts the Figma rule', () => {
  const asset = {
    id: 'kii',
    assetType: 'Crypto',
    ticker: 'KII',
    networks: [
      { network: { id: 'kiichain', name: 'KiiChain' }, position: 1, allocation: 0.09551625 },
      { network: { id: 'bsc', name: 'BNB Smart Chain' }, position: 2, allocation: 0.89166143 },
    ],
  }
  const [coin] = catalogCryptoAssets([asset])
  const choices = eligibleCryptoNetworks(coin)
  assert.equal(choices[0].networkId, 'bsc')
  assert.equal(choices[0].isPrimary, true)
  assert.equal(choices[0].allocationLabel, '89,2%')
  assert.equal(
    contractAssetSelection([cryptoLinkAsset(coin, choices[0].networkId)]).assetNetworks[0]
      .networkId,
    'bsc',
  )
})

const bitcoinFamily = () => {
  const ref = (assetId, ticker, name, network) => ({ assetId, ticker, name, network })
  const btc = {
    id: 'btc',
    assetType: 'Crypto',
    name: 'Bitcoin',
    ticker: 'BTC',
    tokenCode: 'BTC',
    network: { id: 'bitcoin', name: 'Bitcoin' },
    networks: [{ network: { id: 'bitcoin', name: 'Bitcoin' }, position: 1, allocation: null }],
  }
  const wrapped = {
    id: 'wbtc',
    assetType: 'Crypto',
    name: 'Wrapped Bitcoin',
    ticker: 'WBTC',
    tokenCode: 'WBTC',
    network: { id: 'eth', name: 'Ethereum' },
    networks: [{ network: { id: 'eth', name: 'Ethereum' }, position: 1, allocation: null }],
    alternativeOf: ref('btc', 'BTC', 'Bitcoin', btc.network),
  }
  const pegged = {
    id: 'btcb',
    assetType: 'Crypto',
    name: 'Bitcoin BEP2',
    ticker: 'BTCB',
    tokenCode: 'BTCB',
    network: { id: 'bsc', name: 'BNB Smart Chain' },
    networks: [{ network: { id: 'bsc', name: 'BNB Smart Chain' }, position: 1, allocation: null }],
    alternativeOf: ref('btc', 'BTC', 'Bitcoin', btc.network),
  }
  btc.alternatives = [
    ref('btcb', 'BTCB', pegged.name, pegged.network),
    ref('wbtc', 'WBTC', wrapped.name, wrapped.network),
  ]
  return [btc, wrapped, pegged]
}
test('explicit Bitcoin alternatives appear under BTC, retain version IDs and tags, without fabricated allocations', () => {
  const rows = catalogCryptoAssets(bitcoinFamily())
  assert.equal(rows.length, 1)
  const coin = rows[0],
    choices = eligibleCryptoNetworks(coin)
  assert.deepEqual(
    choices.map((n) => n.ticker),
    ['BTC', 'BTCB', 'WBTC'],
  )
  assert.equal(choices[0].isPrimary, true)
  assert.ok(choices.every((n) => n.allocationLabel === undefined))
  const wrapped = cryptoLinkAsset(coin, 'eth')
  assert.equal(wrapped.id, 'wbtc')
  assert.equal(wrapped.ticker, 'WBTC')
  assert.equal(wrapped.selectedNetwork.id, 'eth')
  assert.deepEqual(contractAssetSelection([wrapped]).assetIds, ['wbtc'])
  assert.deepEqual(contractAssetSelection([wrapped]).assetNetworks, [
    { assetId: 'wbtc', networkId: 'eth' },
  ])
  assert.equal(cryptoLinkAsset(coin, 'bsc').id, 'btcb')
  assert.equal(cryptoLinkAsset(coin, 'bitcoin').id, 'btc')
})
test('network-only editing never turns a native BTC link into a different asset through PATCH', () => {
  const rows = bitcoinFamily()
  const coin = catalogCryptoAssets([rows[0]], [], { includeAlternatives: false })[0]
  assert.deepEqual(
    eligibleCryptoNetworks(coin).map((n) => n.ticker),
    ['BTC'],
  )
  assert.throws(() => cryptoLinkAsset(coin, 'eth'))
  const standalone = catalogCryptoAssets([rows[1]])[0]
  assert.equal(standalone.id, 'wbtc')
  assert.equal(cryptoLinkAsset(standalone, 'eth').id, 'wbtc')
})
test('unlinked or missing versions are not inferred from ticker text', () => {
  const family = bitcoinFamily()
  family[0].alternatives = []
  assert.equal(catalogCryptoAssets(family).length, 3)
  const missing = catalogCryptoAssets([bitcoinFamily()[0]])[0]
  assert.equal(missing.networks.length, 1)
  const mismatch = bitcoinFamily()
  mismatch[1].alternativeOf.assetId = 'other'
  const coin = catalogCryptoAssets(mismatch).find((c) => c.id === 'btc')
  assert.equal(
    coin.networks.some((n) => n.ticker === 'WBTC'),
    false,
  )
})
