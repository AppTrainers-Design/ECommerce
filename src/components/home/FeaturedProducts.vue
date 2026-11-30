<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import ProductTile from './ProductTile.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { HERO_PIECES, PRODUCTS } from '@/data/products'

const { t, locale } = useLocalized()
const items = PRODUCTS.filter((p) => !HERO_PIECES.includes(p.id)).slice(0, 4)
</script>

<template>
  <section id="featured" class="featured" aria-labelledby="featured-title">
    <WaveEdge :variant="2" class="section-edge text-paper" />
    <div class="container-page py-20 lg:py-24">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div class="max-w-[52ch]">
          <h2 id="featured-title" class="section-title">{{ t('featured.title') }}</h2>
          <p class="mt-3 text-[16.5px] leading-8 text-sea-800/80">{{ t('featured.lede') }}</p>
        </div>
        <RouterLink :to="`/${locale}/market`" class="more-link">
          {{ t('featured.all') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>

      <div class="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
        <ProductTile v-for="p in items" :key="p.id" :product="p" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.featured {
  position: relative;
  background: var(--color-paper);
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
.more-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-block: 8px;
  font-weight: 600;
  font-size: 15.5px;
  color: var(--color-lagoon-700);
  text-decoration: underline;
  text-decoration-color: rgb(23 107 107 / 0.35);
}
.more-link:hover {
  text-decoration-color: currentColor;
}
</style>
