import test from 'node:test'
import assert from 'node:assert/strict'
import {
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
  assert.equal(cryptoLinkAsset(list[0], 'bitcoin'), asset)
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
