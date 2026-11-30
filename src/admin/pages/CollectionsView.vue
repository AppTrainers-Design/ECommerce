<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ExternalLink, RefreshCw } from 'lucide-vue-next'
import AdminPage from '../AdminPage.vue'
import DataTable from '../DataTable.vue'
import SideDrawer from '../SideDrawer.vue'
import StatusChip from '../StatusChip.vue'
import StatusSteps from '@/components/ui/StatusSteps.vue'
import type { Column } from '../types'
import { useLocalized } from '@/composables/useLocalized'
import { useAdmin } from '@/stores/useAdmin'
import { useCollections, COLLECTION_FLOW, type CollectionRequest, type CollectionStatus } from '@/stores/useRequests'
import { AREAS } from '@/data/details'
import { WORKSHOPS, type WorkshopKey } from '@/data/workshops'

const { t, tx, date, num, locale } = useLocalized()
const { can, role } = useAdmin()
const { collections, find, advance } = useCollections()
const manage = computed(() => can('collections.manage'))

const filter = ref<CollectionStatus | 'all'>('all')
const rows = computed(() =>
  [...collections.value]
    .filter((c) => filter.value === 'all' || c.status === filter.value)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
)
const tone = (s: CollectionStatus) => (({ received: 'new', scheduled: 'progress', collected: 'ready', processed: 'done' }) as const)[s]
const columns = computed<Column<CollectionRequest>[]>(() => [
  { key: 'ref', label: t('common.ref'), sort: (c) => c.ref },
  { key: 'kind', label: t('admin.collections.requester') },
  { key: 'materials', label: t('admin.collections.materials'), wide: true },
  { key: 'area', label: t('admin.collections.area'), wide: true },
  { key: 'date', label: t('admin.collections.when'), sort: (c) => c.date },
  { key: 'status', label: t('admin.orders.status'), sort: (c) => COLLECTION_FLOW.indexOf(c.status) },
])

const openRef = ref<string | null>(null)
const current = computed(() => (openRef.value ? find(openRef.value) : undefined))
const steps = computed(() =>
  COLLECTION_FLOW.map((s) => ({ label: t(`collection.${s}`), at: current.value?.history.find((h) => h.status === s)?.at })),
)

// the inputs each stage asks for
const slotDate = ref('')
const slotWindow = ref<CollectionRequest['window']>('morning')
const weight = ref<number>(20)
const workshop = ref<WorkshopKey>('wood')
watch(current, (c) => {
  if (!c) return
  slotDate.value = c.date
  slotWindow.value = c.window
  weight.value = c.weightKg ?? 20
  workshop.value = c.workshop ?? 'wood'
})

function act() {
  const c = current.value
  if (!c) return
  if (c.status === 'received') advance(c.ref, { date: slotDate.value, window: slotWindow.value }, role.value ?? 'operator')
  else if (c.status === 'scheduled') advance(c.ref, { weightKg: Math.max(0, Number(weight.value) || 0) }, role.value ?? 'operator')
  else if (c.status === 'collected') advance(c.ref, { workshop: workshop.value }, role.value ?? 'operator')
}
const actLabel = computed(() =>
  ({ received: t('admin.collections.schedule'), scheduled: t('admin.collections.collect'), collected: t('admin.collections.process'), processed: '' })[current.value?.status ?? 'processed'],
)
const short = (iso: string) => date(iso, { day: 'numeric', month: 'short' })
const two = (n: number) => String(n).padStart(2, '0')
const clock = (iso: string) => {
  const d = new Date(iso)
  return `${two(d.getDate())}/${two(d.getMonth() + 1)} ${two(d.getHours())}:${two(d.getMinutes())}`
}
</script>

<template>
  <AdminPage :title="t('admin.nav.collections')" :lede="t('admin.collections.lede')">
    <DataTable
      :columns="columns"
      :rows="rows"
      :row-key="(c) => c.ref"
      :text="(c) => `${c.ref} ${c.name} ${c.description}`"
      clickable
      @open="(c) => (openRef = c.ref)"
    >
      <template #filters>
        <div class="f-chips">
          <label class="f-chip"><input v-model="filter" type="radio" value="all" />{{ t('admin.table.all') }}</label>
          <label v-for="s in COLLECTION_FLOW" :key="s" class="f-chip"><input v-model="filter" type="radio" :value="s" />{{ t(`collection.${s}`) }}</label>
        </div>
      </template>
      <template #cell-ref="{ row }"><b dir="ltr">{{ row.ref }}</b></template>
      <template #cell-kind="{ row }">{{ t(`donatePage.${row.kind}`) }} · {{ row.name }}</template>
      <template #cell-materials="{ row }">{{ row.materials.map((m) => t(`materials.${m}`)).join('، ') }}</template>
      <template #cell-area="{ row }">{{ tx(AREAS[row.area]) }}</template>
      <template #cell-date="{ row }">{{ short(row.date) }} · {{ t(`donatePage.${row.window}`) }}</template>
      <template #cell-status="{ row }"><StatusChip :tone="tone(row.status)" :label="t(`collection.${row.status}`)" /></template>
    </DataTable>

    <SideDrawer :open="!!current" :title="current ? current.ref : ''" @close="openRef = null">
      <template v-if="current">
        <StatusSteps :steps="steps" :current="COLLECTION_FLOW.indexOf(current.status)" />
        <dl class="dl">
          <div><dt>{{ t('admin.collections.requester') }}</dt><dd>{{ t(`donatePage.${current.kind}`) }} · {{ current.name }} · <span dir="ltr">{{ current.phone }}</span></dd></div>
          <div><dt>{{ t('admin.collections.materials') }}</dt><dd>{{ current.materials.map((m) => t(`materials.${m}`)).join('، ') }} · {{ t(`donatePage.q${current.quantity[0].toUpperCase() + current.quantity.slice(1)}`) }}</dd></div>
          <div><dt>{{ t('donatePage.describe') }}</dt><dd>{{ current.description }} <small v-if="current.photos">· {{ t('admin.collections.photos', { n: current.photos }) }}</small></dd></div>
          <div><dt>{{ t('admin.collections.area') }}</dt><dd>{{ tx(AREAS[current.area]) }} · {{ short(current.date) }} · {{ t(`donatePage.${current.window}`) }}</dd></div>
          <div v-if="current.weightKg"><dt>{{ t('admin.collections.weight') }}</dt><dd>{{ num(current.weightKg) }}</dd></div>
          <div v-if="current.workshop"><dt>{{ t('admin.collections.workshop') }}</dt><dd>{{ tx(WORKSHOPS.find((w) => w.key === current!.workshop)!.name) }}</dd></div>
        </dl>

        <div v-if="manage && current.status !== 'processed'" class="stage f-grid">
          <div v-if="current.status === 'received'" class="f-row">
            <div class="f-field">
              <label class="f-label" for="c-date">{{ t('donatePage.date') }}</label>
              <input id="c-date" v-model="slotDate" class="f-input" type="date" />
            </div>
            <div class="f-field">
              <label class="f-label" for="c-win">{{ t('donatePage.window') }}</label>
              <select id="c-win" v-model="slotWindow" class="f-input">
                <option value="morning">{{ t('donatePage.morning') }}</option>
                <option value="afternoon">{{ t('donatePage.afternoon') }}</option>
              </select>
            </div>
          </div>
          <div v-else-if="current.status === 'scheduled'" class="f-field">
            <label class="f-label" for="c-kg">{{ t('admin.collections.weight') }}</label>
            <input id="c-kg" v-model.number="weight" class="f-input" type="number" min="0" inputmode="decimal" />
          </div>
          <div v-else class="f-field">
            <label class="f-label" for="c-ws">{{ t('admin.collections.workshop') }}</label>
            <select id="c-ws" v-model="workshop" class="f-input">
              <option v-for="w in WORKSHOPS" :key="w.key" :value="w.key">{{ tx(w.name) }}</option>
            </select>
          </div>
        </div>

        <h3 class="sync-title">{{ t('collection.syncTitle') }}</h3>
        <ul class="log">
          <li v-for="h in [...current.history].reverse()" :key="h.status">
            <RefreshCw class="size-4 shrink-0 text-lagoon-600" aria-hidden="true" />
            <span>{{ t('collection.syncStatus', { status: t(`collection.${h.status}`) }) }}</span>
            <time dir="ltr">{{ clock(h.at) }}</time>
          </li>
        </ul>

        <RouterLink :to="`/${locale}/donate/${current.ref}`" target="_blank" class="link-more mt-4">
          <ExternalLink class="size-4" aria-hidden="true" />
          {{ t('admin.orders.openPublic') }}
        </RouterLink>
      </template>

      <template #footer>
        <template v-if="current && manage">
          <button v-if="current.status !== 'processed'" type="button" class="btn-coral" @click="act">{{ actLabel }}</button>
          <span v-else class="font-semibold text-lagoon-700">{{ t('admin.orders.done') }}</span>
        </template>
        <span v-else class="text-[14px] text-sea-800/75">{{ t('admin.orders.readOnly') }}</span>
      </template>
    </SideDrawer>
  </AdminPage>
</template>

<style scoped>
.dl {
  margin-top: 22px;
  border-top: 1px solid rgb(15 76 92 / 0.1);
}
.dl > div {
  padding-block: 10px;
  border-bottom: 1px solid rgb(15 76 92 / 0.1);
}
.dl dt {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.dl dd {
  margin-top: 2px;
  font-size: 15px;
  line-height: 1.65;
}
.stage {
  margin-top: 18px;
  padding: 16px;
  border-radius: 10px;
  background: var(--color-sand-50);
}
.sync-title {
  margin-top: 22px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 15.5px;
}
.log {
  margin-top: 10px;
  display: grid;
  gap: 8px;
}
.log li {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) auto;
  gap: 10px;
  align-items: center;
  font-size: 13.5px;
}
.log time {
  font-size: 12.5px;
  color: rgb(15 76 92 / 0.7);
  font-variant-numeric: tabular-nums;
}
</style>
