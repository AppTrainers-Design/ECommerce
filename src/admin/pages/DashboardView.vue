<script setup lang="ts">
import { computed } from 'vue'
import { AlertTriangle, ArrowRight } from 'lucide-vue-next'
import AdminPage from '../AdminPage.vue'
import BarChart from '../BarChart.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useAdmin, VENDOR_PRODUCTS } from '@/stores/useAdmin'
import { useAudit } from '@/stores/useAudit'
import { useBookings, useCollections, useOrders, ORDER_FLOW } from '@/stores/useRequests'
import { useCart } from '@/stores/useCart'
import { PRODUCTS, productById } from '@/data/products'
import { CATEGORIES } from '@/data/categories'
import { TOTAL_DIVERTED } from '@/data/impact'

const { t, tx, price, num, locale } = useLocalized()
const { role, can } = useAdmin()
const { orders } = useOrders()
const { collections } = useCollections()
const { bookings } = useBookings()
const { entries } = useAudit()
const { available } = useCart()

const isVendor = computed(() => role.value === 'vendor')
const mine = (id: string) => !isVendor.value || VENDOR_PRODUCTS.includes(id)

// what each order contributes, limited to the vendor's own lines for a vendor
const lineTotal = (o: (typeof orders.value)[number]) => o.lines.filter((l) => mine(l.id)).reduce((s, l) => s + l.price * l.qty, 0)

const sales = computed(() => orders.value.reduce((s, o) => s + (isVendor.value ? lineTotal(o) : o.total), 0))
const units = computed(() => orders.value.reduce((s, o) => s + o.lines.filter((l) => mine(l.id)).reduce((x, l) => x + l.qty, 0), 0))
const openOrders = computed(() => orders.value.filter((o) => o.status !== 'completed').length)
const waitingCollections = computed(() => collections.value.filter((c) => c.status === 'received'))
const waitingBookings = computed(() => bookings.value.filter((b) => (b.status ?? 'pending') === 'pending'))
const lowStock = computed(() =>
  PRODUCTS.filter((p) => mine(p.id)).filter((p) => available(p.id) === 0 || (p.stock > 1 && available(p.id) <= 2)),
)

const statusLabel = (s: string) => (s === 'ready' ? t('order.readyPickup') : t(`order.${s}`))
const byStatus = computed(() =>
  ORDER_FLOW.map((s) => {
    const n = orders.value.filter((o) => o.status === s && (!isVendor.value || o.lines.some((l) => mine(l.id)))).length
    return { label: statusLabel(s), value: n, display: num(n) }
  }),
)
const byCategory = computed(() =>
  CATEGORIES.map((c) => {
    const v = orders.value.reduce(
      (s, o) => s + o.lines.filter((l) => mine(l.id) && productById(l.id)?.category === c.key).reduce((x, l) => x + l.price * l.qty, 0),
      0,
    )
    return { label: tx(c.name), value: v, display: price(v) }
  }).filter((r) => !isVendor.value || r.value > 0),
)

const alerts = computed(() => {
  const list: { text: string; to: string }[] = []
  for (const p of lowStock.value)
    list.push({
      text: available(p.id) === 0 ? t('admin.dash.alertOut', { name: tx(p.name) }) : t('admin.dash.alertLow', { name: tx(p.name), n: available(p.id) }),
      to: `/${locale.value}/admin/products`,
    })
  if (!isVendor.value) {
    for (const o of orders.value.filter((o) => o.payment === 'bank' && !o.paid)) list.push({ text: t('admin.dash.alertBank', { ref: o.ref }), to: `/${locale.value}/admin/orders` })
    for (const c of waitingCollections.value) list.push({ text: t('admin.dash.alertCollection', { ref: c.ref }), to: `/${locale.value}/admin/collections` })
    for (const b of waitingBookings.value) list.push({ text: t('admin.dash.alertBooking', { ref: b.ref }), to: `/${locale.value}/admin/bookings` })
  }
  return list
})

const recent = computed(() => [...entries.value].reverse().slice(0, 6))
const two = (n: number) => String(n).padStart(2, '0')
const when = (iso: string) => {
  const d = new Date(iso)
  return `${two(d.getDate())}/${two(d.getMonth() + 1)} · ${two(d.getHours())}:${two(d.getMinutes())}`
}
</script>

<template>
  <AdminPage :title="t('admin.nav.dashboard')" :lede="isVendor ? t('admin.dash.vendorLede') : t('admin.dash.lede')">
    <dl class="kpis">
      <div class="kpi">
        <dt>{{ isVendor ? t('admin.dash.vendorSales') : t('admin.dash.sales') }}</dt>
        <dd>{{ price(sales) }} <small>{{ t('currency') }}</small></dd>
      </div>
      <template v-if="isVendor">
        <div class="kpi">
          <dt>{{ t('admin.dash.vendorUnits') }}</dt>
          <dd>{{ num(units) }}</dd>
        </div>
        <div class="kpi">
          <dt>{{ t('admin.dash.vendorProducts') }}</dt>
          <dd>{{ num(VENDOR_PRODUCTS.length) }}</dd>
        </div>
      </template>
      <template v-else>
        <div class="kpi">
          <dt>{{ t('admin.dash.openOrders') }}</dt>
          <dd>{{ num(openOrders) }}</dd>
        </div>
        <div class="kpi">
          <dt>{{ t('admin.dash.pendingCollections') }}</dt>
          <dd>{{ num(waitingCollections.length) }}</dd>
        </div>
        <div class="kpi">
          <dt>{{ t('admin.dash.bookings') }}</dt>
          <dd>{{ num(waitingBookings.length) }}</dd>
        </div>
        <div class="kpi">
          <dt>{{ t('admin.dash.diverted') }}</dt>
          <dd>{{ num(TOTAL_DIVERTED, 1) }} <small>{{ t('units.t') }}</small></dd>
        </div>
      </template>
      <div class="kpi">
        <dt>{{ t('admin.dash.lowStock') }}</dt>
        <dd :class="{ 'is-warn': lowStock.length }">{{ num(lowStock.length) }}</dd>
      </div>
    </dl>

    <div class="grid-2">
      <BarChart :title="t('admin.dash.byStatus')" :rows="byStatus" />
      <BarChart :title="t('admin.dash.byCategory')" :rows="byCategory" />
    </div>

    <div class="grid-2">
      <section class="box" aria-labelledby="alerts-title">
        <h2 id="alerts-title" class="box-title">{{ t('admin.dash.alerts') }}</h2>
        <ul v-if="alerts.length" class="alerts">
          <li v-for="(a, i) in alerts" :key="i">
            <AlertTriangle class="size-[18px] shrink-0 text-ochre-700" aria-hidden="true" />
            <RouterLink :to="a.to">{{ a.text }}</RouterLink>
          </li>
        </ul>
        <p v-else class="muted">{{ t('admin.dash.noAlerts') }}</p>
      </section>

      <section v-if="can('audit')" class="box" aria-labelledby="act-title">
        <div class="flex items-center justify-between gap-3">
          <h2 id="act-title" class="box-title">{{ t('admin.dash.activity') }}</h2>
          <RouterLink :to="`/${locale}/admin/audit`" class="link-more text-[14px]">
            {{ t('admin.dash.all') }}
            <ArrowRight class="size-4 rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
        </div>
        <ol class="activity">
          <li v-for="(e, i) in recent" :key="i">
            <time dir="ltr">{{ when(e.at) }}</time>
            <span>
              <b>{{ t(`admin.audit.actions.${e.action}`) }}</b>
              <small> · {{ t(`admin.audit.actors.${e.actor}`) }}<template v-if="e.target"> · <span dir="ltr">{{ e.target }}</span></template></small>
            </span>
          </li>
        </ol>
      </section>
    </div>

    <p class="muted mt-6 text-[13px]">{{ t('admin.dash.sample') }}</p>
  </AdminPage>
</template>

<style scoped>
.kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
@media (width >= 64rem) {
  .kpis {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (width >= 90rem) {
  .kpis {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}
.kpi {
  padding: 16px 18px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-1);
}
.kpi dt {
  font-size: 13px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.75);
}
.kpi dd {
  margin-top: 6px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 26px;
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
}
.kpi dd small {
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
}
.kpi dd.is-warn {
  color: var(--color-ochre-700);
}
.grid-2 {
  margin-top: 18px;
  display: grid;
  gap: 18px;
}
@media (width >= 64rem) {
  .grid-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.box {
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-1);
}
.box-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16.5px;
}
.alerts {
  margin-top: 12px;
  display: grid;
  gap: 8px;
}
.alerts li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14.5px;
}
.alerts a {
  color: var(--color-sea-800);
  text-decoration: underline;
  text-decoration-color: rgb(15 76 92 / 0.25);
}
.activity {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}
.activity li {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 12px;
  font-size: 14px;
}
.activity time {
  font-size: 13px;
  color: rgb(15 76 92 / 0.7);
  font-variant-numeric: tabular-nums;
}
.activity b {
  font-weight: 600;
}
.activity small {
  font-size: 13px;
  color: rgb(15 76 92 / 0.72);
}
.muted {
  margin-top: 12px;
  color: rgb(15 76 92 / 0.7);
}
</style>
