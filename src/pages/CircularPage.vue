<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import LinearCompare from '@/components/ui/LinearCompare.vue'
import RLadder from '@/components/ui/RLadder.vue'
import ImpactSection from '@/components/home/ImpactSection.vue'
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useLocalized()
const WHY = [1, 2, 3]
const DO = [1, 2, 3, 4]
const FAQ = [1, 2, 3, 4]
</script>

<template>
  <PageHero :title="t('circular.title')" :lede="t('circularPage.lede')" image="images/ws-plastics.webp" />

  <section class="band bg-sand-100" aria-labelledby="intro-title">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="intro-title" class="h-section">{{ t('circularPage.introTitle') }}</h2>
      <div class="intro">
        <p>{{ t('circularPage.intro1') }}</p>
        <p>{{ t('circularPage.intro2') }}</p>
      </div>
      <LinearCompare class="mt-12 max-w-[1000px]" />
    </div>
  </section>

  <section class="band ladder-band" aria-label="9R">
    <WaveEdge :variant="3" class="band-edge text-sea-900" />
    <div class="container-page py-20 lg:py-24">
      <RLadder title-tag="h2" />
    </div>
  </section>

  <section class="band bg-sand-200" aria-labelledby="why-title">
    <WaveEdge :variant="4" class="band-edge text-sand-200" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="why-title" class="h-section">{{ t('circularPage.whyTitle') }}</h2>
      <ul class="why">
        <li v-for="n in WHY" :key="n">
          <h3>{{ t(`circularPage.why${n}t`) }}</h3>
          <p>{{ t(`circularPage.why${n}`) }}</p>
        </li>
      </ul>
    </div>
  </section>

  <ImpactSection />

  <section class="band bg-sand-100" aria-labelledby="do-title">
    <WaveEdge :variant="0" class="band-edge text-sand-100" />
    <div class="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:py-24">
      <div>
        <h2 id="do-title" class="h-section">{{ t('circularPage.doTitle') }}</h2>
        <RouterLink :to="{ path: `/${locale}`, hash: '#donate' }" class="btn-coral mt-8">
          {{ t('circularPage.doCta') }}
          <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>
      <ol class="do">
        <li v-for="n in DO" :key="n">
          <span class="do-n" aria-hidden="true">{{ n }}</span>
          <p>{{ t(`circularPage.do${n}`) }}</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="band bg-paper" aria-labelledby="faq-title">
    <WaveEdge :variant="2" class="band-edge text-paper" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="faq-title" class="h-section">{{ t('circularPage.faqTitle') }}</h2>
      <div class="faq">
        <details v-for="n in FAQ" :key="n" :open="n === 1">
          <summary>{{ t(`circularPage.q${n}`) }}</summary>
          <p>{{ t(`circularPage.a${n}`) }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.intro {
  margin-top: 18px;
  max-width: 66ch;
  display: grid;
  gap: 14px;
  font-size: 17.5px;
  line-height: 1.9;
}
.intro p:first-child {
  font-size: clamp(1.15rem, 1.02rem + 0.5vw, 1.4rem);
  font-weight: 500;
  line-height: 1.8;
}
.ladder-band {
  background: var(--color-sea-900);
  color: var(--color-sand-100);
}
.why {
  margin-top: 30px;
  display: grid;
  gap: 28px;
}
@media (width >= 48rem) {
  .why {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 48px;
  }
}
.why li {
  padding-top: 18px;
  border-top: 2px solid var(--color-sea-800);
}
.why h3 {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
}
.why p {
  margin-top: 8px;
  font-size: 15.5px;
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}
.do {
  display: grid;
  gap: 4px;
  border-top: 2px solid var(--color-sea-800);
}
.do li {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-block: 16px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
  font-size: 16.5px;
  line-height: 1.7;
}
.do-n {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--color-sea-800);
  color: #fff;
  font-family: var(--font-display);
  font-weight: 800;
}
.faq {
  margin-top: 26px;
  max-width: 860px;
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
  padding-block: 18px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17.5px;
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
  width: 10px;
  height: 10px;
  border-inline-end: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: rotate(45deg);
  transition: transform 0.3s var(--ease-pour);
}
.faq details[open] summary::after {
  transform: rotate(-135deg);
}
.faq details p {
  padding-bottom: 20px;
  max-width: 66ch;
  font-size: 16px;
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}
</style>
