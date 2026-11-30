<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useEntrepreneurs } from '@/composables/useEntrepreneurs'
import { workshopByKey } from '@/data/workshops'

const { t, tx, locale } = useLocalized()
const { approved } = useEntrepreneurs()
</script>

<template>
  <PageHero :title="t('nav.entrepreneurs')" :lede="t('entrepreneursPage.lede')" image="images/ws-sewing.webp">
    <p class="mt-4"><span class="tag-sample">{{ t('entrepreneursPage.sample') }}</span></p>
  </PageHero>

  <section class="band bg-sand-100" :aria-label="t('nav.entrepreneurs')">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page pt-16 pb-24 lg:pt-20 lg:pb-28">
      <ul class="cards">
        <li v-for="e in approved" :key="e.key" class="card">
          <RouterLink :to="`/${locale}/entrepreneurs/${e.key}`" class="card-media" tabindex="-1" aria-hidden="true">
            <img :src="e.image" alt="" loading="lazy" />
          </RouterLink>
          <div class="card-body">
            <h2 class="card-name">
              <RouterLink :to="`/${locale}/entrepreneurs/${e.key}`">{{ tx(e.name) }}</RouterLink>
            </h2>
            <p class="card-tag">{{ tx(e.tagline) }}</p>
            <p class="card-meta">{{ t('entrepreneursPage.from', { workshop: tx(workshopByKey(e.workshop).name) }) }}</p>
            <p class="chips">
              <span v-for="m in e.materials" :key="m">{{ t(`materials.${m}`) }}</span>
            </p>
            <RouterLink :to="`/${locale}/entrepreneurs/${e.key}`" class="link-more mt-auto">
              {{ t('entrepreneursPage.view') }}
              <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
            </RouterLink>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <section class="band bg-sea-900 cta-band" aria-labelledby="join-title">
    <WaveEdge :variant="3" class="band-edge text-sea-900" />
    <div class="container-page flex flex-wrap items-center justify-between gap-x-12 gap-y-6 pt-16 pb-24 lg:pb-28">
      <div class="max-w-[60ch]">
        <h2 id="join-title" class="h-section text-white">{{ t('entrepreneursPage.programTitle') }}</h2>
        <p class="mt-3 text-[16.5px] leading-8 text-sand-200">{{ t('entrepreneursPage.programText') }}</p>
      </div>
      <RouterLink :to="{ path: `/${locale}/innovation`, hash: '#apply' }" class="btn-coral">
        {{ t('entrepreneursPage.applyTitle') }}
        <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  gap: 24px;
}
@media (width >= 48rem) {
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width >= 80rem) {
  .cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 14px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-2);
}
.card-media img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}
.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 20px 20px;
}
.card-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
  line-height: 1.4;
}
.card-name a {
  color: var(--color-sea-800);
  text-decoration: none;
}
.card-name a:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-sand-400);
}
.card-tag {
  font-size: 15px;
  line-height: 1.7;
  color: rgb(15 76 92 / 0.86);
}
.card-meta {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}
.chips span {
  padding: 2px 9px;
  border-radius: 4px;
  background: var(--color-sand-200);
  font-size: 12.5px;
  font-weight: 600;
}
</style>
