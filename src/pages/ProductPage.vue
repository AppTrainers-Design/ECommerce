<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, ShoppingBag } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import QrCode from '@/components/ui/QrCode.vue'
import QtyStepper from '@/components/ui/QtyStepper.vue'
import TraceTimeline from '@/components/ui/TraceTimeline.vue'
import ProductTile from '@/components/home/ProductTile.vue'
import ShareRow from '@/components/ui/ShareRow.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCart } from '@/stores/useCart'
import { useEntrepreneurs } from '@/composables/useEntrepreneurs'
import { useToast } from '@/stores/useToast'
import { PRODUCTS, productById } from '@/data/products'
import { detailsOf } from '@/data/details'
import { CATEGORIES } from '@/data/categories'
import { workshopByKey } from '@/data/workshops'
import { rByKey } from '@/data/rs'
import { strataSteps } from '@/data/materials'

const { t, tx, price, num, pct, locale } = useLocalized()
const route = useRoute()
const { add, available, qtyOf } = useCart()
const { show } = useToast()
const { ofProduct } = useEntrepreneurs()
const maker = computed(() => (product.value ? ofProduct(product.value.id) : undefined))

const product = computed(() => productById(String(route.params.id)))
const details = computed(() => (product.value ? detailsOf(product.value.id) : undefined))
const category = computed(() => CATEGORIES.find((c) => c.key === product.value?.category))
const workshop = computed(() => (product.value ? workshopByKey(product.value.workshop) : undefined))
const strategy = computed(() => (product.value ? rByKey(product.value.r) : undefined))
const steps = computed(() => strataSteps(product.value?.materials.length ?? 1))

const left = computed(() => (product.value ? available(product.value.id) - qtyOf(product.value.id) : 0))
const soldOut = computed(() => !!product.value && available(product.value.id) === 0)
const unique = computed(() => product.value?.stock === 1)

const variant = ref<string | undefined>()
const qty = ref(1)
const shot = ref(0)
watch(
  product,
  (p) => {
    variant.value = p ? detailsOf(p.id)?.variants?.[0]?.key : undefined
    qty.value = 1
    shot.value = 0
  },
  { immediate: true },
)

const shots = computed(() => (product.value && workshop.value ? [product.value.image, workshop.value.image] : []))

// The QR opens this piece's public trace page on whatever host serves the demo.
const traceUrl = computed(() =>
  details.value ? `${window.location.origin}${window.location.pathname}#/${locale.value}/trace/${details.value.trace.code}` : '',
)

const related = computed(() => {
  const p = product.value
  if (!p) return []
  const same = PRODUCTS.filter((x) => x.id !== p.id && (x.category === p.category || x.workshop === p.workshop))
  const rest = PRODUCTS.filter((x) => x.id !== p.id && !same.includes(x))
  return [...same, ...rest].slice(0, 4)
})

function buy() {
  if (!product.value) return
  if (add(product.value.id, variant.value, qty.value)) {
    show(t('product.added'))
    qty.value = 1
  }
}
</script>

<template>
  <div v-if="!product || !details" class="container-page py-24 text-center">
    <p class="h-sub">{{ t('product.notFound') }}</p>
    <RouterLink :to="`/${locale}/market`" class="btn-line mt-6">{{ t('cart.browse') }}</RouterLink>
  </div>

  <template v-else>
    <section class="container-page top" aria-labelledby="p-name">
      <nav class="crumbs" :aria-label="t('a11y.breadcrumb')">
        <ol>
          <li><RouterLink :to="`/${locale}`">{{ t('nav.home') }}</RouterLink></li>
          <li><RouterLink :to="`/${locale}/market`">{{ t('nav.market') }}</RouterLink></li>
          <li v-if="category">
            <RouterLink :to="{ path: `/${locale}/market`, query: { cat: category.key } }">{{ tx(category.name) }}</RouterLink>
          </li>
          <li aria-current="page">{{ tx(product.name) }}</li>
        </ol>
      </nav>

      <div class="layout">
        <div class="gallery">
          <div class="main-shot">
            <img :src="shots[shot]" :alt="tx(product.name)" :style="{ objectPosition: shot === 0 ? product.imagePosition : undefined }" />
            <span v-if="soldOut" class="sold-stamp">{{ t('product.soldOut') }}</span>
          </div>
          <div class="thumbs">
            <button
              v-for="(src, i) in shots"
              :key="src"
              type="button"
              class="thumb"
              :class="{ 'is-on': shot === i }"
              :aria-pressed="shot === i"
              :aria-label="i === 0 ? tx(product.name) : tx(workshop!.name)"
              @click="shot = i"
            >
              <img :src="src" alt="" />
            </button>
          </div>
        </div>

        <div class="info">
          <h1 id="p-name" class="p-name">{{ tx(product.name) }}</h1>
          <p class="maker-line">
            <RouterLink :to="{ path: `/${locale}/workshops`, hash: `#ws-${product.workshop}` }">{{ tx(workshop!.name) }}</RouterLink>
          </p>

          <div class="price-row">
            <p class="p-price">{{ price(product.price) }} <small>{{ t('currency') }}</small></p>
            <span v-if="soldOut" class="stock is-sold">{{ t('product.soldOut') }}</span>
            <span v-else-if="unique" class="stock">{{ t('product.onlyOne') }}</span>
            <span v-else class="stock">{{ t('product.inStock', { n: available(product.id) }) }}</span>
          </div>
          <p class="condition">{{ tx(details.condition) }}</p>

          <template v-if="!soldOut">
            <fieldset v-if="details.variants" class="f-field mt-6">
              <legend class="f-label mb-2">{{ t('product.variant') }}</legend>
              <div class="f-chips">
                <label v-for="v in details.variants" :key="v.key" class="f-chip">
                  <input v-model="variant" type="radio" name="variant" :value="v.key" />
                  {{ tx(v.label) }}
                </label>
              </div>
            </fieldset>

            <div class="buy-row">
              <QtyStepper v-if="!unique && left > 0" v-model="qty" :max="Math.max(1, left)" />
              <button type="button" class="btn-coral buy" :disabled="left <= 0" @click="buy">
                <ShoppingBag class="size-5" aria-hidden="true" />
                {{ t('product.buy') }}
              </button>
            </div>
            <p v-if="qtyOf(product.id)" class="in-cart">
              {{ t('product.inCart', { n: qtyOf(product.id) }) }} ·
              <RouterLink :to="`/${locale}/cart`">{{ t('product.goCart') }}</RouterLink>
            </p>
          </template>
          <p v-else class="sold-text">{{ t('product.soldOutText') }}</p>

          <h2 class="block-title">{{ t('product.composition') }}</h2>
          <div class="bar" aria-hidden="true">
            <span v-for="(m, i) in product.materials" :key="m.key" :style="{ flexGrow: m.pct, background: steps[i].bg }" />
          </div>
          <ul class="mats">
            <li v-for="(m, i) in product.materials" :key="m.key">
              <span class="sw" :style="{ background: steps[i].bg }" aria-hidden="true" />
              {{ tx(m.label) }} <b>{{ pct(m.pct) }}</b>
            </li>
          </ul>

          <div class="impact">
            <p><strong>{{ num(product.kgSaved, 1) }}</strong> {{ t('product.saved') }}</p>
            <p><strong>{{ num(details.co2Kg, 1) }}</strong> {{ t('product.co2') }}</p>
            <p class="verified">{{ t('product.verified') }}</p>
          </div>

          <ShareRow :title="tx(product.name)" class="mt-6" />

          <h2 class="block-title">{{ t('product.details') }}</h2>
          <dl class="dl">
            <div><dt>{{ t('product.dimensions') }}</dt><dd>{{ tx(details.dimensions) }}</dd></div>
            <div>
              <dt>{{ t('product.maker') }}</dt>
              <dd>
                <RouterLink v-if="maker" :to="`/${locale}/entrepreneurs/${maker.key}`">{{ tx(maker.name) }}</RouterLink>
                <template v-else>{{ tx(details.maker) }}</template>
              </dd>
            </div>
            <div>
              <dt>{{ t('product.strategy') }}</dt>
              <dd>
                <RouterLink :to="`/${locale}/circular`">{{ strategy!.code }} · {{ tx(strategy!.name) }}</RouterLink>
              </dd>
            </div>
            <div><dt>{{ t('product.source') }}</dt><dd>{{ tx(product.source) }}</dd></div>
            <div><dt>{{ t('product.fulfil') }}</dt><dd>{{ t('product.fulfilText') }}</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section class="band bg-sand-100" aria-labelledby="journey-title">
      <WaveEdge :variant="1" class="band-edge text-sand-100" />
      <div class="container-page journey py-20 lg:py-24">
        <div>
          <h2 id="journey-title" class="h-section">{{ t('product.journeyTitle') }}</h2>
          <p class="mt-3 max-w-[56ch] text-[16.5px] leading-8 text-sea-800/85">{{ t('product.journeyLede') }}</p>
          <TraceTimeline :product="product" :trace="details.trace" class="mt-9" />
        </div>
        <aside class="qr-card" aria-labelledby="qr-title">
          <QrCode :value="traceUrl" :label="t('product.qrAria', { name: tx(product.name) })" class="qr" />
          <p class="qr-code" dir="ltr">{{ details.trace.code }}</p>
          <h3 id="qr-title" class="h-sub mt-4">{{ t('product.qrTitle') }}</h3>
          <p class="mt-2 text-[14.5px] leading-7 text-sea-800/80">{{ t('product.qrText') }}</p>
          <RouterLink :to="`/${locale}/trace/${details.trace.code}`" class="link-more mt-3">
            {{ t('product.qrOpen') }}
            <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
        </aside>
      </div>
    </section>

    <section class="band bg-paper" aria-labelledby="rel-title">
      <WaveEdge :variant="2" class="band-edge text-paper" />
      <div class="container-page pt-20 pb-24 lg:pt-24 lg:pb-28">
        <h2 id="rel-title" class="h-section">{{ t('product.related') }}</h2>
        <div class="rel">
          <ProductTile v-for="p in related" :key="p.id" :product="p" />
        </div>
      </div>
    </section>
  </template>
</template>

<style scoped>
.top {
  padding-block: 26px 72px;
}
.crumbs ol {
  display: flex;
  flex-wrap: wrap;
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.76);
}
.crumbs li + li::before {
  content: '/';
  margin-inline: 8px;
  color: rgb(15 76 92 / 0.45);
}
.crumbs a {
  color: var(--color-lagoon-700);
  text-decoration: none;
}
.crumbs a:hover {
  text-decoration: underline;
}
.layout {
  margin-top: 24px;
  display: grid;
  gap: 36px;
}
@media (width >= 64rem) {
  .layout {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 72px;
    align-items: start;
  }
  .gallery {
    position: sticky;
    top: 100px;
  }
}
.main-shot {
  position: relative;
}
.main-shot img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 999px 999px 18px 18px;
  background: var(--color-sand-100);
  box-shadow:
    0 0 0 1.5px rgb(15 76 92 / 0.14),
    var(--shadow-depth-2);
}
.sold-stamp {
  position: absolute;
  top: 18%;
  inset-inline-start: 50%;
  translate: -50% 0;
  padding: 8px 22px;
  border-radius: 6px;
  background: var(--color-sea-900);
  color: #fff;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 20px;
}
.sold-stamp:dir(rtl) {
  translate: 50% 0;
}
.thumbs {
  margin-top: 14px;
  display: flex;
  gap: 10px;
}
.thumb {
  width: 76px;
  height: 92px;
  border-radius: 999px 999px 8px 8px;
  overflow: hidden;
  box-shadow: inset 0 0 0 0 transparent;
  opacity: 0.7;
  transition: opacity 0.2s;
}
.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.thumb.is-on {
  opacity: 1;
  outline: 2.5px solid var(--color-sea-800);
  outline-offset: 2px;
}
.maker-line {
  margin-top: 4px;
}
.maker-line a {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
  text-decoration: none;
}
.maker-line a:hover {
  text-decoration: underline;
}
.p-name {
  margin-top: 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.9rem, 1.3rem + 2vw, 2.8rem);
  line-height: 1.3;
}
.price-row {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 16px;
}
.p-price {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 30px;
}
.p-price small {
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 500;
}
.stock {
  padding: 4px 10px;
  border-radius: 4px;
  background: var(--color-sand-200);
  font-size: 13.5px;
  font-weight: 600;
}
.stock.is-sold {
  background: var(--color-sea-900);
  color: #fff;
}
.condition {
  margin-top: 8px;
  font-size: 15.5px;
  color: rgb(15 76 92 / 0.82);
}
.buy-row {
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.buy {
  flex: 1 1 220px;
}
.buy:disabled {
  opacity: 0.5;
  cursor: default;
}
.in-cart {
  margin-top: 10px;
  font-size: 14px;
}
.in-cart a {
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.sold-text {
  margin-top: 18px;
  padding: 14px 16px;
  border-radius: 8px;
  background: var(--color-sand-100);
  font-size: 15px;
  line-height: 1.7;
}
.block-title {
  margin-top: 36px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
}
.bar {
  margin-top: 12px;
  display: flex;
  gap: 2px;
  height: 12px;
}
.bar span {
  flex-basis: 0;
  min-width: 8px;
}
.bar span:first-child {
  border-start-start-radius: 6px;
  border-end-start-radius: 6px;
}
.bar span:last-child {
  border-start-end-radius: 6px;
  border-end-end-radius: 6px;
}
.mats {
  margin-top: 10px;
  display: grid;
  gap: 6px;
  font-size: 15px;
}
.mats li {
  display: flex;
  align-items: center;
  gap: 10px;
}
.sw {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  flex-shrink: 0;
}
.impact {
  margin-top: 22px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  padding: 16px 18px;
  border-radius: 10px;
  background: var(--color-sand-100);
  font-size: 14.5px;
}
.impact strong {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 22px;
  color: var(--color-sea-800);
}
.verified {
  flex-basis: 100%;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.dl {
  margin-top: 12px;
  border-top: 1px solid rgb(15 76 92 / 0.14);
}
.dl > div {
  display: grid;
  gap: 2px;
  padding-block: 11px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
}
@media (width >= 40rem) {
  .dl > div {
    grid-template-columns: 150px minmax(0, 1fr);
    gap: 16px;
  }
}
.dl dt {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.dl dd {
  font-size: 15px;
  line-height: 1.7;
}
.dl a {
  color: var(--color-sea-800);
  text-decoration: underline;
  text-decoration-color: var(--color-sand-400);
}
.journey {
  display: grid;
  gap: 40px;
}
@media (width >= 64rem) {
  .journey {
    grid-template-columns: minmax(0, 1fr) 320px;
    gap: 80px;
    align-items: start;
  }
}
.qr-card {
  padding: 26px;
  border-radius: 16px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-3);
  max-width: 340px;
}
@media (width >= 64rem) {
  .qr-card {
    position: sticky;
    top: 104px;
  }
}
.qr {
  width: 180px;
  padding: 14px;
  border-radius: 10px;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgb(15 76 92 / 0.12);
}
.qr-code {
  margin-top: 10px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-align: start;
}
.qr-code:dir(rtl) {
  text-align: end;
}
.rel {
  margin-top: 36px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 20px;
}
@media (width >= 64rem) {
  .rel {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 48px 32px;
  }
}
</style>
