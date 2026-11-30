<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useLocalized()

const PARTNERS = [
  { role: 'footer.owned', name: 'footer.aseza', does: 'about.asezaRole' },
  { role: 'footer.implemented', name: 'footer.undp', does: 'about.undpRole' },
  { role: 'footer.funded', name: 'footer.eu', does: 'about.euRole' },
]

const JOURNEY = [
  { title: 'about.s1t', text: 'about.s1', image: 'images/mat-pallets.webp' },
  { title: 'about.s2t', text: 'about.s2', image: 'images/ws-plastics.webp' },
  { title: 'about.s3t', text: 'about.s3', image: 'images/ws-carving.webp' },
  { title: 'about.s4t', text: 'about.s4', image: 'images/prod-pallet-bench.webp' },
]
</script>

<template>
  <section id="about" class="about" aria-labelledby="about-title">
    <WaveEdge :variant="1" class="section-edge text-sand-100" />
    <div class="container-page py-20 lg:py-24">
      <div class="grid gap-14 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-24">
        <div>
          <h2 id="about-title" class="section-title">{{ t('about.title') }}</h2>
          <p class="statement">{{ t('about.statement') }}</p>

          <dl class="mv">
            <div>
              <dt>{{ t('about.missionTitle') }}</dt>
              <dd>{{ t('about.mission') }}</dd>
            </div>
            <div>
              <dt>{{ t('about.visionTitle') }}</dt>
              <dd>{{ t('about.vision') }}</dd>
            </div>
          </dl>

          <RouterLink :to="`/${locale}/about`" class="more-link">
            {{ t('about.more') }}
            <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
        </div>

        <div>
          <h3 class="sub-title">{{ t('about.partnersTitle') }}</h3>
          <ul class="partners">
            <li v-for="p in PARTNERS" :key="p.name">
              <span class="p-role">{{ t(p.role) }}</span>
              <strong class="p-name">{{ t(p.name) }}</strong>
              <span class="p-does">{{ t(p.does) }}</span>
            </li>
          </ul>
        </div>
      </div>

      <h3 class="sub-title journey-title">{{ t('about.journeyTitle') }}</h3>
      <ol class="journey">
        <li v-for="(s, i) in JOURNEY" :key="s.title" class="step">
          <div class="step-media">
            <img :src="s.image" alt="" class="step-img" loading="lazy" />
            <span class="step-n" aria-hidden="true">{{ i + 1 }}</span>
          </div>
          <h4 class="step-title">{{ t(s.title) }}</h4>
          <p class="step-text">{{ t(s.text) }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.about {
  position: relative;
  background: var(--color-sand-100);
}
.section-edge {
  position: absolute;
  inset-inline: 0;
  top: -21px;
  height: 22px;
}
.section-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.6rem);
  line-height: 1.25;
}
.statement {
  margin-top: 22px;
  max-width: 40ch;
  font-size: clamp(1.2rem, 1.02rem + 0.75vw, 1.62rem);
  font-weight: 500;
  line-height: 1.8;
  color: var(--color-sea-800);
}
.mv {
  margin-top: 36px;
  display: grid;
  gap: 26px;
  max-width: 760px;
}
@media (width >= 48rem) {
  .mv {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 44px;
  }
}
.mv dt {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
}
.mv dd {
  margin-top: 8px;
  font-size: 16px;
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}
.more-link {
  margin-top: 30px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-block: 6px;
  font-weight: 600;
  font-size: 15.5px;
  color: var(--color-lagoon-700);
  text-decoration: underline;
  text-decoration-color: rgb(23 107 107 / 0.35);
}
.more-link:hover {
  text-decoration-color: currentColor;
}

.sub-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.2rem, 1.05rem + 0.5vw, 1.45rem);
  line-height: 1.4;
}
@media (width >= 64rem) {
  .partners-col {
    padding-top: 10px;
  }
}
.partners {
  margin-top: 16px;
  border-top: 2px solid var(--color-sea-800);
}
.partners li {
  display: grid;
  gap: 3px;
  padding-block: 18px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
}
.p-role {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.p-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17.5px;
  line-height: 1.45;
}
.p-does {
  font-size: 14.5px;
  color: rgb(15 76 92 / 0.82);
}

.journey-title {
  margin-top: 76px;
}
.journey {
  margin-top: 26px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 36px 18px;
}
@media (width >= 64rem) {
  .journey {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 32px;
  }
}
.step-media {
  position: relative;
}
.step-img {
  display: block;
  width: 100%;
  aspect-ratio: 5 / 6;
  object-fit: cover;
  border-radius: 999px 999px 12px 12px;
  box-shadow: var(--shadow-depth-2);
}
.step-n {
  position: absolute;
  bottom: -17px;
  inset-inline-start: 16px;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-sea-800);
  color: #fff;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17px;
  box-shadow: 0 0 0 4px var(--color-sand-100);
}
.step-title {
  margin-top: 30px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
  line-height: 1.4;
}
.step-text {
  margin-top: 6px;
  font-size: 15px;
  line-height: 1.8;
  color: rgb(15 76 92 / 0.85);
}
@media (width < 40rem) {
  .step-title {
    font-size: 16px;
  }
  .step-text {
    font-size: 14px;
  }
}
</style>
