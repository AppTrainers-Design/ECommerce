<script setup lang="ts">
import { computed, ref } from 'vue'
import AdminPage from '../AdminPage.vue'
import DataTable from '../DataTable.vue'
import StatusChip from '../StatusChip.vue'
import type { Column } from '../types'
import { useLocalized } from '@/composables/useLocalized'
import { useAdmin } from '@/stores/useAdmin'
import { useBookings, useRegistrations, type Booking, type Registration } from '@/stores/useRequests'
import { FACILITIES } from '@/data/facilities'
import { EVENTS } from '@/data/events'

const { t, tx, date } = useLocalized()
const { can, role } = useAdmin()
const { bookings, decide } = useBookings()
const { registrations } = useRegistrations()
const manage = computed(() => can('bookings.manage'))
const tab = ref<'facilities' | 'events'>('facilities')

const facilityName = (k: string) => tx(FACILITIES.find((f) => f.key === k)!.name)
const short = (iso: string) => date(iso.slice(0, 10), { day: 'numeric', month: 'short', year: 'numeric' })
const tone = (s?: Booking['status']) => (({ pending: 'new', confirmed: 'ready', declined: 'off' }) as const)[s ?? 'pending']

const bookingRows = computed(() => [...bookings.value].sort((a, b) => b.at.localeCompare(a.at)))
const bookingCols = computed<Column<Booking>[]>(() => [
  { key: 'ref', label: t('common.ref'), sort: (b) => b.ref },
  { key: 'facility', label: t('admin.bookings.facility') },
  { key: 'date', label: t('admin.bookings.date'), sort: (b) => b.date },
  { key: 'people', label: t('admin.bookings.people'), align: 'end' },
  { key: 'purpose', label: t('admin.bookings.purpose'), wide: true },
  { key: 'status', label: t('admin.orders.status') },
  { key: 'actions', label: '' },
])
const regRows = computed(() => [...registrations.value].sort((a, b) => b.at.localeCompare(a.at)))
const regCols = computed<Column<Registration>[]>(() => [
  { key: 'ref', label: t('common.ref'), sort: (r) => r.ref },
  { key: 'event', label: t('admin.bookings.event') },
  { key: 'name', label: t('admin.bookings.requester') },
  { key: 'people', label: t('admin.bookings.people'), align: 'end' },
  { key: 'at', label: t('admin.bookings.registered'), sort: (r) => r.at },
])
</script>

<template>
  <AdminPage :title="t('admin.nav.bookings')" :lede="t('admin.bookings.lede')">
    <div class="f-chips mb-4" role="tablist">
      <label class="f-chip"><input v-model="tab" type="radio" value="facilities" />{{ t('admin.bookings.tabFacilities') }}</label>
      <label class="f-chip"><input v-model="tab" type="radio" value="events" />{{ t('admin.bookings.tabEvents') }}</label>
    </div>

    <DataTable v-if="tab === 'facilities'" :columns="bookingCols" :rows="bookingRows" :row-key="(b) => b.ref" :text="(b) => `${b.ref} ${b.name} ${b.purpose}`">
      <template #cell-ref="{ row }"><b dir="ltr">{{ row.ref }}</b></template>
      <template #cell-facility="{ row }">{{ facilityName(row.facility) }}</template>
      <template #cell-date="{ row }">{{ short(row.date) }} · {{ row.slot === 'morning' ? t('facilitiesPage.slotMorning') : t('facilitiesPage.slotNoon') }}</template>
      <template #cell-purpose="{ row }">{{ row.purpose }} · {{ row.name }}</template>
      <template #cell-status="{ row }"><StatusChip :tone="tone(row.status)" :label="t(`admin.bookings.${row.status ?? 'pending'}`)" /></template>
      <template #cell-actions="{ row }">
        <span v-if="manage && (row.status ?? 'pending') === 'pending'" class="acts">
          <button type="button" class="mini is-ok" @click="decide(row.ref, 'confirmed', role ?? 'operator')">{{ t('admin.bookings.confirm') }}</button>
          <button type="button" class="mini" @click="decide(row.ref, 'declined', role ?? 'operator')">{{ t('admin.bookings.decline') }}</button>
        </span>
      </template>
    </DataTable>

    <DataTable v-else :columns="regCols" :rows="regRows" :row-key="(r) => r.ref" :text="(r) => `${r.ref} ${r.name}`">
      <template #cell-ref="{ row }"><b dir="ltr">{{ row.ref }}</b></template>
      <template #cell-event="{ row }">{{ tx(EVENTS.find((e) => e.id === row.eventId)?.title ?? { ar: row.eventId, en: row.eventId }) }}</template>
      <template #cell-at="{ row }">{{ short(row.at) }}</template>
    </DataTable>
  </AdminPage>
</template>

<style scoped>
.acts {
  display: inline-flex;
  gap: 6px;
}
.mini {
  padding: 5px 12px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.25);
  font-size: 13px;
  font-weight: 700;
}
.mini.is-ok {
  background: var(--color-sea-800);
  color: #fff;
  box-shadow: none;
}
.mini:hover {
  filter: brightness(1.08);
}
</style>
