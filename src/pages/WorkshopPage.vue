<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import ProductTile from '@/components/home/ProductTile.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useEntrepreneurs } from '@/composables/useEntrepreneurs'
import { WORKSHOPS, WORKSHOP_STRATA } from '@/data/workshops'
import { rByKey } from '@/data/rs'
import { PRODUCTS } from '@/data/products'
import { EVENTS } from '@/data/events'

/** One of the seven dedicated workshop pages (RFP 3.6, module 4). */
const { t, tx, date, num, locale } = useLocalized()
const route = useRoute()
const { approved } = useEntrepreneurs()

const index = computed(() => WORKSHOPS.findIndex((w) => w.key === route.params.key))
const w = computed(() => WORKSHOPS[index.value])
const prev = computed(() => WORKSHOPS[(index.value - 1 + WORKSHOPS.length) % WORKSHOPS.length])
const next = computed(() => WORKSHOPS[(index.value + 1) % WORKSHOPS.length])
const products = computed(() => PRODUCTS.filter((p) => p.workshop === w.value?.key))
const events = computed(() => EVENTS.filter((e) => e.workshop === w.value?.key))
const makers = computed(() => approved.value.filter((e) => e.workshop === w.value?.key))
</script>

<template>
  <div v-if="!w" class="container-page py-24 text-center">
    <p class="h-sub">{{ t('admin.table.empty') }}</p>
    <RouterLink :to="`/${locale}/workshops`" class="btn-line mt-6">{{ t('workshops.all') }}</RouterLink>
  </div>

  <template v-else>
    <section class="container-page top" aria-labelledby="ws-name">
      <nav class="crumbs" :aria-label="t('a11y.breadcrumb')">
        <ol>
          <li><RouterLink :to="`/${locale}`">{{ t('nav.home') }}</RouterLink></li>
          <li><RouterLink :to="`/${locale}/workshops`">{{ t('nav.workshops') }}</RouterLink></li>
          <li aria-current="page">{{ tx(w.name) }}</li>
        </ol>
      </nav>
      <div class="layout">
        <div class="media">
          <img :src="w.image" alt="" />
          <span class="strata" :style="{ background: WORKSHOP_STRATA[index].bg }" aria-hidden="true" />
        </div>
        <div class="min-w-0">
          <h1 id="ws-name" class="name">{{ tx(w.name) }}</h1>
          <p class="desc">{{ tx(w.desc) }}</p>
          <dl class="dl">
            <div><dt>{{ t('workshopsPage.takes') }}</dt><dd>{{ tx(w.takes) }}</dd></div>
            <div><dt>{{ t('workshopsPage.makes') }}</dt><dd>{{ tx(w.makes) }}</dd></div>
            <div><dt>{{ t('workshopsPage.equipment') }}</dt><dd>{{ w.equipment.map((e) => tx(e)).join('، ') }}</dd></div>
            <div>
              <dt>{{ t('workshopsPage.strategies') }}</dt>
              <dd class="flex flex-wrap gap-1.5">
                <RouterLink v-for="r in w.rs" :key="r" :to="`/${locale}/circular`" class="r-chip">
                  <span lang="en">{{ rByKey(r).code }}</span> {{ tx(rByKey(r).name) }}
                </RouterLink>
              </dd>
            </div>
            <div><dt>{{ t('workshopsPage.course') }}</dt><dd>{{ tx(w.course) }}</dd></div>
          </dl>
          <p class="mt-4 text-[13px] text-sea-800/75">{{ t('workshops.indicative') }}</p>
        </div>
      </div>
    </section>

    <section class="band bg-sand-100" aria-labelledby="ws-ev">
      <WaveEdge :variant="1" class="band-edge text-sand-100" />
      <div class="container-page py-16 lg:py-20">
        <h2 id="ws-ev" class="h-sub">{{ t('workshopPage.events') }}</h2>
        <ul v-if="events.length" class="events">
          <li v-for="e in events" :key="e.id">
            <span class="ev-day">{{ num(Number(e.date.slice(8))) }}</span>
            <span class="min-w-0">
              <b>{{ tx(e.title) }}</b>
              <small>{{ date(e.date, { weekday: 'long', month: 'long', day: 'numeric' }) }} · <span dir="ltr">{{ tx(e.time) }}</span></small>
            </span>
            <RouterLink :to="{ path: `/${locale}/training`, query: { event: e.id } }" class="btn-line">{{ t('events.register') }}</RouterLink>
          </li>
        </ul>
        <p v-else class="mt-3 text-sea-800/80">{{ t('workshopPage.noEvents') }} <RouterLink :to="`/${locale}/training`" class="font-semibold text-lagoon-700">{{ t('events.all') }}</RouterLink></p>

        <template v-if="makers.length">
          <h2 class="h-sub mt-12">{{ t('workshopPage.makers') }}</h2>
          <ul class="makers">
            <li v-for="m in makers" :key="m.key">
              <RouterLink :to="`/${locale}/entrepreneurs/${m.key}`">{{ tx(m.name) }}</RouterLink>
              <span>{{ tx(m.tagline) }}</span>
            </li>
          </ul>
        </template>
      </div>
    </section>

    <section class="band bg-paper" aria-labelledby="ws-products">
      <WaveEdge :variant="2" class="band-edge text-paper" />
      <div class="container-page pt-16 pb-24 lg:pt-20 lg:pb-28">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <h2 id="ws-products" class="h-section">{{ t('workshopPage.products') }}</h2>
          <RouterLink :to="{ path: `/${locale}/market`, query: { ws: w.key } }" class="link-more">{{ t('workshopsPage.shop') }}</RouterLink>
        </div>
        <div v-if="products.length" class="grid">
          <ProductTile v-for="p in products" :key="p.id" :product="p" />
        </div>
        <p v-else class="mt-4 text-sea-800/80">{{ t('entrepreneursPage.noProducts') }}</p>

        <nav class="pager" :aria-label="t('nav.workshops')">
          <RouterLink :to="`/${locale}/workshops/${prev.key}`">
            <ArrowRight class="size-[18px] ltr:-scale-x-100" aria-hidden="true" />
            {{ tx(prev.name) }}
          </RouterLink>
          <RouterLink :to="`/${locale}/workshops/${next.key}`">
            {{ tx(next.name) }}
            <ArrowLeft class="size-[18px] ltr:-scale-x-100" aria-hidden="true" />
          </RouterLink>
        </nav>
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
.layout {
  margin-top: 24px;
  display: grid;
  gap: 32px;
}
@media (width >= 64rem) {
  .layout {
    grid-template-columns: 400px minmax(0, 1fr);
    gap: 64px;
    align-items: start;
  }
}
.media {
  position: relative;
  max-width: 440px;
}
.media img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 999px 999px 18px 18px;
  box-shadow:
    0 0 0 1.5px rgb(15 76 92 / 0.14),
    var(--shadow-depth-2);
}
.strata {
  position: absolute;
  inset-inline: 22%;
  bottom: -8px;
  height: 16px;
  border-radius: 8px;
  box-shadow: 0 0 0 4px var(--color-paper);
}
.name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.9rem, 1.3rem + 2vw, 2.8rem);
  line-height: 1.3;
}
.desc {
  margin-top: 12px;
  max-width: 62ch;
  font-size: 17.5px;
  line-height: 1.9;
}
.dl {
  margin-top: 22px;
  border-top: 1px solid rgb(15 76 92 / 0.14);
}
.dl > div {
  display: grid;
  gap: 4px;
  padding-block: 12px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
}
@media (width >= 40rem) {
  .dl > div {
    grid-template-columns: 170px minmax(0, 1fr);
    gap: 16px;
  }
}
.dl dt {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.dl dd {
  font-size: 15.5px;
  line-height: 1.7;
}
.r-chip {
  display: inline-flex;
  gap: 6px;
  padding: 2px 10px;
  border-radius: 4px;
  background: var(--color-sea-800);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}
.events {
  margin-top: 14px;
  border-top: 2px solid var(--color-sea-800);
}
.events li {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding-block: 14px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
}
.ev-day {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 32px;
}
.events b {
  display: block;
  font-weight: 700;
}
.events small {
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.78);
}
.makers {
  margin-top: 12px;
  display: grid;
  gap: 8px;
}
.makers a {
  font-weight: 700;
  color: var(--color-sea-800);
}
.makers span {
  margin-inline-start: 8px;
  font-size: 14px;
  color: rgb(15 76 92 / 0.78);
}
.grid {
  margin-top: 30px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 20px;
}
@media (width >= 64rem) {
  .grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 48px 32px;
  }
}
.pager {
  margin-top: 56px;
  padding-top: 18px;
  border-top: 1px solid rgb(15 76 92 / 0.14);
  display: flex;
  justify-content: space-between;
  gap: 16px;
}
.pager a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  color: var(--color-sea-800);
  text-decoration: none;
}
.pager a:hover {
  text-decoration: underline;
}
</style>
