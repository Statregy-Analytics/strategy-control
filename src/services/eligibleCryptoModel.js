// Translate HTTP catalog records into the existing CT06.1 controls.
// Native networks share an asset ID; explicit alternatives keep their own asset IDs.
export function catalogCryptoAssets(assets, networks = [], { includeAlternatives = true } = {}) {
  const known = new Map(networks.map((n) => [n.id, n]))
  const records = new Map(
    assets.filter((a) => a.assetType === 'Crypto').map((a) => [a.assetId || a.id, a]),
  )
  const currencyCode = (a) => a.currency?.isoCode || a.currencyCode || a.tokenCode || ''
  const nativeNetworks = (asset) => {
    const modern = Array.isArray(asset.networks) && asset.networks.length > 0
    const rows = modern ? asset.networks : asset.network?.id ? [{ network: asset.network }] : []
    return rows
      .filter((r) => r.network?.id && known.get(r.network.id)?.isActive !== false)
      .map((r) => ({
        networkId: r.network.id,
        network: r.network,
        name: known.get(r.network.id)?.name || r.network.name || r.network.code,
        position: modern ? Number(r.position) : undefined,
        allocationPercent: r.allocation == null ? null : Number(r.allocation) * 100,
        ticker: asset.ticker || asset.tokenCode,
        currencyCode: currencyCode(asset),
        asset: { ...asset, id: asset.assetId || asset.id },
      }))
  }
  return [...records.values()]
    .filter((asset) => {
      if (!includeAlternatives) return true
      const parent = records.get(asset.alternativeOf?.assetId)
      return !parent?.alternatives?.some((a) => a.assetId === (asset.assetId || asset.id))
    })
    .map((asset) => {
      const id = asset.assetId || asset.id
      let choices = nativeNetworks(asset)
      if (includeAlternatives && asset.alternatives?.length) {
        const versions = asset.alternatives.flatMap((alternative) => {
          const version = records.get(alternative.assetId)
          if (!version || (version.alternativeOf?.assetId && version.alternativeOf.assetId !== id))
            return []
          const row = nativeNetworks(version).find((n) => n.networkId === alternative.network?.id)
          return row ? [{ ...row, isAlternative: true }] : []
        })
        if (versions.length) {
          const seen = new Set()
          choices = [...eligibleCryptoNetworks({ networks: choices }), ...versions]
            .filter((n) => {
              if (seen.has(n.networkId)) return false
              seen.add(n.networkId)
              return true
            })
            .slice(0, 3)
            .map((n, i) => ({ ...n, position: i + 1 }))
        }
      }
      return {
        id,
        name: asset.name,
        ticker: asset.ticker || asset.tokenCode,
        label: [asset.name, asset.ticker || asset.tokenCode].filter(Boolean).join(' · '),
        currencyCode: currencyCode(asset),
        networks: choices,
      }
    })
}
// Compatibility for the previous single-network response, used in old fixtures too.
export const legacyCryptoCatalog = catalogCryptoAssets
export function eligibleCryptoNetworks(coin) {
  const rows = (coin?.networks || []).filter((n) => n.networkId && n.isActive !== false)
  const validAllocation = (n) =>
    typeof n.allocationPercent === 'number' &&
    Number.isFinite(n.allocationPercent) &&
    n.allocationPercent >= 0 &&
    n.allocationPercent <= 100
  const ordered =
    rows.length > 0 && rows.every((n) => Number.isInteger(n.position) && n.position > 0)
  if (!ordered && rows.length === 1 && !validAllocation(rows[0]))
    return [{ ...rows[0], label: rows[0].name }]
  const ranked = rows.every(validAllocation)
    ? [...rows].sort(
        (a, b) =>
          b.allocationPercent - a.allocationPercent || (a.position || 0) - (b.position || 0),
      )
    : ordered
      ? [...rows].sort((a, b) => a.position - b.position)
      : rows.filter(validAllocation).sort((a, b) => b.allocationPercent - a.allocationPercent)
  return ranked
    .filter(
      (n, i) =>
        i === 0 ||
        (ordered && n.allocationPercent == null) ||
        (validAllocation(n) && n.allocationPercent >= 5),
    )
    .slice(0, 3)
    .map((n, i) => ({
      ...n,
      isPrimary: i === 0,
      label: n.name + (i === 0 ? ' · Principal' : ''),
      allocationLabel: validAllocation(n)
        ? new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 }).format(n.allocationPercent) +
          '%'
        : undefined,
    }))
}
export function cryptoLinkAsset(coin, networkId) {
  const choice = eligibleCryptoNetworks(coin).find((n) => n.networkId === networkId)
  if (
    !choice?.asset?.id ||
    choice.asset.assetType !== 'Crypto' ||
    (choice.network?.id || choice.asset.network?.id) !== networkId
  )
    throw Error('O catálogo ainda não disponibiliza este ativo na rede escolhida.')
  const network = choice.network || choice.asset.network
  return {
    ...choice.asset,
    selectedNetwork: network,
    network,
    ticker: choice.ticker || choice.asset.ticker,
  }
}
export const contractAssetVenue = (asset) =>
  asset.assetType === 'Crypto'
    ? asset.selectedNetwork?.name ||
      asset.selectedNetwork?.code ||
      asset.network?.name ||
      asset.network?.code ||
      '—'
    : asset.market?.code || asset.market?.name || '—'
export function contractAssetSelection(assets, marketSetId = null) {
  const assetIds = [...new Set(assets.map((a) => a.assetId || a.id).filter(Boolean))]
  const assetNetworks = assets
    .filter((a) => a.assetType === 'Crypto')
    .map((a) => ({ assetId: a.assetId || a.id, networkId: (a.selectedNetwork || a.network)?.id }))
    .filter((a) => a.assetId && a.networkId)
  return {
    presetSetId: null,
    marketSetId,
    assetIds,
    assets: null,
    ...(assetNetworks.length ? { assetNetworks } : {}),
  }
}

export function stageContractAsset(rows, asset) {
  const id = asset.assetId || asset.id
  const index = rows.findIndex((row) => (row.assetId || row.id) === id)
  if (index === -1) return [...rows, asset]
  if (asset.assetType !== 'Crypto') return rows
  return rows.map((row, i) => (i === index ? { ...row, ...asset } : row))
}
