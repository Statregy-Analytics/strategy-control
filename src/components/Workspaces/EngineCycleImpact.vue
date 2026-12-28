<template>
  <section class="engine-cycle-impact">
    <h3>
      <img src="/icons/logics/m4/815ff1d3747306a1.svg" alt="" />Estimativas até o Fechamento do
      Ciclo
    </h3>
    <div class="engine-cycle-impact-box">
      <p>
        Estimativa do índice atual ({{ num(operation?.currentIndex, 4) }}) até o fechamento do
        ciclo: como está hoje e como fica com os parâmetros em edição.
      </p>
      <p>O índice e o salto são estimativas de fechamento; não representam valores financeiros.</p>
      <div v-for="version in versions" :key="version.label" class="engine-cycle-impact-grid">
        <div v-for="metric in version.metrics" :key="metric.label">
          <label>{{ metric.label }} · {{ version.label }}</label
          ><strong :class="{ editing: version.label === 'Em edição' }">{{ metric.value }}</strong>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { computed } from 'vue'
import {
  structuralNumber as num,
  structuralPercent as percent,
} from 'src/services/logicStructuralModel'
import { numberInputValue } from 'src/services/numberInputValue'
const props = defineProps({ operation: Object, modelValue: Object })
const versions = computed(() => {
  const current = numberInputValue(props.operation?.currentIndex),
    cycle = props.operation?.currentCycle
  const initial = numberInputValue(cycle?.initialIndex),
    target = numberInputValue(props.modelValue?.target)
  const editedFinal = initial !== null && target !== null ? initial * (1 + target / 100) : null
  const jump = (final) =>
    current !== null && current > 0 && numberInputValue(final) !== null
      ? (Number(final) / current - 1) * 100
      : null
  return [
    { label: 'Atual', final: cycle?.sovereignFinalIndex },
    { label: 'Em edição', final: editedFinal },
  ].map((version) => ({
    label: version.label,
    metrics: [
      { label: 'Tendência do caminho até o fechamento', value: 'Indisponível' },
      { label: 'Salto estimado no fechamento', value: percent(jump(version.final), 2, true) },
      { label: 'Dias com o índice no limite', value: 'Indisponível' },
    ],
  }))
})
</script>
<style scoped>
.engine-cycle-impact {
  margin-top: 24px;
}
h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 12px;
  font:
    700 12px/16px Inter,
    sans-serif;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #ffffff99;
}
h3 img {
  width: 16px;
  height: 16px;
}
.engine-cycle-impact-box {
  border: 1px solid #fee685;
  border-radius: 8px;
  padding: 20px;
  background: #ffffff0f;
}
p {
  font:
    400 12px/16px Inter,
    sans-serif;
  color: #ffffff99;
  margin: 0 0 4px;
}
.engine-cycle-impact-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 16px;
}
label {
  display: block;
  font:
    500 10px/14px Inter,
    sans-serif;
  color: #ffffff99;
  margin-bottom: 8px;
  text-transform: uppercase;
}
strong {
  display: block;
  text-align: center;
  border: 1px solid #ffffff33;
  border-radius: 8px;
  background: #ffffff0a;
  padding: 12px;
  font:
    500 14px/20px Inter,
    sans-serif;
}
strong.editing {
  border-color: #fee685;
  color: white;
  font-weight: 700;
}
@media (max-width: 599px) {
  .engine-cycle-impact-grid {
    grid-template-columns: 1fr;
  }
}
</style>
