<template>
  <q-dialog :model-value="Boolean(file)" @update:model-value="!$event && $emit('close')">
    <q-card class="local-file-preview">
      <title-card :title="file?.name || 'Visualizar documento'" @on-close="$emit('close')" />
      <q-card-section>
        <pdf-preview v-if="url && isPdf" :src="url" />
        <img v-else-if="url" :src="url" :alt="file?.name" @error="failed = true" />
        <p v-if="failed" role="alert">
          Não foi possível visualizar o arquivo. Selecione-o novamente.
        </p>
      </q-card-section>
    </q-card>
  </q-dialog>
</template>
<script setup>
import { computed, ref, watch, onScopeDispose } from 'vue'
import PdfPreview from './PdfPreview.vue'
import TitleCard from 'src/components/Card/TitleCard.vue'
const props = defineProps({ file: { type: Object, default: null } })
defineEmits(['close'])
const url = ref(''),
  failed = ref(false)
const isPdf = computed(
  () => props.file?.type === 'application/pdf' || /\.pdf$/i.test(props.file?.name || ''),
)
function revoke() {
  if (url.value) URL.revokeObjectURL(url.value)
  url.value = ''
}
watch(
  () => props.file,
  (file) => {
    revoke()
    failed.value = false
    if (file) url.value = URL.createObjectURL(file)
  },
  { immediate: true },
)
onScopeDispose(revoke)
</script>
<style scoped>
.local-file-preview {
  width: 900px;
  max-width: calc(100vw - 32px);
  max-height: calc(100dvh - 32px);
  background: var(--theme-modal-bg, #172334);
  color: #fff;
  border: 1px solid #ffffff33;
  border-radius: 12px;
}
.local-file-preview img {
  display: block;
  max-width: 100%;
  max-height: 65vh;
  margin: auto;
  object-fit: contain;
}
</style>
