<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import NewsCard from '@/components/ui/NewsCard.vue'
import PhotoGallery from '@/components/ui/PhotoGallery.vue'
import FilmCard from '@/components/ui/FilmCard.vue'
import { useLocalized } from '@/composables/useLocalized'
import { NEWS } from '@/data/news'
import { FILMS } from '@/data/media'

type Tab = 'all' | 'news' | 'article' | 'photos' | 'films'

const { t } = useLocalized()
const route = useRoute()
const router = useRouter()

const TABS: { key: Tab; label: string }[] = [
  { key: 'all', label: 'mediaPage.tabAll' },
  { key: 'news', label: 'mediaPage.tabNews' },
  { key: 'article', label: 'mediaPage.tabArticles' },
  { key: 'photos', label: 'mediaPage.tabPhotos' },
  { key: 'films', label: 'mediaPage.tabFilms' },
]

// The chosen tab lives in the URL, so a filtered view can be shared or reloaded.
const tab = computed<Tab>(() => {
  const q = String(route.query.type ?? 'all')
  return (TABS.some((x) => x.key === q) ? q : 'all') as Tab
})
function choose(key: Tab) {
  router.replace({ query: key === 'all' ? {} : { type: key } })
}

const stories = computed(() => (tab.value === 'news' || tab.value === 'article' ? NEWS.filter((n) => n.kind === tab.value) : NEWS))
const showStories = computed(() => ['all', 'news', 'article'].includes(tab.value))
const showPhotos = computed(() => tab.value === 'all' || tab.value === 'photos')
const showFilms = computed(() => tab.value === 'all' || tab.value === 'films')
</script>

<template>
  <PageHero :title="t('media.title')" :lede="t('media.lede')" image="images/ws-sewing-machine.webp">
    <p class="mt-4"><span class="tag-sample">{{ t('media.sample') }}</span></p>
  </PageHero>

  <section class="band bg-sand-100">
    <WaveEdge :variant="0" class="band-edge text-sand-100" />
    <div class="container-page pt-16 pb-24 lg:pt-20 lg:pb-28">
      <div class="tabs" role="group" :aria-label="t('mediaPage.filterAria')">
        <button
          v-for="x in TABS"
          :key="x.key"
          type="button"
          class="tab"
          :class="{ 'is-on': tab === x.key }"
          :aria-pressed="tab === x.key"
          @click="choose(x.key)"
        >
          {{ t(x.label) }}
        </button>
      </div>

      <div v-if="showStories" class="block-gap">
        <h2 class="h-sub">{{ t('mediaPage.newsTitle') }}</h2>
        <div class="cards">
          <NewsCard v-for="n in stories" :key="n.id" :item="n" />
        </div>
      </div>

      <div v-if="showFilms" class="block-gap">
        <h2 class="h-sub">{{ t('mediaPage.filmsTitle') }}</h2>
        <div class="films">
          <FilmCard v-for="f in FILMS" :key="f.id" :film="f" />
        </div>
      </div>

      <div v-if="showPhotos" class="block-gap">
        <h2 class="h-sub">{{ t('mediaPage.photosTitle') }}</h2>
        <PhotoGallery class="mt-6" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}
.tab {
  flex-shrink: 0;
  padding: 10px 18px;
  border-radius: 999px;
  background: var(--color-paper);
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.18);
  font-size: 15px;
  font-weight: 600;
  color: var(--color-sea-800);
  transition:
    background 0.2s,
    color 0.2s;
}
.tab:hover {
  box-shadow: inset 0 0 0 1.5px var(--color-sea-800);
}
.tab.is-on {
  background: var(--color-sea-800);
  color: #fff;
  box-shadow: none;
}
.block-gap {
  margin-top: 48px;
}
.cards {
  margin-top: 22px;
  display: grid;
  gap: 40px 28px;
}
@media (width >= 48rem) {
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width >= 64rem) {
  .cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.films {
  margin-top: 22px;
  display: grid;
  gap: 28px;
}
@media (width >= 48rem) {
  .films {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
