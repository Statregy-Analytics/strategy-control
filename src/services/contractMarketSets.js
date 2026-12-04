export const contractMarkets = [
  ['DE', 'Alemanha', ['Frankfurt']],
  ['AU', 'Austrália', ['ASX (Sydney)']],
  ['CA', 'Canadá', ['Toronto (TSX)', 'CSE']],
  ['CN', 'China', ['Xangai', 'Shenzhen']],
  ['ES', 'Espanha', ['Madri (BME)']],
  ['US', 'EUA', ['NASDAQ', 'NYSE', 'NYSE American', 'CBOE']],
  ['EURONEXT', 'Euronext', ['Paris', 'Amsterdã', 'Bruxelas', 'Lisboa', 'Dublin', 'Milão', 'Oslo']],
  ['IN', 'Índia', ['BSE', 'NSE']],
  ['JP', 'Japão', ['Tóquio']],
  [
    'EMERGING',
    'Mercados Emergentes Globais',
    ['Brasil (B3)', 'México', 'Turquia', 'África do Sul', 'Coreia do Sul', 'Taiwan', 'Indonésia'],
  ],
  ['UK', 'Reino Unido', ['Londres (LSE)', 'AIM']],
  ['CH', 'Suíça', ['SIX Swiss Exchange']],
].map(([code, name, exchanges]) => ({ code, name, exchanges }))
export function marketSetSelection(codes, markets = contractMarkets) {
  const selected = markets.filter((row) => codes.includes(row.code))
  return {
    codes: selected.map((row) => row.code),
    regionIds: selected.map((row) => row.id).filter(Boolean),
    name: selected.map((row) => row.name).join(' + '),
    marketCount: selected.length,
    exchangeCount: selected.reduce(
      (n, row) => n + Number(row.exchangeCount ?? row.exchanges.length),
      0,
    ),
    signature: selected
      .map((row) => row.code)
      .sort()
      .join('|'),
  }
}
export function recentMarketSets(rows) {
  return [...rows].sort(
    (a, b) =>
      Date.parse(b.lastUsedAtUtc || b.createdAtUtc || 0) -
      Date.parse(a.lastUsedAtUtc || a.createdAtUtc || 0),
  )
}

export function normalizeMarketRegions(rows) {
  return [...rows]
    .sort((a, b) => Number(a.displayOrder) - Number(b.displayOrder))
    .map((row) => ({
      ...row,
      exchanges: (row.exchanges || []).map((exchange) =>
        typeof exchange === 'string' ? exchange : exchange.name,
      ),
    }))
}
