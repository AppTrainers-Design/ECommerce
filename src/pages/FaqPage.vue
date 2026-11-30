<script setup lang="ts">
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'

const { t } = useLocalized()

/** Groups and their question numbers, matching faqPage.q{group}{n} in the messages. */
const GROUPS = [
  { key: 1, qs: [1, 2, 3, 4] },
  { key: 2, qs: [1, 2] },
  { key: 3, qs: [1, 2] },
  { key: 4, qs: [1, 2] },
  { key: 5, qs: [1, 2] },
]
</script>

<template>
  <PageHero :title="t('nav.faq')" :lede="t('faqPage.lede')" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="2" class="band-edge text-sand-100" />
    <div class="container-page groups pt-14 pb-24 lg:pt-16 lg:pb-28">
      <div v-for="g in GROUPS" :key="g.key" class="group">
        <h2 class="h-sub">{{ t(`faqPage.g${g.key}`) }}</h2>
        <div class="faq">
          <details v-for="q in g.qs" :key="q">
            <summary>{{ t(`faqPage.q${g.key}${q}`) }}</summary>
            <p>{{ t(`faqPage.a${g.key}${q}`) }}</p>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.groups {
  display: grid;
  gap: 48px;
}
@media (width >= 64rem) {
  .groups {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 56px 72px;
    align-items: start;
  }
}
.faq {
  margin-top: 16px;
  border-top: 2px solid var(--color-sea-800);
}
.faq details {
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
}
.faq summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-block: 16px;
  font-weight: 700;
  font-size: 16.5px;
  line-height: 1.5;
  cursor: pointer;
  list-style: none;
}
.faq summary::-webkit-details-marker {
  display: none;
}
.faq summary::after {
  content: '';
  flex-shrink: 0;
  width: 9px;
  height: 9px;
  border-inline-end: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
  transition: transform 0.3s var(--ease-pour);
}
.faq details[open] summary::after {
  transform: rotate(-135deg);
}
.faq details p {
  padding-bottom: 18px;
  font-size: 15.5px;
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}
</style>
