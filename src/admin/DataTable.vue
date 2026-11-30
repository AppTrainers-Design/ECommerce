<script setup lang="ts" generic="T extends Record<string, any>">
import { computed, ref } from 'vue'
import { ArrowDown, ArrowUp, Search } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import type { Column } from './types'

/**
 * One table for every admin list: search, optional filter slot, sortable columns,
 * clickable rows (keyboard too), a count and an empty state. Cells render through
 * `#cell-<key>` slots when the raw value is not enough.
 */
interface Props {
  columns: Column<T>[]
  rows: T[]
  rowKey: (row: T) => string
  /** the text a row is searched by */
  text?: (row: T) => string
  clickable?: boolean
}
const props = defineProps<Props>()
const emit = defineEmits<{ open: [row: T] }>()

const { t, num } = useLocalized()
const q = ref('')
const sortKey = ref<string | null>(null)
const desc = ref(false)

const shown = computed(() => {
  const needle = q.value.trim().toLowerCase()
  let list = needle && props.text ? props.rows.filter((r) => props.text!(r).toLowerCase().includes(needle)) : [...props.rows]
  const col = props.columns.find((c) => c.key === sortKey.value)
  if (col?.sort) {
    const s = col.sort
    list = list.sort((a, b) => {
      const x = s(a)
      const y = s(b)
      const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))
      return desc.value ? -r : r
    })
  }
  return list
})

function toggleSort(key: string) {
  if (sortKey.value === key) desc.value = !desc.value
  else {
    sortKey.value = key
    desc.value = false
  }
}
</script>

<template>
  <div class="dt">
    <div class="dt-bar">
      <label v-if="text" class="dt-search">
        <Search class="size-[18px] shrink-0 text-sea-800/60" aria-hidden="true" />
        <span class="visually-hidden">{{ t('admin.table.search') }}</span>
        <input v-model="q" type="search" :placeholder="t('admin.table.search')" />
      </label>
      <slot name="filters" />
      <p class="dt-count">{{ t('admin.table.count', { n: num(shown.length) }) }}</p>
    </div>

    <div class="dt-scroll">
      <table>
        <thead>
          <tr>
            <th v-for="c in columns" :key="c.key" scope="col" :class="[c.align === 'end' && 'is-end', c.wide && 'is-wide']" :aria-sort="sortKey === c.key ? (desc ? 'descending' : 'ascending') : undefined">
              <button v-if="c.sort" type="button" class="dt-sort" @click="toggleSort(c.key)">
                {{ c.label }}
                <ArrowDown v-if="sortKey === c.key && desc" class="size-3.5" aria-hidden="true" />
                <ArrowUp v-else-if="sortKey === c.key" class="size-3.5" aria-hidden="true" />
              </button>
              <template v-else>{{ c.label }}</template>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="r in shown"
            :key="rowKey(r)"
            :class="{ 'is-click': clickable }"
            :tabindex="clickable ? 0 : undefined"
            @click="clickable && emit('open', r)"
            @keydown.enter="clickable && emit('open', r)"
          >
            <td v-for="c in columns" :key="c.key" :class="[c.align === 'end' && 'is-end', c.wide && 'is-wide']">
              <slot :name="`cell-${c.key}`" :row="r">{{ r[c.key] }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-if="!shown.length" class="dt-empty">{{ t('admin.table.empty') }}</p>
    </div>
  </div>
</template>

<style scoped>
.dt {
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-1);
}
.dt-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  padding: 14px 16px;
  border-bottom: 1px solid rgb(15 76 92 / 0.1);
}
.dt-search {
  flex: 0 1 280px;
  height: 42px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding-inline: 12px;
  border-radius: 6px;
  background: #fff;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.18);
}
.dt-search:focus-within {
  box-shadow: inset 0 0 0 2px var(--color-lagoon-600);
}
.dt-search input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 14.5px;
  color: var(--color-sea-800);
}
.dt-count {
  margin-inline-start: auto;
  font-size: 13px;
  color: rgb(15 76 92 / 0.7);
}
.dt-scroll {
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
  font-variant-numeric: tabular-nums;
}
th,
td {
  padding: 12px 16px;
  text-align: start;
  white-space: nowrap;
  border-bottom: 1px solid rgb(15 76 92 / 0.08);
}
th {
  font-size: 12.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.72);
  background: var(--color-sand-50);
}
.is-end {
  text-align: end;
}
@media (width < 64rem) {
  .is-wide {
    display: none;
  }
}
.dt-sort {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font: inherit;
  color: inherit;
}
.dt-sort:hover {
  color: var(--color-sea-800);
}
tbody tr.is-click {
  cursor: pointer;
}
tbody tr.is-click:hover,
tbody tr.is-click:focus-visible {
  background: var(--color-sand-50);
  outline: none;
}
tbody tr.is-click:focus-visible td:first-child {
  box-shadow: inset 3px 0 0 var(--color-lagoon-600);
}
tbody tr:last-child td {
  border-bottom: 0;
}
.dt-empty {
  padding: 28px 16px;
  text-align: center;
  color: rgb(15 76 92 / 0.7);
}
</style>
