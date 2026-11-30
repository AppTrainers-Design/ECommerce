<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import PhotoGallery from '@/components/ui/PhotoGallery.vue'
import { useLocalized } from '@/composables/useLocalized'
import { computed } from 'vue'
import type { NewsItem } from '@/data/news'
import { useContent } from '@/stores/useContent'
import { PHOTOS } from '@/data/media'

const { t, tx, date, locale } = useLocalized()

const { published } = useContent()
const lead = computed(() => published.value[0])
const rest = computed(() => published.value.slice(1, 4))
const link = (n: NewsItem) => `/${locale.value}/media/${n.id}`
const longDate = (iso: string) => date(iso, { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <section id="media" class="media" aria-labelledby="media-title">
    <WaveEdge :variant="0" class="section-edge text-sand-100" />
    <div class="container-page py-20 lg:py-24">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div class="max-w-[58ch]">
          <h2 id="media-title" class="section-title">{{ t('media.title') }}</h2>
          <p class="mt-3 text-[16.5px] leading-8 text-sea-800/85">
            {{ t('media.lede') }}
            <span class="synthetic">{{ t('media.sample') }}</span>
          </p>
        </div>
        <RouterLink :to="`/${locale}/media`" class="more-link">
          {{ t('media.allNews') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>

      <div class="news-grid">
        <article v-if="lead" class="lead">
          <RouterLink :to="link(lead!)" class="lead-media" tabindex="-1" aria-hidden="true">
            <img :src="lead!.image" alt="" :style="{ objectPosition: lead!.imagePosition }" loading="lazy" />
          </RouterLink>
          <p class="meta">
            <span class="kind" :class="`is-${lead!.kind}`">{{ t(`media.${lead!.kind}`) }}</span>
            <time :datetime="lead!.date">{{ longDate(lead!.date) }}</time>
          </p>
          <h3 class="lead-title">
            <RouterLink :to="link(lead!)">{{ tx(lead!.title) }}</RouterLink>
          </h3>
          <p class="lead-excerpt">{{ tx(lead!.excerpt) }}</p>
        </article>

        <ul class="news-list">
          <li v-for="n in rest" :key="n.id">
            <article class="item">
              <img :src="n.image" alt="" class="item-img" :style="{ objectPosition: n.imagePosition }" loading="lazy" />
              <div class="min-w-0">
                <p class="meta">
                  <span class="kind" :class="`is-${n.kind}`">{{ t(`media.${n.kind}`) }}</span>
                  <time :datetime="n.date">{{ longDate(n.date) }}</time>
                  <span v-if="n.readMin">{{ t('media.readMin', { n: n.readMin }) }}</span>
                </p>
                <h3 class="item-title">
                  <RouterLink :to="link(n)">{{ tx(n.title) }}</RouterLink>
                </h3>
              </div>
            </article>
          </li>
        </ul>
      </div>

      <div class="pv-head">
        <h3 class="sub-title">{{ t('media.photosTitle') }}</h3>
        <RouterLink :to="{ path: `/${locale}/media`, query: { type: 'photos' } }" class="more-link">
          {{ t('media.album', { n: PHOTOS.length }) }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>

      <PhotoGallery :limit="6" class="mt-6" />
    </div>

  </section>
</template>

<style scoped>
.media {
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
.sub-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.2rem, 1.05rem + 0.5vw, 1.45rem);
}
.synthetic {
  display: inline-block;
  margin-inline-start: 6px;
  padding: 1px 8px;
  border-radius: 4px;
  background: var(--color-sand-200);
  color: var(--color-sea-800);
  font-weight: 600;
  font-size: 12.5px;
  line-height: 1.9;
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

.news-grid {
  margin-top: 40px;
  display: grid;
  gap: 36px;
}
@media (width >= 64rem) {
  .news-grid {
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 56px;
  }
}
.lead-media {
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 12px;
  background: var(--color-sand-200);
}
.lead-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease-pour);
}
.lead:hover .lead-media img {
  transform: scale(1.03);
}
.meta {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.8);
}
.kind {
  padding: 2px 9px;
  border-radius: 4px;
  font-size: 12.5px;
  font-weight: 600;
}
.kind.is-news {
  background: var(--color-sea-800);
  color: #fff;
}
.kind.is-article {
  background: var(--color-sand-400);
  color: var(--color-sea-900);
}
.lead-title {
  margin-top: 10px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.3rem, 1.1rem + 0.8vw, 1.75rem);
  line-height: 1.45;
}
.lead-title a,
.item-title a {
  color: var(--color-sea-800);
  text-decoration: none;
}
.lead-title a:hover,
.item-title a:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-sand-400);
}
.lead-excerpt {
  margin-top: 10px;
  max-width: 62ch;
  font-size: 16px;
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}
.news-list {
  border-top: 2px solid var(--color-sea-800);
}
.item {
  display: grid;
  grid-template-columns: 104px minmax(0, 1fr);
  gap: 18px;
  align-items: start;
  padding-block: 20px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
}
.item-img {
  width: 104px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
}
.item .meta {
  margin-top: 0;
}
.item-title {
  margin-top: 8px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17px;
  line-height: 1.55;
}

.pv-head {
  margin-top: 76px;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px 32px;
}
</style>
