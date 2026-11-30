<script setup lang="ts">
import { computed, ref } from 'vue'
import { ExternalLink } from 'lucide-vue-next'
import AdminPage from '../AdminPage.vue'
import DataTable from '../DataTable.vue'
import SideDrawer from '../SideDrawer.vue'
import StatusChip from '../StatusChip.vue'
import StatusSteps from '@/components/ui/StatusSteps.vue'
import type { Column } from '../types'
import { useLocalized } from '@/composables/useLocalized'
import { useAdmin, VENDOR_PRODUCTS } from '@/stores/useAdmin'
import { useOrders, ORDER_FLOW, type Order, type OrderStatus } from '@/stores/useRequests'
import { productById } from '@/data/products'
import { AREAS } from '@/data/details'

const { t, tx, price, date, locale } = useLocalized()
const { role, can } = useAdmin()
const { orders, find, advance, markPaid, canCancel, cancel, decideReturn } = useOrders()

const isVendor = computed(() => role.value === 'vendor')
const manage = computed(() => can('orders.manage'))
const rows = computed(() =>
  [...orders.value]
    .filter((o) => !isVendor.value || o.lines.some((l) => VENDOR_PRODUCTS.includes(l.id)))
    .filter((o) =>
      filter.value === 'all' ? true : filter.value === 'cancelled' ? !!o.cancelled : filter.value === 'returns' ? !!o.ret : !o.cancelled && o.status === filter.value,
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
)

const filter = ref<OrderStatus | 'all' | 'cancelled' | 'returns'>('all')
const label = (s: OrderStatus, o?: Order) => (s === 'ready' ? (o?.fulfilment === 'delivery' ? t('order.outDelivery') : t('order.readyPickup')) : t(`order.${s}`))
const tone = (s: OrderStatus) => (({ placed: 'new', confirmed: 'progress', preparing: 'progress', ready: 'ready', completed: 'done' }) as const)[s]

const columns = computed<Column<Order>[]>(() => [
  { key: 'ref', label: t('admin.orders.ref'), sort: (o) => o.ref },
  { key: 'createdAt', label: t('admin.orders.date'), sort: (o) => o.createdAt },
  { key: 'customer', label: t('admin.orders.customer'), wide: true },
  { key: 'items', label: t('admin.orders.items'), sort: (o) => o.lines.reduce((s, l) => s + l.qty, 0), wide: true },
  { key: 'total', label: t('admin.orders.total'), sort: (o) => o.total, align: 'end' },
  { key: 'payment', label: t('admin.orders.payment') },
  { key: 'status', label: t('admin.orders.status'), sort: (o) => ORDER_FLOW.indexOf(o.status) },
])

const openRef = ref<string | null>(null)
const current = computed(() => (openRef.value ? find(openRef.value) : undefined))
const nextStatus = computed(() => (current.value ? ORDER_FLOW[ORDER_FLOW.indexOf(current.value.status) + 1] : undefined))
const steps = computed(() =>
  ORDER_FLOW.map((s) => ({ label: label(s, current.value), at: current.value?.history.find((h) => h.status === s)?.at })),
)
const short = (iso: string) => date(iso.slice(0, 10), { day: 'numeric', month: 'short' })
</script>

<template>
  <AdminPage :title="t('admin.nav.orders')" :lede="isVendor ? t('admin.orders.vendorNote') : t('admin.orders.lede')">
    <DataTable
      :columns="columns"
      :rows="rows"
      :row-key="(o) => o.ref"
      :text="(o) => `${o.ref} ${o.customer.name} ${o.customer.phone}`"
      clickable
      @open="(o) => (openRef = o.ref)"
    >
      <template #filters>
        <div class="f-chips">
          <label class="f-chip"><input v-model="filter" type="radio" value="all" />{{ t('admin.table.all') }}</label>
          <label v-for="s in ORDER_FLOW" :key="s" class="f-chip"><input v-model="filter" type="radio" :value="s" />{{ label(s) }}</label>
          <label class="f-chip"><input v-model="filter" type="radio" value="cancelled" />{{ t('admin.orders.cancelled') }}</label>
          <label class="f-chip"><input v-model="filter" type="radio" value="returns" />{{ t('admin.orders.returns') }}</label>
        </div>
      </template>
      <template #cell-ref="{ row }"><b dir="ltr">{{ row.ref }}</b></template>
      <template #cell-createdAt="{ row }">{{ short(row.createdAt) }}</template>
      <template #cell-customer="{ row }">{{ row.customer.name }}</template>
      <template #cell-items="{ row }">{{ row.lines.reduce((s, l) => s + l.qty, 0) }}</template>
      <template #cell-total="{ row }">{{ price(row.total) }}</template>
      <template #cell-payment="{ row }">
        {{ t(`checkout.${row.payment}`) }} ·
        <span :class="row.paid ? 'text-lagoon-700' : 'text-ochre-700'">{{ row.paid ? t('admin.orders.paid') : t('admin.orders.unpaid') }}</span>
      </template>
      <template #cell-status="{ row }">
        <StatusChip v-if="row.cancelled" tone="off" :label="t('admin.orders.cancelled')" />
        <StatusChip v-else-if="row.ret?.status === 'requested'" tone="warn" :label="t('admin.orders.returnRequested')" />
        <StatusChip v-else :tone="tone(row.status)" :label="label(row.status, row)" />
      </template>
    </DataTable>

    <SideDrawer :open="!!current" :title="current ? current.ref : ''" @close="openRef = null">
      <template v-if="current">
        <StatusSteps :steps="steps" :current="ORDER_FLOW.indexOf(current.status)" />

        <dl class="dl">
          <div><dt>{{ t('admin.orders.customer') }}</dt><dd>{{ current.customer.name }} · <span dir="ltr">{{ current.customer.phone }}</span></dd></div>
          <div>
            <dt>{{ t('admin.orders.fulfil') }}</dt>
            <dd v-if="current.fulfilment === 'pickup'">{{ t('checkout.pickup') }}</dd>
            <dd v-else>{{ t('checkout.deliver') }} · {{ tx(AREAS[current.area ?? 0]) }}<br />{{ current.address }}</dd>
          </div>
          <div>
            <dt>{{ t('admin.orders.payment') }}</dt>
            <dd>{{ t(`checkout.${current.payment}`) }} · {{ current.paid ? t('admin.orders.paid') : t('admin.orders.unpaid') }}</dd>
          </div>
        </dl>

        <p v-if="current.cancelled" class="note is-off">{{ t('admin.orders.cancelled') }}</p>
        <p v-if="current.ret" class="note">
          {{ t('admin.orders.returnLine', { reason: t(`order.reason.${current.ret.reason}`), status: t(`order.return.${current.ret.status}`) }) }}
        </p>
        <ul class="items">
          <li v-for="l in current.lines" :key="l.id + (l.variant ?? '')" :class="{ 'is-dim': isVendor && !VENDOR_PRODUCTS.includes(l.id) }">
            <img :src="productById(l.id)?.image" alt="" />
            <span class="min-w-0">{{ tx(productById(l.id)!.name) }} <small>× {{ l.qty }}</small></span>
            <b>{{ price(l.price * l.qty) }}</b>
          </li>
        </ul>
        <p class="total">{{ t('common.total') }}: <b>{{ price(current.total) }} {{ t('currency') }}</b></p>

        <RouterLink :to="`/${locale}/order/${current.ref}`" target="_blank" class="link-more mt-4">
          <ExternalLink class="size-4" aria-hidden="true" />
          {{ t('admin.orders.openPublic') }}
        </RouterLink>
      </template>

      <template #footer>
        <template v-if="current && manage && current.ret?.status === 'requested'">
          <button type="button" class="btn-coral" @click="decideReturn(current.ref, 'approved')">{{ t('admin.orders.approveReturn') }}</button>
          <button type="button" class="btn-line" @click="decideReturn(current.ref, 'rejected')">{{ t('admin.orders.rejectReturn') }}</button>
        </template>
        <template v-else-if="current && manage && current.cancelled">
          <span class="text-[14px] text-sea-800/75">{{ t('admin.orders.cancelled') }}</span>
        </template>
        <template v-else-if="current && manage">
          <button v-if="nextStatus" type="button" class="btn-coral" @click="advance(current.ref)">
            {{ t('admin.orders.next', { status: label(nextStatus, current) }) }}
          </button>
          <span v-else class="font-semibold text-lagoon-700">{{ t('admin.orders.done') }}</span>
          <button v-if="!current.paid && current.payment !== 'card'" type="button" class="btn-line" @click="markPaid(current.ref, 'operator')">
            {{ t('admin.orders.markPaid') }}
          </button>
          <button v-if="canCancel(current)" type="button" class="cancel" @click="cancel(current.ref, 'operator')">{{ t('admin.orders.cancel') }}</button>
        </template>
        <span v-else class="text-[14px] text-sea-800/75">{{ t('admin.orders.readOnly') }}</span>
      </template>
    </SideDrawer>
  </AdminPage>
</template>

<style scoped>
.note {
  margin-top: 16px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--color-sand-100);
  font-size: 14.5px;
  font-weight: 600;
}
.note.is-off {
  background: rgb(226 114 91 / 0.12);
  color: var(--color-coral-600);
}
.cancel {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-coral-600);
}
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
.items {
  margin-top: 16px;
  display: grid;
  gap: 10px;
}
.items li {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  font-size: 14.5px;
}
.items li.is-dim {
  opacity: 0.45;
}
.items img {
  width: 44px;
  height: 52px;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
}
.items small {
  color: rgb(15 76 92 / 0.7);
}
.total {
  margin-top: 12px;
  text-align: end;
  font-size: 15px;
}
</style>
