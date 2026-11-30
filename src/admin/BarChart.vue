<script setup lang="ts">
import { computed, ref } from 'vue'
import { useLocalized } from '@/composables/useLocalized'

/**
 * A single-series horizontal bar chart: one hue for magnitude, labels and values in
 * text ink, a direct value on every bar, a hover/focus readout, and a table view.
 */
interface Props {
  title: string
  rows: { label: string; value: number; display: string }[]
}
const props = defineProps<Props>()
const { t } = useLocalized()

const max = computed(() => Math.max(1, ...props.rows.map((r) => r.value)))
const showTable = ref(false)
</script>

<template>
  <figure class="chart">
    <figcaption class="c-head">
      <span class="c-title">{{ title }}</span>
      <button type="button" class="c-toggle" :aria-pressed="showTable" @click="showTable = !showTable">{{ t('admin.dash.tableView') }}</button>
    </figcaption>

    <table v-if="showTable" class="c-table">
      <tbody>
        <tr v-for="r in rows" :key="r.label">
          <th scope="row">{{ r.label }}</th>
          <td>{{ r.display }}</td>
        </tr>
      </tbody>
    </table>

    <ul v-else class="bars" role="list">
      <li v-for="r in rows" :key="r.label" class="bar-row" tabindex="0" :title="`${r.label}: ${r.display}`" :aria-label="`${r.label}: ${r.display}`">
        <span class="b-label">{{ r.label }}</span>
        <span class="b-track" aria-hidden="true">
          <span class="b-fill" :style="{ inlineSize: `${(r.value / max) * 100}%` }" />
        </span>
        <span class="b-value" aria-hidden="true">{{ r.display }}</span>
      </li>
    </ul>
  </figure>
</template>

<style scoped>
.chart {
  padding: 18px 20px 20px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-1);
}
.c-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.c-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16.5px;
}
.c-toggle {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
  text-decoration: underline;
  text-decoration-color: rgb(23 107 107 / 0.35);
}
.bars {
  margin-top: 14px;
  display: grid;
  gap: 10px;
}
.bar-row {
  display: grid;
  grid-template-columns: minmax(90px, 140px) minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 3px 4px;
  border-radius: 6px;
}
.bar-row:hover,
.bar-row:focus-visible {
  background: var(--color-sand-50);
  outline: none;
}
.b-label {
  font-size: 13.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.b-track {
  height: 14px;
  border-radius: 4px;
  background: var(--color-sand-100);
  overflow: hidden;
}
.b-fill {
  display: block;
  height: 100%;
  min-inline-size: 3px;
  border-start-end-radius: 4px;
  border-end-end-radius: 4px;
  background: var(--color-lagoon-600);
  transition: inline-size 0.6s var(--ease-pour);
}
.b-value {
  min-width: 44px;
  text-align: end;
  font-size: 13.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.c-table {
  margin-top: 12px;
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
.c-table th,
.c-table td {
  padding: 8px 6px;
  text-align: start;
  border-bottom: 1px solid rgb(15 76 92 / 0.1);
}
.c-table th {
  font-weight: 500;
}
.c-table td {
  text-align: end;
  font-weight: 700;
}
</style>
