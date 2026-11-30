<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { CheckCircle2 } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import StatusSteps from '@/components/ui/StatusSteps.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useOrders, ORDER_FLOW } from '@/stores/useRequests'
import { productById } from '@/data/products'
import { AREAS, detailsOf } from '@/data/details'

const { t, tx, price, locale } = useLocalized()
const route = useRoute()
const { find, advance, canCancel, cancel, requestReturn } = useOrders()
const confirming = ref(false)
const reason = ref('notAsDescribed')
const REASONS = ['notAsDescribed', 'damaged', 'changedMind']

const order = computed(() => find(String(route.params.ref)))

const labels = computed(() => {
  const ready = order.value?.fulfilment === 'delivery' ? t('order.outDelivery') : t('order.readyPickup')
  return [t('order.placed'), t('order.confirmed'), t('order.preparing'), ready, t('order.completed')]
})
const steps = computed(() =>
  ORDER_FLOW.map((s, i) => ({ label: labels.value[i], at: order.value?.history.find((h) => h.status === s)?.at })),
)
const current = computed(() => (order.value ? ORDER_FLOW.indexOf(order.value.status) : 0))
const payLabel = computed(() => {
  const o = order.value
  if (!o) return ''
  const method = t(`checkout.${o.payment}`)
  if (o.paid) return `${method} · ${t('order.paid')}`
  if (o.payment === 'card') return `${method} · ${t('order.awaitingPay')}`
  if (o.payment === 'bank') return `${method} · ${t('order.awaitingBank')}`
  return `${method} · ${t('order.unpaid')}`
})
</script>

<template>
  <section class="container-page wrap">
    <div v-if="!order" class="panel text-center">
      <p class="h-sub">{{ t('order.notFound') }}</p>
      <RouterLink :to="`/${locale}/track`" class="btn-line mt-6">{{ t('order.track') }}</RouterLink>
    </div>

    <template v-else>
      <div class="head">
        <CheckCircle2 class="size-10 text-lagoon-600" aria-hidden="true" />
        <h1 class="h-section mt-3">{{ t('order.thanks') }}</h1>
        <p class="mt-2 text-[16.5px] leading-8 text-sea-800/85">{{ t('order.thanksText') }}</p>
        <p class="mt-4"><span class="ref-code">{{ order.ref }}</span></p>
      </div>
    </template>
  </section>

  <section v-if="order" class="band bg-sand-100" aria-labelledby="status-title">
    <WaveEdge :variant="2" class="band-edge text-sand-100" />
    <div class="container-page wrap-wide pt-14 pb-24 lg:pt-16 lg:pb-28">
      <div class="panel">
        <h2 id="status-title" class="h-sub">{{ t('order.status') }}</h2>
        <StatusSteps :steps="steps" :current="current" class="mt-6" />
        <p v-if="order.cancelled" class="banner is-off">{{ t('order.cancelledNote') }}</p>
        <div v-else-if="canCancel(order)" class="after">
          <button v-if="!confirming" type="button" class="link-more text-coral-600" @click="confirming = true">{{ t('order.cancel') }}</button>
          <template v-else>
            <p class="text-[15px]">{{ t('order.cancelConfirm') }}</p>
            <button type="button" class="btn-line" @click="cancel(order.ref)">{{ t('order.cancelYes') }}</button>
            <button type="button" class="link-more" @click="confirming = false">{{ t('common.back') }}</button>
          </template>
        </div>
        <div v-if="order.status === 'completed' && !order.ret" class="after">
          <label class="f-label" for="ret-reason">{{ t('order.returnTitle') }}</label>
          <select id="ret-reason" v-model="reason" class="f-input max-w-[280px]">
            <option v-for="r in REASONS" :key="r" :value="r">{{ t(`order.reason.${r}`) }}</option>
          </select>
          <button type="button" class="btn-line" @click="requestReturn(order.ref, reason)">{{ t('order.returnAsk') }}</button>
        </div>
        <p v-if="order.ret" class="banner">{{ t('order.returnState', { status: t(`order.return.${order.ret.status}`) }) }}</p>
        <div v-if="order.status !== 'completed' && !order.cancelled" class="demo">
          <button type="button" class="btn-line" @click="advance(order.ref)">{{ t('common.demoAdvance') }}</button>
          <p class="f-hint">{{ t('common.demoAdvanceHint') }}</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="panel">
          <h2 class="h-sub">{{ t('order.items') }}</h2>
          <ul class="items">
            <li v-for="l in order.lines" :key="l.id + (l.variant ?? '')">
              <img :src="productById(l.id)?.image" alt="" />
              <span class="min-w-0">
                <RouterLink :to="`/${locale}/product/${l.id}`">{{ tx(productById(l.id)!.name) }}</RouterLink>
                <small>
                  {{ detailsOf(l.id)?.variants?.find((v) => v.key === l.variant) ? tx(detailsOf(l.id)!.variants!.find((v) => v.key === l.variant)!.label) + ' · ' : '' }}× {{ l.qty }}
                </small>
              </span>
              <b>{{ price(l.price * l.qty) }}</b>
            </li>
          </ul>
          <dl class="sum">
            <div><dt>{{ t('common.subtotal') }}</dt><dd>{{ price(order.subtotal) }}</dd></div>
            <div v-if="order.discount"><dt>{{ t('checkout.discount') }} <span dir="ltr">({{ order.promo }})</span></dt><dd>−{{ price(order.discount) }}</dd></div>
            <div><dt>{{ t('common.delivery') }}</dt><dd>{{ order.delivery ? price(order.delivery) : t('common.free') }}</dd></div>
            <div class="grand"><dt>{{ t('common.total') }}</dt><dd>{{ price(order.total) }} {{ t('currency') }}</dd></div>
          </dl>
        </div>

        <div class="panel">
          <dl class="facts">
            <div>
              <dt>{{ t('order.fulfil') }}</dt>
              <dd v-if="order.fulfilment === 'pickup'">{{ t('checkout.pickup') }}</dd>
              <dd v-else>{{ t('checkout.deliver') }} · {{ tx(AREAS[order.area ?? 0]) }}<br />{{ order.address }}</dd>
            </div>
            <div>
              <dt>{{ t('order.payment') }}</dt>
              <dd>{{ payLabel }}</dd>
            </div>
            <div>
              <dt>{{ t('checkout.you') }}</dt>
              <dd>{{ order.customer.name }} · <span dir="ltr">{{ order.customer.phone }}</span></dd>
            </div>
          </dl>
          <div v-if="order.payment === 'bank' && !order.paid" class="bank">
            <p class="font-bold">{{ t('order.bankDetails') }}</p>
            <p>{{ t('order.bankName') }}</p>
            <p>{{ t('order.iban') }}: <span dir="ltr">JO00 DEMO 0000 0000 0000 0000 0000 00</span></p>
            <p>{{ t('order.bankRef') }}</p>
          </div>
          <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <RouterLink :to="`/${locale}/market`" class="link-more">{{ t('order.continue') }}</RouterLink>
            <RouterLink :to="`/${locale}/track`" class="link-more">{{ t('order.track') }}</RouterLink>
          </div>
          <p class="f-hint mt-4">{{ t('common.demoSaved') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wrap {
  max-width: 980px;
  padding-block: 34px 64px;
}
.wrap-wide {
  max-width: 980px;
}
@media (width >= 80rem) {
  .wrap,
  .wrap-wide {
    padding-inline: 0;
  }
}
.demo {
  margin-top: 26px;
  padding-top: 18px;
  border-top: 1px dashed rgb(15 76 92 / 0.25);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
}
.after {
  margin-top: 18px;
  padding-top: 14px;
  border-top: 1px solid rgb(15 76 92 / 0.12);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
}
.banner {
  margin-top: 16px;
  padding: 12px 14px;
  border-radius: 8px;
  background: var(--color-sand-100);
  font-weight: 600;
  font-size: 15px;
}
.banner.is-off {
  background: rgb(226 114 91 / 0.12);
  color: var(--color-coral-600);
}
.grid-2 {
  margin-top: 24px;
  display: grid;
  gap: 24px;
}
@media (width >= 48rem) {
  .grid-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.items {
  margin-top: 14px;
  display: grid;
  gap: 12px;
}
.items li {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
}
.items img {
  width: 48px;
  height: 58px;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
}
.items a {
  display: block;
  font-weight: 600;
  color: var(--color-sea-800);
  text-decoration: none;
}
.items small {
  font-size: 13px;
  color: rgb(15 76 92 / 0.72);
}
.sum {
  margin-top: 16px;
  border-top: 1px solid rgb(15 76 92 / 0.12);
}
.sum > div {
  display: flex;
  justify-content: space-between;
  padding-block: 8px;
  font-size: 15px;
}
.grand dt,
.grand dd {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
}
.facts > div {
  padding-block: 10px;
  border-bottom: 1px solid rgb(15 76 92 / 0.12);
}
.facts dt {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.facts dd {
  margin-top: 2px;
  font-size: 15px;
  line-height: 1.7;
}
.bank {
  margin-top: 16px;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--color-sand-50);
  display: grid;
  gap: 4px;
  font-size: 14px;
}
</style>
