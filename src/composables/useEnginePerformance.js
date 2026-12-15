import { computed, onScopeDispose, watch } from 'vue'
import { useFinanceResource } from './useFinanceResource'
import { financeGet } from 'src/services/financeService'
import { operationPath } from 'src/services/engineOperations'
import {
  enginePeriod,
  engineGranularity,
  engineChartPoints,
  engineError,
} from 'src/services/engineOperationModel'

export function useEnginePerformance(engineId, period, granularity) {
  const chart = useFinanceResource()
  let active = true
  let sequence = 0
  async function load() {
    const current = ++sequence
    const id = engineId()
    if (!id) {
      chart.reset()
      return
    }
    let message = ''
    await chart.load(async () => {
      try {
        return (
          await financeGet(`${operationPath(id)}/chart`, {
            period: enginePeriod[period.value] || 'Cycle',
            granularity: engineGranularity[granularity.value] || 'Update',
          })
        ).data
      } catch (error) {
        message = engineError(error)
        throw error
      }
    })
    if (active && current === sequence && message) chart.state.error = message
  }
  watch([engineId, period, granularity], load, { immediate: true })
  onScopeDispose(() => {
    active = false
    sequence++
    chart.reset()
  })
  return { chart, points: computed(() => engineChartPoints(chart.state.data)), load }
}
