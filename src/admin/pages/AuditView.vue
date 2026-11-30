<script setup lang="ts">
import { computed, ref } from 'vue'
import AdminPage from '../AdminPage.vue'
import DataTable from '../DataTable.vue'
import StatusChip from '../StatusChip.vue'
import type { Column } from '../types'
import { useLocalized } from '@/composables/useLocalized'
import { useAudit, type Actor, type AuditEntry } from '@/stores/useAudit'

const { t } = useLocalized()
const { entries } = useAudit()

const ACTORS: (Actor | 'all')[] = ['all', 'super', 'operator', 'vendor', 'public', 'system']
const who = ref<Actor | 'all'>('all')
const rows = computed(() =>
  entries.value
    .map((e, i) => ({ ...e, i }))
    .filter((e) => who.value === 'all' || e.actor === who.value)
    .reverse(),
)
const columns = computed<Column<AuditEntry & { i: number }>[]>(() => [
  { key: 'at', label: t('admin.audit.time'), sort: (e) => e.at },
  { key: 'actor', label: t('admin.audit.actor') },
  { key: 'action', label: t('admin.audit.action') },
  { key: 'target', label: t('admin.audit.target') },
])
const tone = (a: Actor) => (({ super: 'new', operator: 'progress', vendor: 'done', public: 'off', system: 'ready' }) as const)[a]
const two = (n: number) => String(n).padStart(2, '0')
const stamp = (iso: string) => {
  const d = new Date(iso)
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`
}
</script>

<template>
  <AdminPage :title="t('admin.nav.audit')" :lede="t('admin.audit.lede')">
    <DataTable
      :columns="columns"
      :rows="rows"
      :row-key="(e) => String(e.i)"
      :text="(e) => `${t(`admin.audit.actions.${e.action}`)} ${e.target} ${e.detail ?? ''}`"
    >
      <template #filters>
        <div class="f-chips">
          <label v-for="a in ACTORS" :key="a" class="f-chip">
            <input v-model="who" type="radio" :value="a" />
            {{ a === 'all' ? t('admin.table.all') : t(`admin.audit.actors.${a}`) }}
          </label>
        </div>
      </template>
      <template #cell-at="{ row }"><span dir="ltr" class="tabular-nums">{{ stamp(row.at) }}</span></template>
      <template #cell-actor="{ row }"><StatusChip :tone="tone(row.actor)" :label="t(`admin.audit.actors.${row.actor}`)" /></template>
      <template #cell-action="{ row }">
        {{ t(`admin.audit.actions.${row.action}`) }}
        <small v-if="row.detail" class="text-sea-800/65"> · {{ row.detail }}</small>
      </template>
      <template #cell-target="{ row }"><span dir="ltr">{{ row.target }}</span></template>
    </DataTable>
  </AdminPage>
</template>
