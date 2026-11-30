<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, QrCode, RefreshCw } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import BarChart from '@/admin/BarChart.vue'
import ImpactSection from '@/components/home/ImpactSection.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCollections } from '@/stores/useRequests'
import { IMPACT, MONTHLY_DIVERTED, PIECES_BY_WORKSHOP, COLLECTIONS_HANDLED, TOTAL_DIVERTED } from '@/data/impact'
import { workshopByKey } from '@/data/workshops'
import { DETAILS } from '@/data/details'
import { productById } from '@/data/products'

/** "Our Impact": the verified RT-CMS indicators, as RT-CMS reports them (the site never calculates them). */
const { t, tx, num, date, locale } = useLocalized()
const router = useRouter()
const { collections } = useCollections()

const handled = computed(() => COLLECTIONS_HANDLED + collections.value.filter((c) => !c.seed).length)
const monthly = computed(() =>
  MONTHLY_DIVERTED.map((m) => ({ label: date(`${m.month}-15`, { month: 'long' }), value: m.tonnes, display: `${num(m.tonnes, 1)} ${t('units.t')}` })),
)
const byWorkshop = computed(() =>
  PIECES_BY_WORKSHOP.map((w) => ({ label: tx(workshopByKey(w.key).name), value: w.pieces, display: num(w.pieces) })),
)

const code = ref('')
const codes = Object.entries(DETAILS).slice(0, 4).map(([id, d]) => ({ code: d.trace.code, name: productById(id)!.name }))
function trace() {
  const c = code.value.trim().toUpperCase()
  if (c) router.push(`/${locale.value}/trace/${c}`)
}
</script>

<template>
  <PageHero :title="t('nav.impact')" :lede="t('impactPage.lede')" image="images/coast-boat-dusk.webp" image-position="50% 60%">
    <p class="source">
      <RefreshCw class="size-4" aria-hidden="true" />
      {{ t('impact.source') }}
      <span class="tag-sample">{{ t('impact.synthetic') }}</span>
    </p>
  </PageHero>

  <section class="band bg-sand-100" aria-labelledby="kpi-title">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page py-16 lg:py-20">
      <h2 id="kpi-title" class="visually-hidden">{{ t('impactPage.kpiTitle') }}</h2>
      <dl class="kpis">
        <div><dt>{{ t('impact.totalCaption') }}</dt><dd>{{ num(TOTAL_DIVERTED, 1) }} <small>{{ t('units.t') }}</small></dd></div>
        <div><dt>{{ t('impactPage.co2') }}</dt><dd>{{ num(IMPACT.co2eAvoidedTonnes, 1) }} <small>{{ t('units.t') }}</small></dd></div>
        <div><dt>{{ t('impactPage.pieces') }}</dt><dd>{{ num(IMPACT.piecesMade) }}</dd></div>
        <div><dt>{{ t('impactPage.collections') }}</dt><dd>{{ num(handled) }}</dd></div>
      </dl>
      <div class="charts">
        <BarChart :title="t('impactPage.monthly')" :rows="monthly" />
        <BarChart :title="t('impactPage.byWorkshop')" :rows="byWorkshop" />
      </div>
      <p class="mt-4 text-[13.5px] text-sea-800/75">{{ t('impact.honest') }}</p>
    </div>
  </section>

  <ImpactSection :more="false" />

  <section class="band bg-sea-900 trace-band" aria-labelledby="trace-title">
    <WaveEdge :variant="3" class="band-edge text-sea-900" />
    <div class="container-page grid gap-10 pt-16 pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:pb-28">
      <div>
        <h2 id="trace-title" class="h-section text-white">{{ t('impactPage.traceTitle') }}</h2>
        <p class="mt-3 max-w-[56ch] text-[16.5px] leading-8 text-sand-200">{{ t('impactPage.traceText') }}</p>
        <form class="trace-form" role="search" @submit.prevent="trace">
          <QrCode class="size-5 shrink-0 text-sea-800/60" aria-hidden="true" />
          <label for="trace-code" class="visually-hidden">{{ t('trace.code') }}</label>
          <input id="trace-code" v-model="code" dir="ltr" placeholder="CCEC-TR-26-0412" />
          <button type="submit" class="btn-coral h-11 px-5 text-[16px]">{{ t('impactPage.traceGo') }}</button>
        </form>
      </div>
      <div>
        <p class="text-[14px] font-semibold text-sand-200">{{ t('impactPage.traceTry') }}</p>
        <ul class="codes">
          <li v-for="c in codes" :key="c.code">
            <RouterLink :to="`/${locale}/trace/${c.code}`">
              <span dir="ltr" class="font-bold">{{ c.code }}</span>
              <span class="text-sand-200">{{ tx(c.name) }}</span>
              <ArrowRight class="ms-auto size-4 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.source {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: rgb(15 76 92 / 0.8);
}
.kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
@media (width >= 64rem) {
  .kpis {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
.kpis > div {
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.08);
}
.kpis dt {
  font-size: 13.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.78);
}
.kpis dd {
  margin-top: 6px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.7rem, 1.4rem + 1vw, 2.3rem);
}
.kpis small {
  font-family: var(--font-sans);
  font-size: 0.5em;
  font-weight: 600;
}
.charts {
  margin-top: 18px;
  display: grid;
  gap: 18px;
}
@media (width >= 64rem) {
  .charts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.trace-band {
  color: var(--color-sand-100);
}
.trace-form {
  margin-top: 22px;
  max-width: 520px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 6px 6px 14px;
  border-radius: 8px;
  background: #fff;
}
.trace-form:dir(rtl) {
  padding: 6px 14px 6px 6px;
}
.trace-form input {
  flex: 1;
  min-width: 0;
  height: 44px;
  border: 0;
  outline: none;
  font: inherit;
  font-size: 16px;
  color: var(--color-sea-800);
  background: transparent;
}
.codes {
  margin-top: 10px;
  border-top: 1px solid rgb(255 255 255 / 0.16);
}
.codes a {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 4px;
  border-bottom: 1px solid rgb(255 255 255 / 0.16);
  color: #fff;
  text-decoration: none;
  font-size: 14.5px;
}
.codes a:hover {
  background: rgb(255 255 255 / 0.05);
}
</style>
