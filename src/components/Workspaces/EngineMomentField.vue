<template>
  <div class="engine-moment-field">
    <label-form :text-label="label" :label-size="10">
      <template #label
        >{{ label }} <img class="engine-info" src="/icons/logics/m4/e347c2ae6474a06d.svg" alt=""
      /></template>
      <q-input
        :model-value="next ? nextLabel : date"
        :type="next ? 'text' : 'date'"
        outlined
        dense
        dark
        hide-bottom-space
        :disable="disabled || next"
        :aria-label="label"
        @update:model-value="$emit('update:date', $event || '')"
      />
    </label-form>
    <small>Atualização do dia</small>
    <div class="engine-moment-options" role="group" :aria-label="'Atualização do dia: ' + label">
      <button
        v-for="option in momentOptions"
        :key="option.value"
        type="button"
        :disabled="disabled || next"
        :aria-pressed="moment === option.value && !next"
        @click="$emit('update:moment', option.value)"
      >
        {{ option.label }}
      </button>
    </div>
    <button
      v-if="allowNext"
      class="engine-next"
      type="button"
      :disabled="disabled"
      :aria-pressed="next"
      @click="$emit('update:next', !next)"
    >
      <img
        :src="
          next ? '/icons/logics/m4/117485fd25258e07.svg' : '/icons/logics/m4/dd2e41f19bffa8b7.svg'
        "
        alt=""
      />{{ nextText }}
    </button>
  </div>
</template>
<script setup>
import LabelForm from 'src/components/Form/LabelForm.vue'
import { momentOptions } from 'src/services/engineCycleModel'
defineProps({
  label: String,
  date: String,
  moment: String,
  next: Boolean,
  disabled: Boolean,
  allowNext: Boolean,
  nextLabel: { type: String, default: 'Próxima atualização' },
  nextText: { type: String, default: 'Iniciar na próxima atualização' },
})
defineEmits(['update:date', 'update:moment', 'update:next'])
</script>
<style scoped>
.engine-moment-field {
  min-width: 0;
}
.engine-moment-field small {
  display: block;
  color: #ffffff99;
  font-size: 10px;
  line-height: 14px;
  margin: 8px 0 4px;
}
.engine-info {
  width: 12px;
  height: 12px;
  margin-left: 4px;
  vertical-align: middle;
}
.engine-moment-options {
  display: flex;
  gap: 4px;
}
.engine-moment-options button,
.engine-next {
  border: 1px solid #ffffff33;
  border-radius: 8px;
  background: #ffffff0f;
  color: #ffffff99;
  font:
    500 12px/16px Inter,
    sans-serif;
  min-height: 28px;
  cursor: pointer;
}
.engine-moment-options button {
  flex: 1;
}
.engine-next {
  display: flex;
  width: 100%;
  gap: 6px;
  align-items: center;
  justify-content: center;
  margin-top: 8px;
}
.engine-next img {
  width: 16px;
  height: 16px;
}
button[aria-pressed='true'] {
  border-color: #00a3ff80;
  color: #00a3ff;
  background: #00a3ff1a;
}
button:disabled {
  opacity: 0.45;
  cursor: default;
}
button:focus-visible {
  outline: 2px solid #00a3ff;
  outline-offset: 2px;
}
</style>
