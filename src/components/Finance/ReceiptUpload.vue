<template>
  <div class="receipt-upload">
    <q-file
      ref="picker"
      class="receipt-native"
      :model-value="modelValue"
      :accept="receiptAccept"
      :disable="disabled"
      aria-label="Comprovante bancário"
      @update:model-value="choose"
    />
    <div class="receipt-upload__row">
      <q-btn
        v-if="!modelValue"
        outline
        no-caps
        icon="file_upload"
        label="Enviar Comprovante"
        :disable="disabled"
        @click="picker.pickFiles()"
      />
      <span :title="modelValue?.name">{{ modelValue?.name || 'Nenhum arquivo selecionado' }}</span>
      <q-btn v-if="modelValue" outline no-caps icon="visibility" label="Visualizar" @click="view" />
      <q-btn
        v-if="modelValue"
        outline
        no-caps
        icon="file_upload"
        label="Trocar Arquivo"
        :disable="disabled"
        @click="picker.pickFiles()"
      />
    </div>
    <small>Anexe o comprovante bancário em PDF, PNG ou JPEG.</small>
    <p v-if="error" role="alert">{{ error }}</p>
    <local-file-preview :file="previewFile" @close="previewFile = null" />
  </div>
</template>
<script setup>
import { ref, watch } from 'vue'
import LocalFilePreview from 'src/components/Entity/LocalFilePreview.vue'
import { receiptAccept, validReceiptFile } from 'src/services/receiptFile'
const props = defineProps({ modelValue: { type: Object, default: null }, disabled: Boolean })
const emit = defineEmits(['update:modelValue'])
const picker = ref(null),
  error = ref('')
const previewFile = ref(null)
function choose(file) {
  error.value = ''
  if (file && !validReceiptFile(file)) {
    error.value = 'Escolha um comprovante em PDF, PNG ou JPEG.'
    return
  }
  emit('update:modelValue', file)
}
function view() {
  previewFile.value = props.modelValue
}
watch(
  () => props.modelValue,
  () => {
    previewFile.value = null
  },
)
</script>
<style scoped>
.receipt-native {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  pointer-events: none;
}
.receipt-upload__row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  color: #fff;
}
.receipt-upload__row > span {
  min-width: 0;
  overflow-wrap: anywhere;
  flex: 1;
  font-size: 12px;
}
.receipt-upload__row :deep(.q-btn) {
  color: #fff;
  font-size: 12px;
  min-height: 34px;
}
small {
  display: block;
  color: #ffffffb8;
  margin-top: 8px;
  font-size: 12px;
}
p {
  color: #ffb4ab;
  font-size: 12px;
  margin: 8px 0 0;
}
</style>
