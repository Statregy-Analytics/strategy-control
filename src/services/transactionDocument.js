import { uploadTransactionReceipt } from './transactionReceiptUpload'
import { financeWrite } from './financeService'

// The existing attachment dialog is specifically a bank receipt, not a role selector.
export async function attachTransactionReceipt(
  transactionId,
  clientId,
  file,
  description,
  upload = uploadTransactionReceipt,
  write = financeWrite,
) {
  if (!transactionId || !clientId) throw Error('Abra novamente a solicitação.')
  const text = String(description || '').trim()
  if (text.length > 500) throw Error('A descrição deve ter no máximo 500 caracteres.')
  const documentId = await upload(clientId, file)
  if (!documentId) throw Error('O envio do comprovante não foi confirmado.')
  return write('post', `admin/transactions/${transactionId}/documents`, {
    documentId,
    role: 'Receipt',
    description: text || null,
  })
}
