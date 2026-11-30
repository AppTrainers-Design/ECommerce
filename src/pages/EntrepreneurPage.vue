<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import ProductTile from '@/components/home/ProductTile.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useEntrepreneurs } from '@/composables/useEntrepreneurs'
import { workshopByKey } from '@/data/workshops'
import { productById } from '@/data/products'

const { t, tx, locale } = useLocalized()
const route = useRoute()
const { byKey } = useEntrepreneurs()

const e = computed(() => byKey(String(route.params.key)))
const products = computed(() => (e.value?.products ?? []).map((id) => productById(id)).filter((p) => !!p))
</script>

<template>
  <div v-if="!e" class="container-page py-24 text-center">
    <p class="h-sub">{{ t('admin.table.empty') }}</p>
    <RouterLink :to="`/${locale}/entrepreneurs`" class="btn-line mt-6">{{ t('entrepreneursPage.back') }}</RouterLink>
  </div>

  <template v-else>
    <section class="container-page top" aria-labelledby="ent-name">
      <nav class="crumbs" :aria-label="t('a11y.breadcrumb')">
        <ol>
          <li><RouterLink :to="`/${locale}`">{{ t('nav.home') }}</RouterLink></li>
          <li><RouterLink :to="`/${locale}/entrepreneurs`">{{ t('nav.entrepreneurs') }}</RouterLink></li>
          <li aria-current="page">{{ tx(e.name) }}</li>
        </ol>
      </nav>

      <div class="layout">
        <img :src="e.image" alt="" class="hero-img" />
        <div class="min-w-0">
          <h1 id="ent-name" class="name">{{ tx(e.name) }}</h1>
          <p class="tagline">{{ tx(e.tagline) }}</p>
          <p class="meta">
            <RouterLink :to="{ path: `/${locale}/workshops`, hash: `#ws-${e.workshop}` }">
              {{ t('entrepreneursPage.from', { workshop: tx(workshopByKey(e.workshop).name) }) }}
            </RouterLink>
          </p>
          <p class="chips" :aria-label="t('entrepreneursPage.materials')">
            <span v-for="m in e.materials" :key="m">{{ t(`materials.${m}`) }}</span>
          </p>
          <div class="story">
            <p v-for="(para, i) in e.story" :key="i">{{ tx(para) }}</p>
            <p v-if="!e.story.length">{{ t('entrepreneursPage.newProfile') }}</p>
          </div>
          <RouterLink :to="`/${locale}/contact`" class="link-more mt-5">
            {{ t('entrepreneursPage.contact') }}
            <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="band bg-sand-100" aria-labelledby="ent-products">
      <WaveEdge :variant="2" class="band-edge text-sand-100" />
      <div class="container-page pt-16 pb-24 lg:pt-20 lg:pb-28">
        <h2 id="ent-products" class="h-section">{{ t('entrepreneursPage.products') }}</h2>
        <div v-if="products.length" class="grid">
          <ProductTile v-for="p in products" :key="p!.id" :product="p!" />
        </div>
        <p v-else class="mt-4 text-[16px] text-sea-800/80">{{ t('entrepreneursPage.noProducts') }}</p>
        <RouterLink :to="`/${locale}/entrepreneurs`" class="link-more mt-10">{{ t('entrepreneursPage.back') }}</RouterLink>
      </div>
    </section>
  </template>
</template>

<style scoped>
.top {
  padding-block: 26px 72px;
}
.crumbs ol {
  display: flex;
  flex-wrap: wrap;
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.76);
}
.crumbs li + li::before {
  content: '/';
  margin-inline: 8px;
  color: rgb(15 76 92 / 0.45);
}
.crumbs a {
  color: var(--color-lagoon-700);
  text-decoration: none;
}
.layout {
  margin-top: 24px;
  display: grid;
  gap: 32px;
}
@media (width >= 64rem) {
  .layout {
    grid-template-columns: 380px minmax(0, 1fr);
    gap: 64px;
    align-items: start;
  }
}
.hero-img {
  width: 100%;
  max-width: 420px;
  aspect-ratio: 380 / 440;
  object-fit: cover;
  border-radius: 999px 999px 18px 18px;
  box-shadow:
    0 0 0 1.5px rgb(15 76 92 / 0.14),
    var(--shadow-depth-2);
}
.name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.9rem, 1.3rem + 2vw, 2.8rem);
  line-height: 1.3;
}
.tagline {
  margin-top: 8px;
  font-size: clamp(1.1rem, 1rem + 0.4vw, 1.3rem);
  font-weight: 500;
  line-height: 1.7;
}
.meta {
  margin-top: 10px;
}
.meta a {
  font-size: 14.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.chips {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.chips span {
  padding: 2px 9px;
  border-radius: 4px;
  background: var(--color-sand-200);
  font-size: 12.5px;
  font-weight: 600;
}
.story {
  margin-top: 22px;
  max-width: 64ch;
  display: grid;
  gap: 14px;
  font-size: 17px;
  line-height: 1.9;
}
.grid {
  margin-top: 32px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 20px;
}
@media (width >= 64rem) {
  .grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 48px 32px;
  }
}
</style>
