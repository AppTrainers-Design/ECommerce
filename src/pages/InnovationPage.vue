<script setup lang="ts">
import { ArrowRight, CalendarClock, Lightbulb } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import VendorApplyForm from '@/components/ui/VendorApplyForm.vue'
import { useLocalized } from '@/composables/useLocalized'
import { OPEN_CALLS } from '@/data/innovation'
import { ENTREPRENEURS } from '@/data/entrepreneurs'

const { t, tx, date, locale } = useLocalized()
const SERVICES = [1, 2, 3, 4]
const story = ENTREPRENEURS[0]
</script>

<template>
  <PageHero :title="t('nav.innovation')" :lede="t('innovationPage.lede')" image="images/fac-lab.webp">
    <p class="mt-4"><span class="tag-sample">{{ t('entrepreneursPage.sample') }}</span></p>
  </PageHero>

  <section class="band bg-sand-100" aria-labelledby="svc-title">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="svc-title" class="h-section">{{ t('innovationPage.servicesTitle') }}</h2>
      <p class="mt-3 max-w-[60ch] text-[16.5px] leading-8 text-sea-800/85">{{ t('entrepreneursPage.programText') }}</p>
      <ol class="services">
        <li v-for="n in SERVICES" :key="n">
          <span class="s-n" aria-hidden="true">{{ n }}</span>
          <div>
            <h3>{{ t(`entrepreneursPage.p${n}`) }}</h3>
            <p>{{ t(`innovationPage.s${n}`) }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>

  <section class="band bg-paper" aria-labelledby="calls-title">
    <WaveEdge :variant="2" class="band-edge text-paper" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="calls-title" class="h-section">{{ t('innovationPage.callsTitle') }}</h2>
      <ul class="calls">
        <li v-for="c in OPEN_CALLS" :key="c.id" class="call">
          <Lightbulb class="size-6 shrink-0 text-ochre-700" aria-hidden="true" />
          <div class="min-w-0">
            <h3>{{ tx(c.title) }}</h3>
            <p>{{ tx(c.text) }}</p>
            <p class="deadline">
              <CalendarClock class="size-4" aria-hidden="true" />
              {{ t('innovationPage.deadline', { date: date(c.deadline, { day: 'numeric', month: 'long', year: 'numeric' }) }) }}
            </p>
          </div>
          <a href="#apply" class="btn-line shrink-0" @click.prevent="$router.replace({ hash: '#apply' })">{{ t('innovationPage.applyNow') }}</a>
        </li>
      </ul>
    </div>
  </section>

  <section class="band bg-sand-200" aria-labelledby="story-title">
    <WaveEdge :variant="4" class="band-edge text-sand-200" />
    <div class="container-page grid gap-10 py-20 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-24">
      <img :src="story.image" alt="" class="story-img" loading="lazy" />
      <div>
        <h2 id="story-title" class="h-section">{{ t('innovationPage.storyTitle') }}</h2>
        <p class="story-name">{{ tx(story.name) }}</p>
        <p v-for="(p, i) in story.story" :key="i" class="story-text">{{ tx(p) }}</p>
        <p class="story-note">{{ t('innovationPage.storyNote') }}</p>
        <RouterLink :to="`/${locale}/entrepreneurs/${story.key}`" class="link-more mt-3">
          {{ t('entrepreneursPage.view') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>

  <section id="apply" class="band bg-sand-100" aria-labelledby="apply-title">
    <WaveEdge :variant="0" class="band-edge text-sand-100" />
    <div class="container-page grid gap-12 pt-20 pb-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:pt-24 lg:pb-28">
      <div>
        <h2 id="apply-title" class="h-section">{{ t('entrepreneursPage.applyTitle') }}</h2>
        <p class="mt-4 max-w-[48ch] text-[17px] leading-8 text-sea-800/85">{{ t('entrepreneursPage.applyLede') }}</p>
        <RouterLink :to="`/${locale}/entrepreneurs`" class="link-more mt-4">{{ t('entrepreneursPage.back') }}</RouterLink>
      </div>
      <VendorApplyForm />
    </div>
  </section>
</template>

<style scoped>
.services {
  margin-top: 30px;
  display: grid;
  gap: 24px;
}
@media (width >= 48rem) {
  .services {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 48px;
  }
}
.services li {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr);
  gap: 14px;
}
.s-n {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--color-sea-800);
  color: #fff;
  font-family: var(--font-display);
  font-weight: 800;
}
.services h3 {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
  line-height: 1.4;
}
.services p {
  margin-top: 4px;
  font-size: 15px;
  line-height: 1.8;
  color: rgb(15 76 92 / 0.85);
}
.calls {
  margin-top: 26px;
  border-top: 2px solid var(--color-sea-800);
}
.call {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 16px;
  padding-block: 20px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
}
@media (width >= 48rem) {
  .call {
    grid-template-columns: 24px minmax(0, 1fr) auto;
    align-items: center;
  }
}
.call h3 {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
  line-height: 1.45;
}
.call p {
  margin-top: 4px;
  font-size: 15px;
  line-height: 1.75;
  color: rgb(15 76 92 / 0.85);
}
.deadline {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: var(--color-ochre-700) !important;
}
.call .btn-line {
  grid-column: 2;
  justify-self: start;
}
@media (width >= 48rem) {
  .call .btn-line {
    grid-column: auto;
  }
}
.story-img {
  width: 100%;
  max-width: 340px;
  aspect-ratio: 340 / 400;
  object-fit: cover;
  border-radius: 999px 999px 18px 18px;
  box-shadow: var(--shadow-depth-3);
}
@media (width < 64rem) {
  .story-img {
    aspect-ratio: 4 / 3;
  }
}
.story-name {
  margin-top: 10px;
  font-size: 15px;
  font-weight: 700;
  color: var(--color-lagoon-700);
}
.story-text {
  margin-top: 10px;
  max-width: 62ch;
  font-size: 16.5px;
  line-height: 1.9;
}
.story-note {
  margin-top: 12px;
  font-size: 13px;
  color: rgb(15 76 92 / 0.72);
}
</style>
