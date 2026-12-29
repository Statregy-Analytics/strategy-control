import test from 'node:test'
import assert from 'node:assert/strict'
import { engineHistoryCsv, historyCsvCell } from '../src/services/engineHistoryExport.js'
import { engineAggregatePeriods } from '../src/services/engineOperationModel.js'
import { logicHistoryGroups } from '../src/services/logicHistoryModel.js'

test('grouped CSV preserves all Figma rows, unavailable fields and zero values from the confirmed table',()=>{
 const periods=engineAggregatePeriods([{periodStartUtc:'2026-12-29T03:00:00Z',periodEndUtc:'2026-12-30T03:00:00Z',openIndex:100,locksCount:0,averagePositiveChancePercent:50}])
 const csv=engineHistoryCsv({view:'table',groups:logicHistoryGroups,periods})
 assert.ok(csv.startsWith('\uFEFF'))
 assert.equal(csv.split('\r\n').length,1+8+58+1)
 assert.ok(csv.includes('"Índice de abertura do dia","100,0000"'))
 assert.ok(csv.includes('"Quantidade de travas aplicadas","0"'))
 assert.ok(csv.includes('"Índice bruto médio do dia","Indisponível"'))
 assert.ok(csv.includes('"29/12/2026, 00:00"'))
 assert.ok(csv.includes('"50,0000%"'))
})
test('chart export uses current OHLC points with four index decimals in Brasilia, without fabricated zero',()=>{
 const csv=engineHistoryCsv({view:'chart',points:[{timestamp:'2026-12-29T03:00:00Z',open:100.123456,high:101,low:0,close:null}]})
 assert.ok(csv.includes('"29/12/2026, 00:00","100,1235","101,0000","0,0000","Indisponível"'))
})
test('CSV quotes multiline and quoted labels and neutralizes formulas without corrupting negative numeric values',()=>{
 assert.equal(historyCsvCell('a,"b"\nc'),'"a,""b""\nc"')
 for(const text of ['=1+1','+cmd','-cmd','@x',' \t=HYPERLINK(1)']) assert.ok(historyCsvCell(text).startsWith('"\''))
 assert.equal(historyCsvCell('-0,5000%'),'"-0,5000%"')
})
test('empty/unknown exports are rejected and cycle segments sharing a day retain distinct keys',()=>{
 assert.throws(()=>engineHistoryCsv({view:'table',periods:[]}),/dados/)
 assert.throws(()=>engineHistoryCsv({view:'chart',points:[]}),/dados/)
 assert.throws(()=>engineHistoryCsv({view:'unknown'}),/visualização/)
 const rows=engineAggregatePeriods([{periodStartUtc:'2026-12-29T03:00:00Z',cycleId:'first',cycleSequence:1},{periodStartUtc:'2026-12-29T03:00:00Z',cycleId:'second',cycleSequence:2}])
 assert.notEqual(rows[0].id,rows[1].id)
 assert.match(rows[0].label,/Ciclo 1/);assert.match(rows[1].label,/Ciclo 2/)
})
