import { financeGet, financeWrite } from './financeService'

export const operationPath = (id) => `admin/engines/${encodeURIComponent(id)}/operation`
export async function readEngineOperation(id) {
  try {
    return (await financeGet(operationPath(id))).data
  } catch (error) {
    if (
      error?.response?.status === 404 &&
      error?.response?.data?.errors?.[0]?.code === 'engine.operation_not_found'
    )
      return null
    throw error
  }
}
export const saveEngineConfiguration = (id, payload, exists = true) =>
  financeWrite(
    exists ? 'put' : 'post',
    `${operationPath(id)}${exists ? '/configuration' : ''}`,
    payload,
  )
export const toggleEnginePause = (id, status) => {
  if (!['Active', 'Paused'].includes(status)) throw Error('Estado operacional inválido.')
  // Resuming uses no firstCycle and no request body.
  return financeWrite(
    'post',
    `${operationPath(id)}/${status === 'Active' ? 'pause' : 'activate'}`,
    undefined,
  )
}
export async function readEngineUpdates(id, params, active = () => true) {
  const rows = []
  let page = 1,
    pages = 1
  do {
    const response = await financeGet(`${operationPath(id)}/history`, {
      ...params,
      page,
      pageSize: 200,
    })
    if (!active()) return []
    rows.push(...(response.data || []))
    pages = Number(response.pagination?.totalPages || 1)
    if (!Number.isInteger(pages) || pages > 10000) throw Error('Histórico extenso.')
    page++
  } while (page <= pages)
  return rows
}
