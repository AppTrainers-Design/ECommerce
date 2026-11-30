<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Lock } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCart } from '@/stores/useCart'
import { useOrders, type Order } from '@/stores/useRequests'
import { productById } from '@/data/products'
import { AREAS, DELIVERY_FEE, detailsOf } from '@/data/details'
import { useAccount } from '@/stores/useAccount'
import { usePromotions, type Promo } from '@/stores/usePromotions'

const { t, tx, price, locale } = useLocalized()
const router = useRouter()
const cart = useCart()
const { place } = useOrders()

const { signedIn, profile } = useAccount()
const me = signedIn.value ? profile.value : undefined
const form = reactive({
  name: me?.name ?? '',
  phone: me?.phone ?? '',
  email: me?.email ?? '',
  fulfilment: 'pickup' as Order['fulfilment'],
  area: me?.area ?? 0,
  address: '',
  payment: 'card' as Order['payment'],
})
const errors = reactive<Record<string, string>>({})
const root = ref<HTMLFormElement | null>(null)

const delivery = computed(() => (form.fulfilment === 'delivery' ? DELIVERY_FEE : 0))

// promotions: an active code takes its percentage off the subtotal
const { find: findPromo } = usePromotions()
const code = ref('')
const promo = ref<Promo | null>(null)
const codeErr = ref(false)
function applyCode() {
  const p = findPromo(code.value)
  promo.value = p ?? null
  codeErr.value = !p
}
const discount = computed(() => (promo.value ? Math.round(cart.subtotal.value * promo.value.pct * 10) / 1000 : 0))
const total = computed(() => cart.subtotal.value - discount.value + delivery.value)
const rows = computed(() =>
  cart.lines.value.map((l) => ({ l, p: productById(l.id)!, v: detailsOf(l.id)?.variants?.find((x) => x.key === l.variant) })),
)

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.name.trim()) errors.name = t('common.required')
  const phone = form.phone.replace(/[\s-]/g, '')
  if (!phone) errors.phone = t('common.required')
  else if (!/^(07[789]\d{7}|\+9627[789]\d{7})$/.test(phone)) errors.phone = t('common.badPhone')
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = t('common.badEmail')
  if (form.fulfilment === 'delivery' && !form.address.trim()) errors.address = t('common.required')
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!cart.lines.value.length) return
  if (!validate()) {
    await nextTick()
    root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  const subtotal = cart.subtotal.value
  const off = discount.value
  const lines = cart.checkout().map((l) => ({ ...l, price: productById(l.id)!.price }))
  const ref = place({
    lines,
    subtotal,
    delivery: delivery.value,
    promo: promo.value?.code,
    discount: off || undefined,
    total: subtotal - off + delivery.value,
    fulfilment: form.fulfilment,
    area: form.fulfilment === 'delivery' ? form.area : undefined,
    address: form.fulfilment === 'delivery' ? form.address.trim() : undefined,
    payment: form.payment,
    customer: { name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() },
  })
  router.push(form.payment === 'card' ? `/${locale.value}/pay/${ref}` : `/${locale.value}/order/${ref}`)
}

const err = (k: string) => (errors[k] ? `co-${k}-err` : undefined)
</script>

<template>
  <PageHero :title="t('checkout.title')" :lede="t('checkout.lede')" :crumb="{ label: t('cart.title'), to: `/${locale}/cart` }" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="3" class="band-edge text-sand-100" />
    <div class="container-page pt-14 pb-24 lg:pt-16 lg:pb-28">
      <div v-if="!rows.length" class="panel mx-auto max-w-[560px] text-center">
        <p class="h-sub">{{ t('checkout.emptyCart') }}</p>
        <RouterLink :to="`/${locale}/market`" class="btn-coral mt-6">{{ t('cart.browse') }}</RouterLink>
      </div>

      <form v-else ref="root" class="layout" novalidate @submit.prevent="submit">
        <div class="steps">
          <fieldset class="panel f-grid">
            <legend class="h-sub">1 · {{ t('checkout.you') }}</legend>
            <div class="f-field">
              <label class="f-label" for="co-name">{{ t('checkout.name') }}</label>
              <input id="co-name" v-model="form.name" class="f-input" type="text" autocomplete="name" :aria-invalid="!!errors.name" :aria-describedby="err('name')" />
              <p v-if="errors.name" id="co-name-err" class="f-err">{{ errors.name }}</p>
            </div>
            <div class="f-row">
              <div class="f-field">
                <label class="f-label" for="co-phone">{{ t('checkout.phone') }}</label>
                <input id="co-phone" v-model="form.phone" class="f-input" type="tel" dir="ltr" autocomplete="tel" placeholder="07X XXX XXXX" :aria-invalid="!!errors.phone" :aria-describedby="err('phone')" />
                <p v-if="errors.phone" id="co-phone-err" class="f-err">{{ errors.phone }}</p>
              </div>
              <div class="f-field">
                <label class="f-label" for="co-email">{{ t('checkout.email') }} <small>({{ t('common.optional') }})</small></label>
                <input id="co-email" v-model="form.email" class="f-input" type="email" dir="ltr" autocomplete="email" :aria-invalid="!!errors.email" :aria-describedby="err('email')" />
                <p v-if="errors.email" id="co-email-err" class="f-err">{{ errors.email }}</p>
              </div>
            </div>
          </fieldset>

          <fieldset class="panel f-grid">
            <legend class="h-sub">2 · {{ t('checkout.fulfil') }}</legend>
            <label class="f-option">
              <input v-model="form.fulfilment" type="radio" name="fulfilment" value="pickup" />
              <strong>{{ t('checkout.pickup') }}</strong>
              <em>{{ t('common.free') }}</em>
              <span>{{ t('checkout.pickupText') }}</span>
            </label>
            <label class="f-option">
              <input v-model="form.fulfilment" type="radio" name="fulfilment" value="delivery" />
              <strong>{{ t('checkout.deliver') }}</strong>
              <em>{{ price(DELIVERY_FEE) }} {{ t('currency') }}</em>
              <span>{{ t('checkout.deliverText') }}</span>
            </label>
            <div v-if="form.fulfilment === 'delivery'" class="f-grid">
              <div class="f-field">
                <label class="f-label" for="co-area">{{ t('checkout.area') }}</label>
                <select id="co-area" v-model.number="form.area" class="f-input">
                  <option v-for="(a, i) in AREAS" :key="i" :value="i">{{ tx(a) }}</option>
                </select>
              </div>
              <div class="f-field">
                <label class="f-label" for="co-address">{{ t('checkout.address') }}</label>
                <textarea id="co-address" v-model="form.address" class="f-input" rows="2" :placeholder="t('checkout.addressHint')" :aria-invalid="!!errors.address" :aria-describedby="err('address')" />
                <p v-if="errors.address" id="co-address-err" class="f-err">{{ errors.address }}</p>
              </div>
            </div>
          </fieldset>

          <fieldset class="panel f-grid">
            <legend class="h-sub">3 · {{ t('checkout.pay') }}</legend>
            <label class="f-option">
              <input v-model="form.payment" type="radio" name="payment" value="card" />
              <strong>{{ t('checkout.card') }}</strong>
              <em><Lock class="inline size-4" aria-hidden="true" /></em>
              <span>{{ t('checkout.cardText') }}</span>
            </label>
            <label class="f-option">
              <input v-model="form.payment" type="radio" name="payment" value="bank" />
              <strong>{{ t('checkout.bank') }}</strong>
              <span>{{ t('checkout.bankText') }}</span>
            </label>
            <label class="f-option">
              <input v-model="form.payment" type="radio" name="payment" value="cod" />
              <strong>{{ t('checkout.cod') }}</strong>
              <span>{{ t('checkout.codText') }}</span>
            </label>
          </fieldset>
        </div>

        <aside class="panel summary">
          <h2 class="h-sub">{{ t('checkout.summary') }}</h2>
          <ul class="mini">
            <li v-for="r in rows" :key="r.l.id + (r.l.variant ?? '')">
              <img :src="r.p.image" alt="" :style="{ objectPosition: r.p.imagePosition }" />
              <span class="min-w-0">
                <strong>{{ tx(r.p.name) }}</strong>
                <small>{{ r.v ? tx(r.v.label) + ' · ' : '' }}× {{ r.l.qty }}</small>
              </span>
              <b>{{ price(r.p.price * r.l.qty) }}</b>
            </li>
          </ul>
          <div class="promo">
            <label class="f-label" for="co-code">{{ t('checkout.code') }}</label>
            <div class="flex gap-2">
              <input id="co-code" v-model="code" class="f-input h-11" dir="ltr" autocomplete="off" placeholder="CIRCULAR10" :aria-invalid="codeErr" @keydown.enter.prevent="applyCode" />
              <button type="button" class="btn-line h-11 shrink-0" @click="applyCode">{{ t('checkout.apply') }}</button>
            </div>
            <p v-if="codeErr" class="f-err">{{ t('checkout.badCode') }}</p>
            <p v-else-if="promo" class="text-[13.5px] font-semibold text-lagoon-700">{{ tx(promo.label) }} · {{ promo.pct }}%</p>
          </div>
          <dl>
            <div><dt>{{ t('common.subtotal') }}</dt><dd>{{ price(cart.subtotal.value) }}</dd></div>
            <div v-if="discount"><dt>{{ t('checkout.discount') }}</dt><dd>−{{ price(discount) }}</dd></div>
            <div><dt>{{ t('common.delivery') }}</dt><dd>{{ delivery ? price(delivery) : t('common.free') }}</dd></div>
            <div class="grand"><dt>{{ t('common.total') }}</dt><dd>{{ price(total) }} {{ t('currency') }}</dd></div>
          </dl>
          <button type="submit" class="btn-coral w-full">
            {{ form.payment === 'card' ? t('checkout.placeCard') : t('checkout.place') }}
          </button>
          <p class="mt-3 text-[12.5px] leading-6 text-sea-800/70">{{ t('checkout.terms') }}</p>
        </aside>
      </form>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  gap: 28px;
}
@media (width >= 64rem) {
  .layout {
    grid-template-columns: minmax(0, 1fr) 380px;
    gap: 48px;
    align-items: start;
  }
  .summary {
    position: sticky;
    top: 100px;
  }
}
.steps {
  display: grid;
  gap: 24px;
}
legend.h-sub {
  float: inline-start;
  width: 100%;
  margin-bottom: 4px;
}
.promo {
  margin-top: 18px;
  display: grid;
  gap: 6px;
}
.mini {
  margin-top: 14px;
  display: grid;
  gap: 12px;
}
.mini li {
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
}
.mini img {
  width: 48px;
  height: 58px;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
}
.mini strong {
  display: block;
  font-size: 14.5px;
  line-height: 1.4;
}
.mini small {
  font-size: 13px;
  color: rgb(15 76 92 / 0.72);
}
.mini b {
  font-size: 14.5px;
  white-space: nowrap;
}
dl {
  margin-block: 18px;
  border-top: 1px solid rgb(15 76 92 / 0.12);
}
dl > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-block: 9px;
  font-size: 15px;
}
dd {
  font-weight: 600;
}
.grand {
  border-top: 1px solid rgb(15 76 92 / 0.12);
  margin-top: 4px;
  padding-top: 12px;
}
.grand dt,
.grand dd {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
}
</style>
