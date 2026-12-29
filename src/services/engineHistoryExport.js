import { temporalCellText } from './logicHistoryModel.js'
import { engineTime, engineValue } from './engineOperationModel.js'

// Quotes preserve commas/newlines. Protect spreadsheet formula prefixes while
// retaining actual signed numeric values already formatted for the screen.
export function historyCsvCell(value) {
  let text = String(value ?? '')
  if (/^\s*[=+@-]/.test(text) && !/^[+-]?\d+(?:[.,]\d+)*%?$/.test(text)) text = "'" + text
  return '"' + text.replaceAll('"', '""') + '"'
}
export function engineHistoryCsv({ view, groups = [], periods = [], points = [] }) {
  let rows
  if (view === 'table') {
    if (!periods.length) throw Error('Não há dados disponíveis para exportar neste período.')
    rows = [['Indicador / Parâmetro', ...periods.map((p) => p.label)]]
    for (const group of groups) {
      rows.push([group.label, ...periods.map(() => '')])
      for (const row of group.rows)
        rows.push([row.label, ...periods.map((p) => temporalCellText(p.cells?.[row.id]))])
    }
  } else if (view === 'chart') {
    if (!points.length) throw Error('Não há dados disponíveis para exportar neste período.')
    const number = (value) => {
      const n = engineValue(value)
      return n === null
        ? 'Indisponível'
        : n.toLocaleString('pt-BR', {
            minimumFractionDigits: 4,
            maximumFractionDigits: 4,
            useGrouping: false,
          })
    }
    rows = [
      ['Data/hora (Brasília)', 'Abertura', 'Máxima', 'Mínima', 'Fechamento'],
      ...points.map((p) => [
        engineTime(p.timestamp),
        number(p.open),
        number(p.high),
        number(p.low),
        number(p.close),
      ]),
    ]
  } else throw Error('Confira a visualização antes de exportar.')
  return '\uFEFF' + rows.map((row) => row.map(historyCsvCell).join(',')).join('\r\n') + '\r\n'
}
