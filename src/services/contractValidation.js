import { buildContractTerm, contractEndDate } from './financeModels.js'
import { distributionState } from './contractDistribution.js'
export function contractPendingFields(form, termValue, termUnit, origins = []) {
  const issues = []
  const add = (field, card, label, message) => issues.push({ field, card, label, message })
  if (!form.name?.trim())
    add('name', 'Informações Básicas', 'Nome do Contrato', 'Preencha o nome do contrato.')
  let term
  try {
    term = buildContractTerm(termValue ? { value: termValue, unit: termUnit } : null)
  } catch {
    term = null
  }
  if (!term) add('term', 'Vigência e Prazos', 'Prazo do Contrato', 'Informe um prazo válido.')
  if (!form.startDate || (term && !contractEndDate(form.startDate, term)))
    add(
      'startDate',
      'Vigência e Prazos',
      'Início do Contrato',
      'Informe uma data de início válida.',
    )
  if (!form.currencyId)
    add('currencyId', 'Financeiro e Moeda', 'Moeda Firmada', 'Escolha a moeda firmada.')
  if (!(Number(form.initialContractualCapital) > 0))
    add(
      'initialContractualCapital',
      'Financeiro e Moeda',
      'Capital Inicial Contratual',
      'Informe um capital maior que zero.',
    )
  if (!form.initialCapitalOriginId)
    add(
      'initialCapitalOriginId',
      'Financeiro e Moeda',
      'Origem do Capital',
      'Escolha a origem do capital.',
    )
  if (!form.financialNotes?.trim())
    add(
      'financialNotes',
      'Financeiro e Moeda',
      'Observações Financeiras',
      'Preencha as observações financeiras.',
    )
  if (!form.primaryEngineId)
    add('primaryEngineId', 'Motor Principal', '', 'Escolha o motor do contrato.')
  if (!form.initialContractStatusId)
    add('initialContractStatusId', 'Status Inicial', '', 'Escolha o status do contrato.')
  if (!form.clientAllocations?.length)
    add('clientAllocations', 'Clientes Vinculados', '', 'Adicione pelo menos um cliente.')
  else if (
    origins.find((x) => x.id === form.initialCapitalOriginId)?.code === 'CONTRACT_VALUE' &&
    !distributionState(form.clientAllocations, form.initialContractualCapital).valid
  )
    add(
      'clientAllocations',
      'Clientes Vinculados',
      '',
      'Distribua o capital entre os clientes; a soma deve ser igual ao capital contratual.',
    )
  return issues
}
export function missingContractOptionals(assetCount, documentCount) {
  return [
    ...(!assetCount
      ? [{ label: 'Universo de Ativos do Contrato', message: 'nenhum ativo elegível.' }]
      : []),
    ...(!documentCount
      ? [{ label: 'Documentos do Contrato', message: 'nenhum arquivo enviado.' }]
      : []),
  ]
}

const apiFields = {
  strategicComposition: ['Universo de Ativos do Contrato', 'Composição Estratégica'],
  name: ['Informações Básicas', 'Nome do Contrato'],
  term: ['Vigência e Prazos', 'Prazo do Contrato'],
  startDate: ['Vigência e Prazos', 'Início do Contrato'],
  currencyId: ['Financeiro e Moeda', 'Moeda Firmada'],
  initialContractualCapital: ['Financeiro e Moeda', 'Capital Inicial Contratual'],
  initialCapitalOriginId: ['Financeiro e Moeda', 'Origem do Capital'],
  financialNotes: ['Financeiro e Moeda', 'Observações Financeiras'],
  primaryEngineId: ['Motor Principal', ''],
  initialContractStatusId: ['Status Inicial', ''],
  clientAllocations: ['Clientes Vinculados', ''],
}
export function contractApiIssues(error) {
  return (error?.response?.data?.errors || []).flatMap((item) => {
    const field = Object.keys(apiFields)
      .sort((a, b) => b.length - a.length)
      .find((key) =>
        String(item.field || '')
          .toLowerCase()
          .replace(/[^a-z]/g, '')
          .includes(key.toLowerCase()),
      )
    return field
      ? [
          {
            field,
            card: apiFields[field][0],
            label: apiFields[field][1],
            message:
              field === 'strategicComposition'
                ? 'Confira os três percentuais da composição estratégica.'
                : 'Confira este campo e tente novamente.',
          },
        ]
      : []
  })
}
