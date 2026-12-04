<template>
  <section>
    <div v-if="uploadSlots" class="contract-file-slots">
      <div
        v-for="item in documentTypes"
        :key="item.value"
        class="contract-file-slot"
        :class="{ 'contract-file-slot--filled': fileFor(item.value) }"
      >
        <template v-if="fileFor(item.value)"
          ><strong>{{ item.label }}</strong
          ><small
            >{{ fileFor(item.value).fileName }} ·
            {{
              fileFor(item.value).pending
                ? 'enviado; aguardando salvar contrato'
                : 'enviado em ' +
                  new Date(fileFor(item.value).uploadedAtUtc).toLocaleDateString('pt-BR')
            }}</small
          >
          <div>
            <q-btn
              flat
              dense
              no-caps
              label="Visualizar"
              @click="viewSlot(fileFor(item.value))"
            /><q-btn
              flat
              dense
              no-caps
              label="Trocar"
              :disable="saving"
              @click="chooseType(item.value)"
            /><q-btn
              flat
              dense
              no-caps
              label="Remover"
              :disable="saving"
              @click="removeSlot(fileFor(item.value))"
            /></div
        ></template>
        <q-btn
          v-else
          class="contract-file-slot-button"
          flat
          no-caps
          stack
          :label="item.label"
          icon="img:/icons/contracts/upload.svg"
          :disable="saving"
          @click="chooseType(item.value)"
        />
      </div>
    </div>
    <contract-documents
      v-if="contractId && !uploadSlots"
      add-label="Enviar Arquivo"
      :show-add="!uploadSlots"
      :state="files.state"
      :busy="saving"
      :opening="opening"
      :downloading="downloading"
      @retry="load"
      @add="open = true"
      @open="view"
      @download="download"
      @remove="remove"
    />
    <q-dialog v-model="open" :persistent="saving">
      <q-card class="contract-file-dialog">
        <q-form @submit="upload">
          <h2>Enviar Arquivo do Contrato</h2>
          <p>Escolha o tipo do documento e o arquivo. Ele entra em Documentos do Contrato.</p>
          <label-form text-label="Tipo de documento"
            ><glass-select
              v-model="type"
              :options="documentTypes"
              aria-label="Tipo de documento"
              :disable="saving"
          /></label-form>
          <q-file
            ref="filePicker"
            class="contract-file-native"
            v-model="file"
            aria-label="Arquivo do contrato"
            :disable="saving"
          />
          <button
            type="button"
            class="contract-file-dropzone"
            :disabled="saving"
            @click="filePicker.pickFiles()"
            @dragover.prevent
            @drop.prevent="selectDrop"
          >
            <img src="/icons/contracts/upload.svg" alt="" /><span>{{
              file?.name || 'Clique para escolher o arquivo ou arraste para cá'
            }}</span>
          </button>
          <p v-if="error" role="alert" class="text-negative">{{ error }}</p>
          <footer>
            <q-btn flat no-caps label="Cancelar" :disable="saving" @click="open = false" /><q-btn
              outline
              no-caps
              type="submit"
              label="Enviar arquivo"
              :loading="saving"
              :disable="!file || saving"
            />
          </footer>
        </q-form>
      </q-card>
    </q-dialog>
    <local-file-preview :file="previewFile" @close="previewFile = null" />
    <p v-if="actionError" role="alert" class="text-negative">{{ actionError }}</p>
  </section>
</template>
<script setup>
import { ref, watch, onScopeDispose } from 'vue'
import { useQuasar } from 'quasar'
import { api } from 'src/boot/axios'
import { financeGet, financeWrite } from 'src/services/financeService'
import { useFinanceResource } from 'src/composables/useFinanceResource'
import { getApiErrorMessage } from 'src/services/apiError'
import { createDocumentWindow } from 'src/services/documentWindow'
import ContractDocuments from './ContractDocuments.vue'
import LocalFilePreview from 'src/components/Entity/LocalFilePreview.vue'
import LabelForm from 'src/components/Form/LabelForm.vue'
import GlassSelect from 'src/components/Entity/GlassSelect.vue'
const props = defineProps({
  contractId: { type: String, default: '' },
  uploadSlots: Boolean,
  stageBeforeSave: Boolean,
})
const documentTypes = [
  { label: 'Contrato Digitalizado', value: 'ScannedContract' },
  { label: 'Documento Complementar', value: 'SupplementaryDocument' },
  { label: 'Termo de Adesão', value: 'AdhesionTerm' },
  { label: 'Outros Documentos', value: 'Other' },
]
const queued = ref([]),
  filePicker = ref(null)
const fileFor = (type) =>
  queued.value.find((row) => row.type === type) ||
  files.state.data?.find((row) => row.type === type)
const type = ref('ScannedContract'),
  downloading = ref(null)
const emit = defineEmits(['changed', 'loaded', 'staged'])
const changed = () =>
  emit(
    'staged',
    new Set([
      ...queued.value.map((row) => row.type),
      ...(files.state.data || []).map((row) => row.type),
    ]).size,
  )
const q = useQuasar(),
  files = useFinanceResource(),
  documentWindow = createDocumentWindow()
const open = ref(false),
  file = ref(null),
  description = ref(''),
  visible = ref(false),
  saving = ref(false),
  error = ref(''),
  actionError = ref(''),
  opening = ref(null)
let replacementId = null
let active = true,
  uploadKey = null
const base = () => `admin/contracts/${props.contractId}/files`
function chooseType(value) {
  replacementId = files.state.data?.find((row) => row.type === value)?.documentId || null
  type.value = value
  open.value = true
}
async function load() {
  if (!props.contractId) {
    files.reset()
    return
  }
  await files.load(async () => {
    const result = await financeGet(base())
    if (!Array.isArray(result.data)) throw Error('Lista de arquivos indisponível.')
    return result.data.map((row) => ({
      ...row,
      documentId: row.fileId,
      documentTypeName:
        documentTypes.find((item) => item.value === row.type)?.label ||
        row.type ||
        'Arquivo do contrato',
    }))
  })
  if (active) emit('loaded', files.state.error ? null : (files.state.data?.length ?? null))
}
watch([file, type, description, visible], () => {
  uploadKey = null
  error.value = ''
})
watch(() => props.contractId, load, { immediate: true })
function selectDrop(event) {
  if (!saving.value) file.value = event.dataTransfer?.files?.[0] || null
}
const previewFile = ref(null)
function viewSlot(row) {
  if (!row.pending) return view(row)
  previewFile.value = row.file
}
function removeSlot(row) {
  if (row.pending) {
    if (!active) throw Error('Envio encerrado.')
    queued.value = queued.value.filter((item) => item.type !== row.type)
    changed()
  } else remove(row)
}
async function flush(contractId) {
  for (const row of [...queued.value]) {
    if (!active) throw Error('Envio encerrado.')
    if (row.stagedFileId) {
      if (row.replacementId)
        await financeWrite(
          'delete',
          `admin/contracts/${contractId}/files/${encodeURIComponent(row.replacementId)}`,
        )
      queued.value = queued.value.filter((item) => item !== row)
      continue
    }
    const data = new FormData()
    data.append('file', row.file)
    data.append('type', row.type)
    data.append('visibleToClient', 'false')
    row.key ||= crypto.randomUUID()
    await api.post(`/api/v1/admin/contracts/${contractId}/files`, data, {
      headers: { 'Idempotency-Key': row.key },
    })
    if (!active) throw Error('Envio encerrado.')
    queued.value = queued.value.filter((item) => item.type !== row.type)
  }
  await load()
  changed()
}
const draftFiles = () =>
  queued.value
    .filter((row) => row.stagedFileId)
    .map((row) => ({ stagedFileId: row.stagedFileId, type: row.type, visibleToClient: false }))
defineExpose({ flush, draftFiles })
async function upload() {
  if (!file.value || saving.value) return
  if (!props.contractId || props.stageBeforeSave) {
    saving.value = true
    error.value = ''
    uploadKey ||= crypto.randomUUID()
    try {
      const data = new FormData()
      data.append('file', file.value)
      const response = await api.post('/api/v1/admin/contracts/staged-files', data, {
        headers: { 'Idempotency-Key': uploadKey },
      })
      const result = response.data?.data ?? response.data
      if (!result?.stagedFileId || response.data?.success === false)
        throw Error('O envio não foi confirmado.')
      if (!active) return
      queued.value = [
        ...queued.value.filter((row) => row.type !== type.value),
        {
          type: type.value,
          file: file.value,
          fileName: result.fileName || file.value.name,
          stagedFileId: result.stagedFileId,
          uploadedAtUtc: result.uploadedAtUtc,
          replacementId,
          pending: true,
        },
      ]
      replacementId = null
      uploadKey = null
      file.value = null
      open.value = false
      changed()
    } catch (e) {
      if (active)
        error.value = getApiErrorMessage(e, 'Não foi possível enviar o arquivo. Tente novamente.')
    } finally {
      if (active) saving.value = false
    }
    return
  }
  saving.value = true
  error.value = ''
  const data = new FormData()
  data.append('file', file.value)
  data.append('type', type.value)
  if (description.value.trim()) data.append('description', description.value.trim())
  data.append('visibleToClient', String(visible.value))
  uploadKey ||= crypto.randomUUID()
  try {
    const response = await api.post(`/api/v1/${base()}`, data, {
      headers: { 'Idempotency-Key': uploadKey },
    })
    if (response.data?.success === false) throw Error('O arquivo não foi aceito.')
    if (!active) return
    const uploaded = response.data?.data ?? response.data
    if (replacementId && uploaded?.fileId && uploaded.fileId !== replacementId)
      await financeWrite('delete', `${base()}/${encodeURIComponent(replacementId)}`)
    if (!active) return
    replacementId = null
    uploadKey = null
    file.value = null
    description.value = ''
    open.value = false
    await load()
    emit('changed')
    changed()
  } catch (e) {
    if (active)
      error.value = getApiErrorMessage(e, 'Não foi possível enviar o arquivo. Tente novamente.')
  } finally {
    if (active) saving.value = false
  }
}
async function view(row) {
  if (opening.value) return
  opening.value = row.documentId
  actionError.value = ''
  try {
    await documentWindow.open(
      async () => {
        const result = await financeGet(
          `${base()}/${encodeURIComponent(row.documentId)}/temporary-url`,
        )
        return result.data?.url || result.data?.temporaryUrl
      },
      { current: () => active },
    )
  } catch {
    if (active) actionError.value = 'Não foi possível abrir o arquivo. Tente novamente.'
  } finally {
    if (active) opening.value = null
  }
}
async function download(row) {
  if (downloading.value) return
  downloading.value = row.documentId
  actionError.value = ''
  try {
    const result = await financeGet(`${base()}/${encodeURIComponent(row.documentId)}/temporary-url`)
    const url = new URL(result.data?.url || result.data?.temporaryUrl)
    if (url.protocol !== 'https:') throw Error('Endereço do arquivo inválido.')
    const response = await fetch(url.href, { credentials: 'omit', referrerPolicy: 'no-referrer' })
    if (!response.ok) throw Error('Arquivo indisponível.')
    const blob = await response.blob()
    if (!active) return
    const objectUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = row.fileName || 'documento'
    link.click()
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
  } catch (e) {
    if (active)
      actionError.value = getApiErrorMessage(
        e,
        'Não foi possível baixar o arquivo. Tente novamente.',
      )
    if (active && e instanceof TypeError)
      actionError.value =
        'O download direto está indisponível. Use Visualizar documento e baixe pelo visualizador.'
  } finally {
    if (active) downloading.value = null
  }
}
function remove(row) {
  q.dialog({
    title: 'Remover arquivo',
    message: `Remover ${row.fileName} deste contrato?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    if (saving.value) return
    saving.value = true
    actionError.value = ''
    try {
      await financeWrite('delete', `${base()}/${encodeURIComponent(row.documentId)}`)
      if (active) {
        await load()
        emit('changed')
        changed()
      }
    } catch (e) {
      if (active) actionError.value = getApiErrorMessage(e, 'Não foi possível remover o arquivo.')
    } finally {
      if (active) saving.value = false
    }
  })
}
onScopeDispose(() => {
  active = false
  files.reset()
  previewFile.value = null
  queued.value = []
  documentWindow.dispose()
})
</script>
<style scoped>
.contract-file-slots {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 16px;
}
.contract-file-slots > .q-btn.contract-file-slot {
  min-height: 96px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.06);
  font-size: 12px;
}
.contract-file-slots :deep(.q-btn::before) {
  border-style: dashed;
  border-color: rgba(255, 255, 255, 0.2);
}
.contract-file-slots :deep(.q-icon) {
  font-size: 16px;
  margin-bottom: 16px;
}
@media (max-width: 600px) {
  .contract-file-slots {
    grid-template-columns: 1fr;
  }
}
.contract-file-dialog {
  width: 512px;
  max-width: calc(100vw - 32px);
  padding: 24px;
  color: var(--sa-text, #fff);
  background: #18212e;
  border: 1px solid #ffffff33;
  border-radius: 12px;
}
form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
h2 {
  margin: 0;
  font-size: 18px;
}
footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>

<style scoped>
.contract-file-slot {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  min-width: 0;
  min-height: 96px;
  border: 1px dashed #ffffff33;
  border-radius: 8px;
  background: #ffffff0a;
  color: #fff;
  padding: 12px;
  text-align: center;
  gap: 8px;
}
.contract-file-slot--filled {
  border-style: solid;
}
.contract-file-slot strong {
  font-size: 12px;
  font-weight: 500;
}
.contract-file-slot small {
  font-size: 12px;
  color: #ffffffb8;
  overflow-wrap: anywhere;
}
.contract-file-slot :deep(.q-btn) {
  color: #fff;
}
.contract-file-slot-button {
  width: 100%;
  height: 100%;
  min-height: 72px;
}
.contract-file-dialog :deep(.q-field__native),
.contract-file-dialog :deep(.q-icon) {
  color: #fff;
}
.contract-file-dialog > form > p {
  color: #ffffffb8;
  font-size: 12px;
  margin: 0;
}
.contract-file-native {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  pointer-events: none;
}
.contract-file-dropzone {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 16px;
  min-height: 90px;
  padding: 20px;
  border: 1px dashed #ffffff33;
  border-radius: 8px;
  background: #ffffff08;
  color: #fff;
  cursor: pointer;
  font: inherit;
}
.contract-file-dropzone span {
  overflow-wrap: anywhere;
  max-width: 100%;
}
.contract-file-dropzone img {
  width: 16px;
  height: 16px;
}
</style>
