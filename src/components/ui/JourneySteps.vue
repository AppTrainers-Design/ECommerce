<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'

/** How material travels through the Centre, in four numbered steps. */
interface Props {
  /** colour of the ground behind the step numbers, so their ring blends in */
  ground?: string
}
withDefaults(defineProps<Props>(), { ground: 'var(--color-sand-100)' })

const { t } = useLocalized()

const STEPS = [
  { title: 'about.s1t', text: 'about.s1', image: 'images/mat-pallets.webp' },
  { title: 'about.s2t', text: 'about.s2', image: 'images/ws-plastics.webp' },
  { title: 'about.s3t', text: 'about.s3', image: 'images/ws-carving.webp' },
  { title: 'about.s4t', text: 'about.s4', image: 'images/prod-pallet-bench.webp' },
]
</script>

<template>
  <ol class="journey" :style="{ '--ground': ground }">
    <li v-for="(s, i) in STEPS" :key="s.title">
      <div class="step-media">
        <img :src="s.image" alt="" class="step-img" loading="lazy" />
        <span class="step-n" aria-hidden="true">{{ i + 1 }}</span>
      </div>
      <h3 class="step-title">{{ t(s.title) }}</h3>
      <p class="step-text">{{ t(s.text) }}</p>
    </li>
  </ol>
</template>

<style scoped>
.journey {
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
  box-shadow: 0 0 0 4px var(--ground);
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
