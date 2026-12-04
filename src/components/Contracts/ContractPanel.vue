<template>
  <profile-section
    class="contract-panel"
    :class="issues.length ? `contract-panel--${tone}` : ''"
    :title="title"
    :icon-src="icon ? `/icons/contracts/${icon}.svg` : ''"
    :caption="caption"
    :collapsed="collapsed"
  >
    <template #title-suffix><slot name="title-suffix" /></template>
    <template #actions
      ><q-badge v-if="issues.length" outline :color="tone === 'warning' ? 'warning' : 'negative'"
        >{{ issues.length }} {{ issues.length === 1 ? 'pendência' : 'pendências' }}</q-badge
      ><slot name="actions" /></template
    ><slot />
  </profile-section>
</template>
<script setup>
import ProfileSection from 'src/components/Entity/ProfileSection.vue'
defineProps({
  title: { type: String, required: true },
  icon: { type: String, default: '' },
  collapsed: Boolean,
  issues: { type: Array, default: () => [] },
  tone: { type: String, default: 'negative' },
  caption: { type: String, default: '' },
})
</script>
<style scoped>
.contract-panel :deep(.profile-section__heading) {
  padding: 24px;
  min-height: 82px;
  background: linear-gradient(182deg, rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.02));
  border-color: rgba(255, 255, 255, 0.05);
}
.contract-panel :deep(h2) {
  font-size: 16px;
  line-height: 24px;
  font-weight: 700;
  gap: 12px;
}
.contract-panel :deep(.profile-section__body) {
  padding: 24px;
  padding-top: 48px;
}
@media (max-width: 700px) {
  .contract-panel :deep(.profile-section__heading),
  .contract-panel :deep(.profile-section__body) {
    padding: 16px;
  }
}
.contract-panel--negative {
  border-color: #ffb4ab !important;
}
.contract-panel--warning {
  border-color: #ffd568 !important;
}
</style>
