// UI model: each network option must point to its own catalog asset record.
// The legacy HTTP catalog provides a single network per asset; do not infer grouping/ranks.
export function legacyCryptoCatalog(assets, networks) {
  const active = new Map(networks.filter((n) => n.isActive !== false).map((n) => [n.id, n]))
  return assets
    .filter((a) => a.assetType === 'Crypto')
    .map((asset) => ({
      id: asset.id,
      name: asset.name,
      ticker: asset.ticker || asset.tokenCode,
      label: [asset.name, asset.ticker || asset.tokenCode].filter(Boolean).join(' · '),
      currencyCode: asset.currency?.isoCode || asset.tokenCode || '',
      networks:
        asset.network?.id && active.has(asset.network.id)
          ? [
              {
                networkId: asset.network.id,
                name: active.get(asset.network.id).name,
                ticker: asset.ticker || asset.tokenCode,
                asset,
              },
            ]
          : [],
    }))
}
export function eligibleCryptoNetworks(coin) {
  const rows = (coin?.networks || []).filter((n) => n.networkId && n.isActive !== false)
  const validAllocation = (n) =>
    typeof n.allocationPercent === 'number' &&
    Number.isFinite(n.allocationPercent) &&
    n.allocationPercent >= 0 &&
    n.allocationPercent <= 100
  if (rows.length === 1 && !validAllocation(rows[0])) return [{ ...rows[0], label: rows[0].name }]
  const ranked = rows
    .filter(validAllocation)
    .sort((a, b) => b.allocationPercent - a.allocationPercent)
  return ranked
    .filter((n, i) => i === 0 || n.allocationPercent >= 5)
    .slice(0, 3)
    .map((n, i) => ({
      ...n,
      isPrimary: i === 0,
      label: n.name + (i === 0 ? ' · Principal' : ''),
      allocationLabel:
        new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(n.allocationPercent) +
        '%',
    }))
}
export function cryptoLinkAsset(coin, networkId) {
  const choice = eligibleCryptoNetworks(coin).find((n) => n.networkId === networkId)
  if (
    !choice?.asset?.id ||
    choice.asset.assetType !== 'Crypto' ||
    choice.asset.network?.id !== networkId
  )
    throw Error('O catálogo ainda não disponibiliza este ativo na rede escolhida.')
  return choice.asset
}
export const contractAssetVenue = (asset) =>
  asset.assetType === 'Crypto'
    ? asset.network?.name || asset.network?.code || '—'
    : asset.market?.code || asset.market?.name || '—'
