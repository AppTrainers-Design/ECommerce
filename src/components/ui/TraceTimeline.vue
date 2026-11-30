<script setup lang="ts">
import { computed } from 'vue'
import { useLocalized } from '@/composables/useLocalized'
import type { Product } from '@/data/products'
import type { TraceRecord } from '@/data/details'
import { workshopByKey } from '@/data/workshops'
import { rByKey } from '@/data/rs'

/** The four recorded stages of a piece, poured as strata from material to market. */
interface Props {
  product: Product
  trace: TraceRecord
}
const props = defineProps<Props>()

const { t, tx, date, num } = useLocalized()
const d = (iso: string) => date(iso, { day: 'numeric', month: 'long', year: 'numeric' })

const steps = computed(() => {
  const p = props.product
  const tr = props.trace
  return [
    { title: t('trace.s1'), when: tr.collectedOn, text: t('trace.s1t', { source: tx(p.source), ref: tr.collectionRef }), tone: 'var(--color-sand-400)' },
    { title: t('trace.s2'), when: tr.receivedOn, text: t('trace.s2t', { batch: tr.batch, kg: num(tr.inputKg, 1) }), tone: 'var(--color-ochre-500)' },
    { title: t('trace.s3'), when: tr.madeOn, text: t('trace.s3t', { workshop: tx(workshopByKey(p.workshop).name), r: tx(rByKey(p.r).name) }), tone: 'var(--color-lagoon-600)' },
    { title: t('trace.s4'), when: tr.listedOn, text: t('trace.s4t', { code: tr.code }), tone: 'var(--color-sea-800)' },
  ]
})
</script>

<template>
  <ol class="tl">
    <li v-for="(s, i) in steps" :key="i" class="tl-step" :style="{ '--tone': s.tone }">
      <span class="tl-dot" aria-hidden="true">{{ i + 1 }}</span>
      <div class="min-w-0">
        <p class="tl-when"><time :datetime="s.when">{{ d(s.when) }}</time></p>
        <h3 class="tl-title">{{ s.title }}</h3>
        <p class="tl-text">{{ s.text }}</p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.tl {
  position: relative;
  display: grid;
  gap: 0;
}
.tl-step {
  position: relative;
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  gap: 16px;
  padding-bottom: 26px;
}
/* the thread between stages takes the colour of the stage it leaves */
.tl-step:not(:last-child)::before {
  content: '';
  position: absolute;
  inset-inline-start: 19px;
  top: 40px;
  bottom: 0;
  width: 2px;
  background: var(--tone);
  opacity: 0.55;
}
.tl-dot {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--tone);
  color: #fff;
  font-weight: 700;
  font-size: 15px;
}
.tl-step:nth-child(-n + 2) .tl-dot {
  color: var(--color-sea-900);
}
.tl-when {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.tl-title {
  margin-top: 2px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17.5px;
  line-height: 1.4;
}
.tl-text {
  margin-top: 4px;
  font-size: 15px;
  line-height: 1.7;
  color: rgb(15 76 92 / 0.85);
  overflow-wrap: anywhere;
}
</style>
