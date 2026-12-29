import { engineConfiguration } from './engineOperationModel.js'
import { cyclePayload } from './engineCycleModel.js'
import { validateLogic } from './adminWorkspaceModel.js'
import { numberInputValue } from './numberInputValue.js'

export const creationUnavailable =
  'Moeda, tipo, ícone e cor ainda não são gravados pelo serviço do motor.'
export function validateEngineCreation(form, now = Date.now()) {
  if (String(form.name || '').trim().length > 120) return 'O nome deve ter até 120 caracteres.'
  if (String(form.description || '').length > 1000)
    return 'A descrição deve ter até 1000 caracteres.'
  if (!['Em Análise', 'Ativo', 'Pausado'].includes(form.status))
    return 'Um novo motor deve começar em análise, ativo ou pausado.'
  if (form.contracts?.length)
    return 'A associação de contratos a um novo motor ainda não está disponível.'
  const invalid = validateLogic({ ...form, currency: 'INDEX', engineType: 'IndexedVariation' })
  if (invalid) return invalid
  try {
    engineConfiguration(form)
    const index = numberInputValue(form.initialIndex)
    if (index === null || index <= 0 || !Number.isFinite(index))
      throw Error('Informe um índice inicial positivo.')
    if (index !== Number(index.toFixed(8)))
      throw Error('O índice inicial aceita até oito casas decimais.')
    if (form.createFirstCycle !== false) firstCyclePayload(form, now)
  } catch (error) {
    return error.message
  }
  return ''
}
export function firstCyclePayload(form, now = Date.now()) {
  return cyclePayload(
    {
      target: form.target,
      next: form.startAtNextUpdate,
      startDate: form.startDate,
      startMoment: form.startMoment,
      endDate: form.endDate,
      endMoment: form.closingMoment,
    },
    form.interval,
    now,
  )
}
// Keep the catalog identity across partial failures. Existing idempotent writes
// retain the key for ambiguous responses; no retry creates a second engine.
export function createEngineCreation({
  write,
  read,
  uuid = () => crypto.randomUUID(),
  current = () => true,
  id = null,
}) {
  let engineId = id,
    code = 'MVI_' + uuid().replaceAll('-', '').toUpperCase(),
    pending = false,
    unresolvedCreation = false
  return {
    get id() {
      return engineId
    },
    get code() {
      return code
    },
    async save(form, { draft = false, now = Date.now() } = {}) {
      if (pending) return null
      if (unresolvedCreation)
        throw Error(
          'A criação não devolveu o identificador. Atualize a listagem antes de tentar novamente.',
        )
      const invalid = validateEngineCreation(form, now)
      if (invalid) throw Error(invalid)
      const identity = {
        name: form.name.trim(),
        description: form.description.trim() || null,
        isSelectable: false,
      }
      const configuration = engineConfiguration(form)
      const cycle = form.createFirstCycle === false ? null : firstCyclePayload(form, now)
      pending = true
      try {
        if (!engineId) {
          const created = await write('post', 'admin/contracts/catalog/engines', {
            code,
            ...identity,
          })
          if (!created?.id) {
            unresolvedCreation = true
            throw Error(
              'A criação não devolveu o identificador do motor. Atualize a listagem antes de tentar novamente.',
            )
          }
          engineId = created.id
          code = created.code || code
        } else {
          const existing = await read(engineId)
          if (!current()) return null
          if (existing?.status === 'Closed')
            throw Error('Este motor foi encerrado. Atualize a listagem.')
          await write('patch', 'admin/contracts/catalog/engines/' + engineId, identity)
        }
        if (!current()) return null
        let operation = await read(engineId)
        if (!current()) return null
        if (operation?.status === 'Closed')
          throw Error('Este motor foi encerrado. Atualize a listagem.')
        await write(
          operation ? 'put' : 'post',
          'admin/engines/' + engineId + '/operation' + (operation ? '/configuration' : ''),
          configuration,
        )
        if (!current()) return null
        operation = await read(engineId)
        if (!current()) return null
        // A draft can keep a future first cycle. The initial index is only
        // accepted by activation, so the UI must explicitly state that limit.
        const existingCycle = operation?.nextCycle
        if (
          operation?.status === 'Draft' &&
          (draft || form.status === 'Em Análise' || existingCycle)
        ) {
          if (cycle)
            await write(
              existingCycle ? 'put' : 'post',
              'admin/engines/' +
                engineId +
                '/operation/cycles' +
                (existingCycle ? '/' + existingCycle.id : ''),
              cycle,
            )
          else if (existingCycle)
            await write(
              'delete',
              'admin/engines/' + engineId + '/operation/cycles/' + existingCycle.id,
              undefined,
            )
          if (!current()) return null
          operation = await read(engineId)
          if (!current()) return null
        }
        if (!draft && form.status !== 'Em Análise') {
          if (operation?.status === 'Draft') {
            await write('post', 'admin/engines/' + engineId + '/operation/activate', {
              initialIndex: numberInputValue(form.initialIndex),
              ...(cycle && !operation?.nextCycle ? { firstCycle: cycle } : {}),
            })
            if (!current()) return null
          }
          operation = await read(engineId)
          if (!current()) return null
          if (form.status === 'Pausado' && operation?.status === 'Active')
            await write('post', 'admin/engines/' + engineId + '/operation/pause', undefined)
          if (!current()) return null
          await write('patch', 'admin/contracts/catalog/engines/' + engineId, {
            ...identity,
            isSelectable: true,
          })
        }
        if (!current()) return null
        return { id: engineId, code, draft: draft || form.status === 'Em Análise' }
      } finally {
        pending = false
      }
    },
  }
}
