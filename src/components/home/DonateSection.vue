<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useLocalized()
const STEPS = ['donate.step1', 'donate.step2', 'donate.step3']
</script>

<template>
  <section id="donate" class="donate" aria-labelledby="donate-title">
    <WaveEdge :variant="3" class="section-edge text-sea-800" />
    <div class="container-page grid gap-14 pb-28 pt-20 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center lg:gap-20 lg:pt-24">
      <div>
        <h2 id="donate-title" class="title">{{ t('donate.title') }}</h2>
        <p class="mt-4 max-w-[60ch] text-[17px] leading-8 text-sand-100">{{ t('donate.lede') }}</p>

        <ol class="steps">
          <li v-for="(key, i) in STEPS" :key="key">
            <span class="step-n" aria-hidden="true">{{ i + 1 }}</span>
            <span>{{ t(key) }}</span>
          </li>
        </ol>

        <div class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <RouterLink :to="`/${locale}/donate`" class="cta">
            {{ t('donate.cta') }}
            <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
          <RouterLink :to="{ path: `/${locale}/donate`, hash: '#accept' }" class="light-link">{{ t('donate.accepted') }}</RouterLink>
        </div>
        <p class="mt-5 text-[14px] text-sand-200">{{ t('donate.acceptedList') }}</p>
        <p class="mt-2 text-[14px] text-sand-200">{{ t('donate.sccp') }}</p>
      </div>

      <figure class="donate-figure" aria-hidden="true">
        <img :src="'images/mat-pallets.webp'" alt="" loading="lazy" />
      </figure>
    </div>
  </section>
</template>

<style scoped>
.donate {
  position: relative;
  background: var(--color-sea-800);
  color: #fff;
}
.section-edge {
  position: absolute;
  inset-inline: 0;
  top: -21px;
  height: 22px;
}
.title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.8rem, 1.3rem + 1.8vw, 2.75rem);
  line-height: 1.3;
  max-width: 22ch;
}
.steps {
  margin-top: 34px;
  display: grid;
  gap: 14px;
}
@media (width >= 48rem) {
  .steps {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
}
.steps li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15.5px;
  font-weight: 500;
  line-height: 1.5;
}
.step-n {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--color-sand-200);
  color: var(--color-sea-900);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16px;
}
.cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 58px;
  padding-inline: 30px;
  border-radius: 6px;
  background: var(--color-coral-500);
  color: #fff;
  font-size: 19.5px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s;
}
.cta:hover {
  background: var(--color-coral-600);
}
.light-link {
  font-weight: 600;
  font-size: 15.5px;
  color: #fff;
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.4);
}
.light-link:hover {
  text-decoration-color: #fff;
}
.donate-figure img {
  width: 100%;
  aspect-ratio: 400 / 480;
  object-fit: cover;
  border-radius: 999px 999px 18px 18px;
  box-shadow: 0 0 0 6px rgb(255 255 255 / 0.06), var(--shadow-depth-4);
}
@media (width < 64rem) {
  .donate-figure {
    max-width: 340px;
  }
}
</style>
