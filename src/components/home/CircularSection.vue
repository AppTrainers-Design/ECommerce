<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import RLadder from '@/components/ui/RLadder.vue'
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useLocalized()
</script>

<template>
  <section id="circular" class="circular" aria-labelledby="circ-title">
    <WaveEdge :variant="3" class="section-edge text-sea-900" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="circ-title" class="section-title">{{ t('circular.title') }}</h2>
      <p class="lede">{{ t('circular.circularText') }}</p>

      <RLadder class="mt-14">
        <RouterLink :to="`/${locale}/circular`" class="learn">
          {{ t('circular.learn') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </RLadder>
    </div>
  </section>
</template>

<style scoped>
.circular {
  position: relative;
  background: var(--color-sea-900);
  color: var(--color-sand-100);
}
.section-edge {
  position: absolute;
  inset-inline: 0;
  top: -21px;
  height: 22px;
}
.section-title {
  max-width: 26ch;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.6rem);
  line-height: 1.3;
  color: #fff;
}
.lede {
  margin-top: 14px;
  max-width: 60ch;
  font-size: 16.5px;
  line-height: 1.85;
  color: var(--color-sand-200);
}
.learn {
  margin-top: 32px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 15.5px;
  color: #fff;
  text-decoration: underline;
  text-decoration-color: rgb(255 255 255 / 0.4);
}
.learn:hover {
  text-decoration-color: #fff;
}
</style>
