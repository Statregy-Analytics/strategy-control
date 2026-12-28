import { financeGet } from './financeService'
import { readCurrentPages } from './requestContext'
import { numberInputValue } from './numberInputValue'
import { contractEngineState } from './indexedProjection'

// Include historical links too: filtering only by primaryEngineId would lose
// contracts whose motor has already been disconnected or replaced.
export async function readEnginePapers(engineId, current = () => true, read = financeGet) {
  const contracts = await readCurrentPages(
    (page) => read('admin/contracts', { page, pageSize: 100 }),
    current,
  )
  if (!contracts || !current()) return null
  const results = new Array(contracts.length)
  let next = 0
  let failed = false
  async function worker() {
    while (!failed && current() && next < contracts.length) {
      const index = next++,
        contract = contracts[index]
      const response = await read(`admin/contracts/${encodeURIComponent(contract.id)}/engines`)
      if (failed || !current()) return
      if (response.success === false || !Array.isArray(response.data))
        throw Error('Vínculos indisponíveis.')
      const links = response.data.filter((link) => link.engineId === engineId)
      let balance = null
      if (
        links.some((link) => link.connectionStatus === 'Connected') &&
        contract.primaryEngine?.engineId === engineId
      ) {
        const detail = await read(`admin/contracts/${encodeURIComponent(contract.id)}`)
        if (failed || !current()) return
        if (detail.success === false) throw Error('Posição indisponível.')
        balance = numberInputValue(detail.data?.currentBalance)
      }
      results[index] = links.map((link) => ({
        id: link.contractEngineId,
        name: contract.name || contract.publicCode,
        currencyCode: contract.currencyCode,
        entryAmount: numberInputValue(link.entryValue),
        connectionIndex: numberInputValue(link.indexAtConnection),
        currentIndex:
          link.connectionStatus === 'Connected' ? numberInputValue(link.currentIndex) : null,
        currentAmount:
          link.connectionStatus === 'Connected'
            ? balance
            : link.connectionStatus === 'Disconnected'
              ? numberInputValue(link.valueAtDisconnection)
              : null,
        variationPercent: numberInputValue(link.variationSinceConnectionPercentage),
        binding: link,
      }))
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(4, contracts.length) }, async () => {
      try {
        await worker()
      } catch (error) {
        failed = true
        throw error
      }
    }),
  )
  return current() ? results.flat() : null
}

export const enginePaperStatus = (row, operation) => contractEngineState(row.binding, operation)
