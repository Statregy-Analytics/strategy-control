import test from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import { readFileSync } from 'node:fs'
const context = vm.createContext({})
const module = new vm.SourceTextModule(
  readFileSync('src/services/transactionDocument.js', 'utf8'),
  { context },
)
await module.link(async (name) => {
  const key = name.includes('ReceiptUpload') ? 'uploadTransactionReceipt' : 'financeWrite'
  return new vm.SyntheticModule(
    [key],
    function () {
      this.setExport(key, () => {
        throw Error('Unexpected real HTTP')
      })
    },
    { context },
  )
})
await module.evaluate()
const { attachTransactionReceipt } = module.namespace

test('attachment uploads for the transaction owner, then links as Receipt with trimmed description', async () => {
  const calls = []
  const file = {}
  const result = await attachTransactionReceipt(
    'tx',
    'owner',
    file,
    '  QA receipt  ',
    async (...args) => {
      calls.push(args)
      return 'document'
    },
    async (...args) => {
      calls.push(args)
      return { status: 'PendingValidation' }
    },
  )
  assert.equal(calls[0][0], 'owner')
  assert.equal(calls[0][1], file)
  assert.deepEqual(JSON.parse(JSON.stringify(calls[1])), [
    'post',
    'admin/transactions/tx/documents',
    { documentId: 'document', role: 'Receipt', description: 'QA receipt' },
  ])
  assert.equal(result.status, 'PendingValidation')
})
test('invalid description or owner stops before uploading, without creating an orphan file', async () => {
  let uploads = 0
  const upload = async () => {
    uploads++
    return 'doc'
  }
  await assert.rejects(attachTransactionReceipt('tx', 'owner', {}, 'x'.repeat(501), upload), /500/)
  await assert.rejects(attachTransactionReceipt('tx', '', {}, '', upload), /solicitação/)
  assert.equal(uploads, 0)
})
test('no document identifier cannot be linked; HTTP conflicts are preserved for retry UI', async () => {
  let writes = 0
  await assert.rejects(
    attachTransactionReceipt(
      'tx',
      'owner',
      {},
      '',
      async () => null,
      async () => {
        writes++
      },
    ),
    /confirmado/,
  )
  assert.equal(writes, 0)
  const conflict = { response: { status: 409 } }
  await assert.rejects(
    attachTransactionReceipt(
      'tx',
      'owner',
      {},
      '',
      async () => 'doc',
      async () => {
        throw conflict
      },
    ),
    (error) => error === conflict,
  )
})
