<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowRight, Link2 } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import NewsCard from '@/components/ui/NewsCard.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useToast } from '@/stores/useToast'
import { useContent } from '@/stores/useContent'
import ShareRow from '@/components/ui/ShareRow.vue'

const { t, tx, date, locale } = useLocalized()
const route = useRoute()
const router = useRouter()
const { show } = useToast()

const { byId, published } = useContent()
// drafts and archived items open only as an admin preview (?preview=1)
const preview = computed(() => route.query.preview === '1')
const item = computed(() => {
  const i = byId(String(route.params.id))
  return i && (i.status === 'published' || preview.value) ? i : undefined
})
const related = computed(() => published.value.filter((n) => n.id !== item.value?.id).slice(0, 3))

// an unknown story goes back to the media centre rather than showing an empty page
watchEffect(() => {
  if (!item.value) router.replace(`/${locale.value}/media`)
})

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    show(t('article.copied'))
  } catch {
    /* clipboard blocked: nothing to do */
  }
}
</script>

<template>
  <template v-if="item">
    <article class="container-page art" aria-labelledby="art-title">
      <nav class="crumbs" :aria-label="t('a11y.breadcrumb')">
        <ol>
          <li>
            <RouterLink :to="`/${locale}`">{{ t('nav.home') }}</RouterLink>
          </li>
          <li>
            <RouterLink :to="`/${locale}/media`">{{ t('media.title') }}</RouterLink>
          </li>
          <li aria-current="page">{{ tx(item.title) }}</li>
        </ol>
      </nav>

      <p v-if="preview && item.status !== 'published'" class="preview">{{ t('article.preview', { status: t(`admin.content.${item.status}`) }) }}</p>
      <p class="meta">
        <span class="kind" :class="`is-${item.kind}`">{{ t(`media.${item.kind}`) }}</span>
        <time :datetime="item.date">{{ date(item.date, { day: 'numeric', month: 'long', year: 'numeric' }) }}</time>
        <span v-if="item.readMin">{{ t('media.readMin', { n: item.readMin }) }}</span>
      </p>
      <h1 id="art-title" class="art-title">{{ tx(item.title) }}</h1>
      <p class="art-lede">{{ tx(item.excerpt) }}</p>

      <img :src="item.image" alt="" class="art-img" :style="{ objectPosition: item.imagePosition }" />

      <div class="art-body">
        <p v-for="(para, i) in item.body" :key="i">{{ tx(para) }}</p>
      </div>
      <p class="art-note">{{ t('article.sample') }}</p>

      <ShareRow :title="tx(item.title)" class="mt-6" />
      <div class="art-actions">
        <button type="button" class="copy" @click="copyLink">
          <Link2 class="size-[18px]" aria-hidden="true" />
          {{ t('article.copy') }}
        </button>
        <RouterLink :to="`/${locale}/media`" class="link-more">
          {{ t('article.back') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>
    </article>

    <section class="band bg-sand-100" aria-labelledby="related-title">
      <WaveEdge :variant="1" class="band-edge text-sand-100" />
      <div class="container-page pt-16 pb-24 lg:pt-20 lg:pb-28">
        <h2 id="related-title" class="h-sub">{{ t('article.related') }}</h2>
        <div class="cards">
          <NewsCard v-for="n in related" :key="n.id" :item="n" />
        </div>
      </div>
    </section>
  </template>
</template>

<style scoped>
.art {
  max-width: 860px;
  padding-block: 28px 80px;
}
@media (width >= 80rem) {
  .art {
    padding-inline: 0;
  }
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
.crumbs a:hover {
  text-decoration: underline;
}
.crumbs [aria-current] {
  max-width: 30ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.preview {
  margin-top: 18px;
  padding: 10px 14px;
  border-radius: 8px;
  background: var(--color-ochre-500);
  color: var(--color-sea-900);
  font-weight: 700;
  font-size: 14px;
}
.meta {
  margin-top: 26px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 14px;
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
.art-title {
  margin-top: 14px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.8rem, 1.2rem + 2.4vw, 2.9rem);
  line-height: 1.3;
}
.art-lede {
  margin-top: 14px;
  font-size: clamp(1.1rem, 1rem + 0.4vw, 1.3rem);
  font-weight: 500;
  line-height: 1.8;
  color: rgb(15 76 92 / 0.88);
}
.art-img {
  margin-top: 30px;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 14px;
  box-shadow: var(--shadow-depth-2);
}
.art-body {
  margin-top: 30px;
  max-width: 68ch;
  display: grid;
  gap: 18px;
  font-size: 17.5px;
  line-height: 1.95;
}
.art-note {
  margin-top: 26px;
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.72);
}
.art-actions {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid rgb(15 76 92 / 0.14);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
}
.copy {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.22);
  font-size: 15px;
  font-weight: 600;
  color: var(--color-sea-800);
}
.copy:hover {
  background: var(--color-sand-100);
}
.cards {
  margin-top: 22px;
  display: grid;
  gap: 40px 28px;
}
@media (width >= 48rem) {
  .cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>
