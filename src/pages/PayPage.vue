<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CreditCard, Lock, XCircle } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useOrders } from '@/stores/useRequests'

/**
 * A stand-in for the payment provider's hosted page. It never asks for card details:
 * on the live platform the customer leaves the Centre's site for the provider's own page.
 */
const { t, price, locale } = useLocalized()
const route = useRoute()
const router = useRouter()
const { find, markPaid, setPayment } = useOrders()

const order = computed(() => find(String(route.params.ref)))
const failed = ref(false)

function succeed() {
  if (!order.value) return
  markPaid(order.value.ref)
  router.replace(`/${locale.value}/order/${order.value.ref}`)
}
function switchTo(method: 'cod' | 'bank') {
  if (!order.value) return
  setPayment(order.value.ref, method)
  router.replace(`/${locale.value}/order/${order.value.ref}`)
}
</script>

<template>
  <section class="container-page wrap">
    <div v-if="!order" class="panel text-center">
      <p class="h-sub">{{ t('order.notFound') }}</p>
    </div>

    <div v-else class="gateway">
      <header class="gw-head">
        <p class="gw-title">
          <Lock class="size-[18px]" aria-hidden="true" />
          {{ t('pay.gateway') }}
        </p>
        <span class="gw-sim">{{ t('pay.sim') }}</span>
      </header>

      <div class="gw-body">
        <h1 class="visually-hidden">{{ t('pay.gateway') }}</h1>
        <dl class="gw-dl">
          <div><dt>{{ t('pay.merchant') }}</dt><dd>{{ t('brand.name') }}</dd></div>
          <div><dt>{{ t('pay.order') }}</dt><dd dir="ltr">{{ order.ref }}</dd></div>
          <div class="amount"><dt>{{ t('pay.amount') }}</dt><dd>{{ price(order.total) }} {{ t('currency') }}</dd></div>
        </dl>

        <p class="gw-note">{{ t('pay.note') }}</p>

        <div v-if="failed" class="gw-fail" role="alert">
          <XCircle class="size-5 shrink-0" aria-hidden="true" />
          {{ t('pay.failed') }}
        </div>

        <div class="gw-actions">
          <button type="button" class="btn-coral" @click="succeed">
            <CreditCard class="size-5" aria-hidden="true" />
            {{ failed ? t('pay.retry') : t('pay.ok') }}
          </button>
          <button v-if="!failed" type="button" class="btn-line" @click="failed = true">{{ t('pay.fail') }}</button>
        </div>
        <div v-if="failed" class="gw-switch">
          <button type="button" class="link-more" @click="switchTo('cod')">{{ t('pay.switchCod') }}</button>
          <button type="button" class="link-more" @click="switchTo('bank')">{{ t('pay.switchBank') }}</button>
        </div>
      </div>
      <p class="gw-foot">
        <Lock class="size-3.5" aria-hidden="true" />
        {{ t('pay.secure') }} · PCI DSS
      </p>
    </div>
  </section>
</template>

<style scoped>
.wrap {
  max-width: 600px;
  padding-block: 40px 110px;
}
@media (width >= 80rem) {
  .wrap {
    padding-inline: 0;
  }
}
.gateway {
  border-radius: 16px;
  overflow: hidden;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.12),
    var(--shadow-depth-3);
}
.gw-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 16px 22px;
  background: var(--color-sea-950);
  color: #fff;
}
.gw-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 15.5px;
}
.gw-sim {
  padding: 2px 9px;
  border-radius: 4px;
  background: var(--color-ochre-500);
  color: var(--color-sea-900);
  font-size: 12.5px;
  font-weight: 700;
}
.gw-body {
  padding: 26px 22px 24px;
}
.gw-dl > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-block: 10px;
  border-bottom: 1px solid rgb(15 76 92 / 0.1);
  font-size: 15px;
}
.gw-dl dt {
  color: rgb(15 76 92 / 0.72);
}
.gw-dl dd {
  font-weight: 600;
  text-align: end;
}
.amount dd {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 22px;
}
.gw-note {
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--color-sand-50);
  font-size: 13.5px;
  line-height: 1.75;
  color: rgb(15 76 92 / 0.85);
}
.gw-fail {
  margin-top: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 8px;
  background: rgb(226 114 91 / 0.12);
  color: var(--color-coral-600);
  font-weight: 600;
  font-size: 14.5px;
}
.gw-actions {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.gw-actions > * {
  flex: 1 1 200px;
}
.gw-switch {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
}
.gw-foot {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  padding: 12px;
  border-top: 1px solid rgb(15 76 92 / 0.08);
  font-size: 12.5px;
  color: rgb(15 76 92 / 0.65);
}
</style>
