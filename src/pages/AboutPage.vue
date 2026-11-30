<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import JourneySteps from '@/components/ui/JourneySteps.vue'
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useLocalized()

const FACTS = [
  { label: 'aboutPage.fPlace', value: 'aboutPage.vPlace' },
  { label: 'aboutPage.fOwner', value: 'footer.aseza' },
  { label: 'aboutPage.fImpl', value: 'footer.undp' },
  { label: 'aboutPage.fFund', value: 'footer.eu' },
  { label: 'aboutPage.fWorkshops', value: 'aboutPage.vWorkshops' },
  { label: 'aboutPage.fPoints', value: 'aboutPage.vPoints' },
  { label: 'aboutPage.fModel', value: 'aboutPage.vModel' },
]
const VALUES = [1, 2, 3, 4]
const OBJECTIVES = [1, 2, 3, 4, 5]
const PARTNERS = [
  { role: 'footer.owned', name: 'footer.aseza', text: 'aboutPage.asezaText', logo: 'logos/aseza.svg' },
  { role: 'footer.implemented', name: 'footer.undp', text: 'aboutPage.undpText', logo: 'logos/undp.svg' },
  { role: 'footer.funded', name: 'footer.eu', text: 'aboutPage.euText', logo: 'logos/eu.svg' },
]
</script>

<template>
  <PageHero :title="t('about.title')" :lede="t('aboutPage.lede')" image="images/coast-resort.webp" />

  <!-- story and the Centre at a glance -->
  <section class="band bg-sand-100" aria-labelledby="story-title">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page grid gap-14 py-20 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-24 lg:py-24">
      <div>
        <h2 id="story-title" class="h-section">{{ t('aboutPage.storyTitle') }}</h2>
        <div class="story">
          <p>{{ t('aboutPage.story1') }}</p>
          <p>{{ t('aboutPage.story2') }}</p>
          <p>{{ t('aboutPage.story3') }}</p>
        </div>
      </div>
      <aside class="facts-card" aria-labelledby="facts-title">
        <h3 id="facts-title" class="h-sub">{{ t('aboutPage.factsTitle') }}</h3>
        <dl class="facts">
          <div v-for="f in FACTS" :key="f.label">
            <dt>{{ t(f.label) }}</dt>
            <dd>{{ t(f.value) }}</dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>

  <!-- mission, vision, values -->
  <section class="band bg-paper" aria-labelledby="mission-title">
    <WaveEdge :variant="2" class="band-edge text-paper" />
    <div class="container-page py-20 lg:py-24">
      <div class="mv">
        <div>
          <h2 id="mission-title" class="mv-label">{{ t('about.missionTitle') }}</h2>
          <p class="mv-text">{{ t('about.mission') }}</p>
        </div>
        <div>
          <h2 class="mv-label">{{ t('about.visionTitle') }}</h2>
          <p class="mv-text">{{ t('about.vision') }}</p>
        </div>
      </div>

      <h2 class="h-sub mt-16">{{ t('aboutPage.objectivesTitle') }}</h2>
      <ol class="objectives">
        <li v-for="n in OBJECTIVES" :key="n"><span aria-hidden="true">{{ n }}</span>{{ t(`aboutPage.o${n}`) }}</li>
      </ol>

      <h2 class="h-sub mt-16">{{ t('aboutPage.valuesTitle') }}</h2>
      <ul class="values">
        <li v-for="n in VALUES" :key="n">
          <h3>{{ t(`aboutPage.v${n}t`) }}</h3>
          <p>{{ t(`aboutPage.v${n}`) }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- how material travels through the Centre -->
  <section class="band bg-sand-200" aria-labelledby="journey-title">
    <WaveEdge :variant="4" class="band-edge text-sand-200" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="journey-title" class="h-section">{{ t('about.journeyTitle') }}</h2>
      <JourneySteps ground="var(--color-sand-200)" class="mt-10" />
    </div>
  </section>

  <!-- partners -->
  <section class="band partners" aria-labelledby="partners-title">
    <WaveEdge :variant="3" class="band-edge text-sea-900" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="partners-title" class="h-section text-white">{{ t('about.partnersTitle') }}</h2>
      <p class="mt-3 max-w-[56ch] text-[16.5px] leading-8 text-sand-200">{{ t('aboutPage.partnersLede') }}</p>
      <ul class="p-grid">
        <li v-for="p in PARTNERS" :key="p.name">
          <span class="p-logo"><img :src="p.logo" :alt="t(p.name)" /></span>
          <span class="p-role">{{ t(p.role) }}</span>
          <strong class="p-name">{{ t(p.name) }}</strong>
          <p class="p-text">{{ t(p.text) }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- visit -->
  <section class="band bg-paper" aria-labelledby="visit-title">
    <WaveEdge :variant="0" class="band-edge text-paper" />
    <div class="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20 lg:py-24">
      <div>
        <h2 id="visit-title" class="h-section">{{ t('aboutPage.visitTitle') }}</h2>
        <p class="mt-4 max-w-[52ch] text-[17px] leading-8 text-sea-800/85">{{ t('aboutPage.visitText') }}</p>
        <RouterLink :to="`/${locale}/contact`" class="btn-coral mt-8">
          {{ t('aboutPage.visitCta') }}
          <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>
      <dl class="visit">
        <div>
          <dt>{{ t('aboutPage.addressLabel') }}</dt>
          <dd>{{ t('footer.address') }}</dd>
        </div>
        <div>
          <dt>{{ t('aboutPage.hoursLabel') }}</dt>
          <dd>{{ t('footer.hours') }}</dd>
        </div>
        <div>
          <dt>{{ t('aboutPage.contactLabel') }}</dt>
          <dd>
            <span dir="ltr">+962 3 000 0000 · info@ccec.example</span>
            <span class="block text-[13px] text-sea-800/70">{{ t('footer.contactNote') }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.story {
  margin-top: 22px;
  max-width: 62ch;
  display: grid;
  gap: 18px;
  font-size: 17.5px;
  line-height: 1.9;
}
.story p:first-child {
  font-size: clamp(1.15rem, 1.02rem + 0.5vw, 1.4rem);
  font-weight: 500;
  line-height: 1.8;
}
.facts-card {
  align-self: start;
  padding: 24px 26px 10px;
  border-radius: 14px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-2);
}
.facts {
  margin-top: 12px;
}
.facts div {
  display: grid;
  gap: 2px;
  padding-block: 12px;
  border-top: 1px solid rgb(15 76 92 / 0.12);
}
.facts dt {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.facts dd {
  font-size: 15.5px;
  font-weight: 600;
  line-height: 1.55;
}

.mv {
  display: grid;
  gap: 40px;
}
@media (width >= 48rem) {
  .mv {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 64px;
  }
}
.mv-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.mv-text {
  margin-top: 10px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.35rem, 1.1rem + 1vw, 2rem);
  line-height: 1.55;
}
.objectives {
  margin-top: 18px;
  display: grid;
  gap: 12px;
  max-width: 900px;
}
.objectives li {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 16px;
  line-height: 1.7;
}
.objectives span {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-lagoon-600);
  color: #fff;
  font-weight: 700;
}
.values {
  margin-top: 22px;
  display: grid;
  gap: 28px;
}
@media (width >= 48rem) {
  .values {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 32px 56px;
  }
}
@media (width >= 80rem) {
  .values {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}
.values li {
  padding-top: 16px;
  border-top: 2px solid var(--color-sea-800);
}
.values h3 {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
}
.values p {
  margin-top: 6px;
  font-size: 15px;
  line-height: 1.8;
  color: rgb(15 76 92 / 0.85);
}

.partners {
  background: var(--color-sea-900);
  color: var(--color-sand-100);
}
.p-grid {
  margin-top: 40px;
  display: grid;
  gap: 36px;
}
@media (width >= 64rem) {
  .p-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 48px;
  }
}
.p-grid li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 20px;
  border-top: 1px solid rgb(255 255 255 / 0.14);
}
.p-logo {
  display: block;
  width: 220px;
  max-width: 100%;
  height: 56px;
  margin-bottom: 14px;
}
.p-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: left center;
}
.p-logo img:dir(rtl) {
  object-position: right center;
}
.p-role {
  font-size: 13px;
  color: var(--color-sand-400);
}
.p-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
  line-height: 1.45;
  color: #fff;
}
.p-text {
  margin-top: 6px;
  font-size: 15px;
  line-height: 1.8;
  color: var(--color-sand-200);
}

.visit {
  align-self: start;
  border-top: 2px solid var(--color-sea-800);
}
.visit div {
  display: grid;
  gap: 4px;
  padding-block: 16px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
}
.visit dt {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.visit dd {
  font-size: 16px;
  line-height: 1.7;
}
</style>
