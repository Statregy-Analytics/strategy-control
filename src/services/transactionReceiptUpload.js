import { api } from 'src/boot/axios'
import { financeGet } from './financeService'
import { validReceiptFile } from './receiptFile'
const uploads = new WeakMap()
const normalized = (value) =>
  String(value || '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
export async function uploadTransactionReceipt(
  clientId,
  file,
  read = financeGet,
  post = (path, data, config) => api.post(path, data, config),
) {
  if (!validReceiptFile(file)) throw Error('Escolha um comprovante em PDF, PNG ou JPEG.')
  let cached = uploads.get(file)
  if (cached?.clientId === clientId && cached.id) return cached.id
  const [catalog, profile] = await Promise.all([
    read('admin/document-types'),
    read(`admin/customers/${clientId}/preferences`),
  ])
  const types = Array.isArray(catalog.data) ? catalog.data : catalog.data?.items || []
  const type = types.find(
    (row) =>
      (row.code === 'COMPROVANTE_BANCARIO' || normalized(row.name) === 'comprovante bancario') &&
      row.isActive !== false,
  )
  if (!type)
    throw Error(
      'O catálogo da API não disponibiliza o tipo Comprovante Bancário. O arquivo foi mantido para nova tentativa.',
    )
  const countryId = profile.data?.countryId
  if (!countryId)
    throw Error(
      'O país do cliente não está disponível para enviar o comprovante. O arquivo foi mantido.',
    )
  cached = cached?.clientId === clientId ? cached : { clientId, key: crypto.randomUUID() }
  uploads.set(file, cached)
  const data = new FormData()
  data.append('file', file)
  data.append('documentTypeId', type.id)
  data.append('countryId', countryId)
  data.append('metadata', '{}')
  const response = await post(`/api/v1/admin/customers/${clientId}/documents`, data, {
    headers: { 'Idempotency-Key': cached.key },
  })
  const body = response.data?.data ?? response.data
  if (!body?.id)
    throw Error(
      'O envio do comprovante não foi confirmado. Confira os documentos antes de tentar novamente.',
    )
  cached.id = body.id
  return body.id
}
