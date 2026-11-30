<script setup lang="ts">
import { computed } from 'vue'
import { useLocalized } from '@/composables/useLocalized'
import type { NewsItem } from '@/data/news'

interface Props {
  item: NewsItem
}
const props = defineProps<Props>()

const { t, tx, date, locale } = useLocalized()
const link = computed(() => `/${locale.value}/media/${props.item.id}`)
</script>

<template>
  <article class="card">
    <RouterLink :to="link" class="card-media" tabindex="-1" aria-hidden="true">
      <img :src="item.image" alt="" :style="{ objectPosition: item.imagePosition }" loading="lazy" />
    </RouterLink>
    <p class="meta">
      <span class="kind" :class="`is-${item.kind}`">{{ t(`media.${item.kind}`) }}</span>
      <time :datetime="item.date">{{ date(item.date, { day: 'numeric', month: 'long', year: 'numeric' }) }}</time>
      <span v-if="item.readMin">{{ t('media.readMin', { n: item.readMin }) }}</span>
    </p>
    <h3 class="card-title">
      <RouterLink :to="link">{{ tx(item.title) }}</RouterLink>
    </h3>
    <p class="card-excerpt">{{ tx(item.excerpt) }}</p>
  </article>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.card-media {
  display: block;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 12px;
  background: var(--color-sand-200);
}
.card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease-pour);
}
.card:hover .card-media img {
  transform: scale(1.03);
}
.meta {
  margin-top: 14px;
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
.card-title {
  margin-top: 10px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
  line-height: 1.5;
}
.card-title a {
  color: var(--color-sea-800);
  text-decoration: none;
}
.card-title a:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-sand-400);
}
.card-excerpt {
  margin-top: 8px;
  font-size: 15px;
  line-height: 1.8;
  color: rgb(15 76 92 / 0.84);
}
</style>
