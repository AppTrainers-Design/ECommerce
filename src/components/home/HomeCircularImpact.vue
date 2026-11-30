<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { RS, type RGroup } from '@/data/rs'
import { IMPACT, TOTAL_DIVERTED } from '@/data/impact'

/** The 9Rs and the verified impact, in one short band; each half opens its full page. */
const { t, tx, num, locale } = useLocalized()
const BAND: Record<RGroup, string> = {
  smarter: 'var(--color-sand-150)',
  extend: 'var(--color-lagoon-200)',
  materials: 'var(--color-ochre-500)',
}
</script>

<template>
  <section id="circular" class="ci" aria-labelledby="ci-title">
    <WaveEdge :variant="3" class="band-edge text-sea-900" />
    <div class="container-page grid gap-14 py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:py-24">
      <div>
        <h2 id="ci-title" class="h-section text-white">{{ t('home.circularTitle') }}</h2>
        <p class="lede">{{ t('circular.circularText') }}</p>
        <ol class="rungs" :aria-label="t('circular.ladderAria')">
          <li v-for="r in RS" :key="r.key" :style="{ background: BAND[r.group] }">
            <b lang="en">{{ r.code }}</b>
            {{ tx(r.name) }}
          </li>
        </ol>
        <p class="axis">
          {{ t('circular.more') }}
          <ArrowRight class="size-4 rtl:-scale-x-100" aria-hidden="true" />
          {{ t('circular.less') }}
        </p>
        <RouterLink :to="`/${locale}/circular`" class="go">
          {{ t('circular.learn') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>

      <div class="impact">
        <h3 class="h-sub text-white">{{ t('impact.title') }}</h3>
        <i18n-t keypath="impact.statement" tag="p" class="statement" scope="global">
          <template #total><strong>{{ num(TOTAL_DIVERTED, 1) }} {{ t('units.t') }}</strong></template>
          <template #co2><strong>{{ num(IMPACT.co2eAvoidedTonnes, 1) }} {{ t('units.t') }}</strong></template>
          <template #pieces><strong>{{ num(IMPACT.piecesMade) }}</strong></template>
        </i18n-t>
        <p class="source">{{ t('impact.source') }} · {{ t('impact.synthetic') }}</p>
        <RouterLink :to="`/${locale}/impact`" class="go">
          {{ t('impact.more') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ci {
  position: relative;
  background: var(--color-sea-900);
  color: var(--color-sand-100);
}
.lede {
  margin-top: 12px;
  max-width: 58ch;
  font-size: 16.5px;
  line-height: 1.85;
  color: var(--color-sand-200);
}
.rungs {
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.rungs li {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 6px 11px;
  border-radius: 6px;
  color: var(--color-sea-900);
  font-size: 14px;
  font-weight: 700;
}
.rungs b {
  font-size: 12px;
  font-weight: 800;
}
.axis {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-200);
}
.impact {
  align-self: center;
  padding: 26px 28px;
  border-radius: 16px;
  background: var(--color-sea-800);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.08);
}
.statement {
  margin-top: 12px;
  font-size: clamp(1.1rem, 1rem + 0.4vw, 1.3rem);
  line-height: 1.85;
  color: var(--color-sand-100);
}
.statement strong {
  font-family: var(--font-display);
  font-weight: 800;
  color: #fff;
  white-space: nowrap;
}
.source {
  margin-top: 12px;
  font-size: 13px;
  color: var(--color-sand-200);
}
.go {
  margin-top: 22px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 15.5px;
  color: #fff;
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.4);
}
.go:hover {
  text-decoration-color: #fff;
}
</style>
