<script setup lang="ts">
import { computed, ref } from 'vue'
import { Download } from 'lucide-vue-next'
import AdminPage from '../AdminPage.vue'
import BarChart from '../BarChart.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useVendors } from '@/stores/useAdmin'
import { useBookings, useCollections, useOrders, useRegistrations } from '@/stores/useRequests'
import { useCart } from '@/stores/useCart'
import { PRODUCTS, productById } from '@/data/products'
import { CATEGORIES } from '@/data/categories'
import { AREAS } from '@/data/details'
import { EVENTS } from '@/data/events'

/** Searchable, exportable operational reports (RFP 3.8, F19), plus website activity. */
const { t, tx, price, num, date } = useLocalized()
const { orders } = useOrders()
const { collections } = useCollections()
const { registrations } = useRegistrations()
const { bookings } = useBookings()
const { allApps, statusOf } = useVendors()
const { available, soldOf } = useCart()

type Key = 'sales' | 'orders' | 'inventory' | 'collections' | 'registrations' | 'vendors' | 'web'
const KEYS: Key[] = ['sales', 'orders', 'inventory', 'collections', 'registrations', 'vendors', 'web']
const report = ref<Key>('sales')

/** Website activity for the last 30 days (sample analytics; the live platform reads the approved analytics tool). */
const WEB = [
  { key: 'home', views: 8420, visitors: 5110 },
  { key: 'market', views: 6930, visitors: 3870 },
  { key: 'product', views: 5210, visitors: 2940 },
  { key: 'donate', views: 1880, visitors: 1320 },
  { key: 'training', views: 1460, visitors: 990 },
  { key: 'workshops', views: 1240, visitors: 860 },
  { key: 'media', views: 1105, visitors: 790 },
  { key: 'impact', views: 970, visitors: 702 },
]

const table = computed<{ head: string[]; rows: (string | number)[][] }>(() => {
  const d = (iso: string) => date(iso.slice(0, 10), { day: 'numeric', month: 'short', year: 'numeric' })
  switch (report.value) {
    case 'sales': {
      const rows = PRODUCTS.map((p) => {
        const lines = orders.value.filter((o) => !o.cancelled).flatMap((o) => o.lines.filter((l) => l.id === p.id))
        const units = lines.reduce((s, l) => s + l.qty, 0)
        const revenue = lines.reduce((s, l) => s + l.qty * l.price, 0)
        return [tx(p.name), tx(CATEGORIES.find((c) => c.key === p.category)!.name), units, price(revenue)]
      })
      return { head: [t('admin.products.product'), t('admin.reports.category'), t('admin.reports.units'), t('admin.reports.revenue')], rows }
    }
    case 'orders':
      return {
        head: [t('admin.orders.ref'), t('admin.orders.date'), t('admin.orders.customer'), t('admin.orders.total'), t('admin.orders.payment'), t('admin.orders.status')],
        rows: orders.value.map((o) => [o.ref, d(o.createdAt), o.customer.name, price(o.total), t(`checkout.${o.payment}`), o.cancelled ? t('admin.orders.cancelled') : t(o.status === 'ready' ? 'order.readyPickup' : `order.${o.status}`)]),
      }
    case 'inventory':
      return {
        head: [t('admin.products.product'), t('admin.reports.stock'), t('admin.reports.sold'), t('admin.products.status')],
        rows: PRODUCTS.map((p) => [tx(p.name), available(p.id), soldOf(p.id), available(p.id) === 0 ? t('admin.products.out') : p.stock > 1 && available(p.id) <= 2 ? t('admin.products.low') : t('admin.products.ok')]),
      }
    case 'collections':
      return {
        head: [t('common.ref'), t('admin.collections.requester'), t('admin.collections.materials'), t('admin.collections.area'), t('admin.reports.weight'), t('admin.orders.status')],
        rows: collections.value.map((c) => [c.ref, t(`donatePage.${c.kind}`), c.materials.map((m) => t(`materials.${m}`)).join(' / '), tx(AREAS[c.area]), c.weightKg ?? '', t(`collection.${c.status}`)]),
      }
    case 'registrations':
      return {
        head: [t('common.ref'), t('admin.bookings.event'), t('admin.bookings.requester'), t('admin.bookings.people')],
        rows: [
          ...registrations.value.map((r) => [r.ref, tx(EVENTS.find((e) => e.id === r.eventId)?.title ?? { ar: r.eventId, en: r.eventId }), r.name, r.people]),
          ...bookings.value.map((b) => [b.ref, t('admin.reports.booking', { date: d(b.date) }), b.name, b.people]),
        ],
      }
    case 'vendors':
      return {
        head: [t('admin.products.vendor'), t('admin.vendors.craft'), t('admin.vendors.products'), t('admin.orders.status')],
        rows: allApps.value.map((v) => [tx(v.name), tx(v.craft), v.products, t(`admin.vendors.${statusOf(v.key)}`)]),
      }
    case 'web':
      return {
        head: [t('admin.reports.section'), t('admin.reports.views'), t('admin.reports.visitors')],
        rows: WEB.map((w) => [t(`admin.reports.web.${w.key}`), num(w.views), num(w.visitors)]),
      }
  }
  return { head: [], rows: [] }
})

const webChart = computed(() => WEB.map((w) => ({ label: t(`admin.reports.web.${w.key}`), value: w.views, display: num(w.views) })))
const revenue = computed(() => orders.value.filter((o) => !o.cancelled).reduce((s, o) => s + o.total, 0))

/** CSV with a byte-order mark, so Arabic opens correctly in Excel. */
function exportCsv() {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
  const csv = [table.value.head, ...table.value.rows].map((r) => r.map(esc).join(',')).join('\r\n')
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `ccec-${report.value}-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(a.href)
}
</script>

<template>
  <AdminPage :title="t('admin.nav.reports')" :lede="t('admin.reports.lede')">
    <template #actions>
      <button type="button" class="btn-coral h-11 text-[16px]" @click="exportCsv">
        <Download class="size-5" aria-hidden="true" />
        {{ t('admin.reports.export') }}
      </button>
    </template>

    <div class="f-chips mb-4" role="group" :aria-label="t('admin.reports.pick')">
      <label v-for="k in KEYS" :key="k" class="f-chip"><input v-model="report" type="radio" :value="k" />{{ t(`admin.reports.r.${k}`) }}</label>
    </div>

    <p v-if="report === 'sales'" class="sum">{{ t('admin.reports.totalRevenue', { total: price(revenue) }) }} {{ t('currency') }}</p>
    <BarChart v-if="report === 'web'" :title="t('admin.reports.webTitle')" :rows="webChart" class="mb-4" />

    <div class="wrap">
      <table>
        <thead>
          <tr><th v-for="h in table.head" :key="h" scope="col">{{ h }}</th></tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in table.rows" :key="i">
            <td v-for="(c, j) in r" :key="j">{{ c }}</td>
          </tr>
        </tbody>
      </table>
      <p v-if="!table.rows.length" class="p-6 text-center text-sea-800/70">{{ t('admin.table.empty') }}</p>
    </div>
    <p v-if="report === 'web'" class="mt-3 text-[13px] text-sea-800/70">{{ t('admin.reports.webNote') }}</p>
  </AdminPage>
</template>

<style scoped>
.sum {
  margin-bottom: 12px;
  font-weight: 700;
}
.wrap {
  overflow-x: auto;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-1);
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
  font-variant-numeric: tabular-nums;
}
th,
td {
  padding: 11px 14px;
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
</style>
