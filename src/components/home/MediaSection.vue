<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { NEWS, type NewsItem } from '@/data/news'
import { FILMS, PHOTOS } from '@/data/media'

const { t, tx, date, locale, isAr } = useLocalized()

const [lead, ...rest] = NEWS
const link = (n: NewsItem) => `/${locale.value}/news/${n.id}`
const longDate = (iso: string) => date(iso, { day: 'numeric', month: 'long', year: 'numeric' })

// Films play in place: the poster is swapped for the player on request.
const playing = ref<string | null>(null)

// Photo viewer
const SHOWN = 6
const dialog = ref<HTMLDialogElement | null>(null)
const index = ref(0)
const photo = computed(() => PHOTOS[index.value])

function openPhoto(i: number) {
  index.value = i
  dialog.value?.showModal()
}
function step(delta: number) {
  index.value = (index.value + delta + PHOTOS.length) % PHOTOS.length
}
function close() {
  dialog.value?.close()
}
function onKey(e: KeyboardEvent) {
  // in Arabic the album reads right to left, so the left arrow moves forward
  if (e.key === 'ArrowLeft') step(isAr.value ? 1 : -1)
  else if (e.key === 'ArrowRight') step(isAr.value ? -1 : 1)
}
function onDialogClick(e: MouseEvent) {
  if (e.target === dialog.value) close()
}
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
        <RouterLink :to="`/${locale}/news`" class="more-link">
          {{ t('media.allNews') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>

      <div class="news-grid">
        <article class="lead">
          <RouterLink :to="link(lead)" class="lead-media" tabindex="-1" aria-hidden="true">
            <img :src="lead.image" alt="" :style="{ objectPosition: lead.imagePosition }" loading="lazy" />
          </RouterLink>
          <p class="meta">
            <span class="kind" :class="`is-${lead.kind}`">{{ t(`media.${lead.kind}`) }}</span>
            <time :datetime="lead.date">{{ longDate(lead.date) }}</time>
          </p>
          <h3 class="lead-title">
            <RouterLink :to="link(lead)">{{ tx(lead.title) }}</RouterLink>
          </h3>
          <p class="lead-excerpt">{{ tx(lead.excerpt) }}</p>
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
        <RouterLink :to="`/${locale}/gallery`" class="more-link">
          {{ t('media.album', { n: PHOTOS.length }) }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>

      <div class="films">
        <figure v-for="f in FILMS" :key="f.id" class="film">
          <div class="film-frame">
            <video
              v-if="playing === f.id"
              :src="f.src"
              :poster="f.poster"
              class="film-media"
              controls
              autoplay
              playsinline
            />
            <button
              v-else
              type="button"
              class="film-poster"
              :aria-label="t('media.play', { title: tx(f.title) })"
              @click="playing = f.id"
            >
              <img :src="f.poster" alt="" class="film-media" loading="lazy" />
              <span class="play" aria-hidden="true">
                <span class="play-icon"><Play class="size-[18px] fill-current" /></span>
                <span dir="ltr">{{ f.duration }}</span>
              </span>
            </button>
          </div>
          <figcaption class="film-cap">
            <strong>{{ tx(f.title) }}</strong>
            <span>{{ t('media.illustrative') }}</span>
          </figcaption>
        </figure>
      </div>

      <ul class="photos" :aria-label="t('media.galleryAria')">
        <li v-for="(p, i) in PHOTOS.slice(0, SHOWN)" :key="p.src">
          <button type="button" class="photo" :aria-label="t('media.openPhoto', { caption: tx(p.caption) })" @click="openPhoto(i)">
            <img :src="p.src" alt="" :style="{ objectPosition: p.position }" loading="lazy" />
            <span v-if="i === SHOWN - 1 && PHOTOS.length > SHOWN" class="photo-more" aria-hidden="true">
              {{ t('media.morePhotos', { n: PHOTOS.length - SHOWN }) }}
            </span>
          </button>
        </li>
      </ul>
    </div>

    <dialog ref="dialog" class="lightbox" :aria-label="t('media.galleryAria')" @keydown="onKey" @click="onDialogClick">
      <button type="button" class="lb-close" :aria-label="t('media.close')" @click="close">
        <X class="size-6" aria-hidden="true" />
      </button>
      <figure class="lb-figure">
        <img :src="photo.src" :alt="tx(photo.caption)" />
        <figcaption class="lb-cap">
          <span>{{ tx(photo.caption) }}</span>
          <span class="shrink-0">{{ t('media.counter', { i: index + 1, n: PHOTOS.length }) }}</span>
        </figcaption>
      </figure>
      <button type="button" class="lb-btn lb-prev" :aria-label="t('media.prevPhoto')" @click="step(-1)">
        <ChevronLeft class="size-6 rtl:-scale-x-100" aria-hidden="true" />
      </button>
      <button type="button" class="lb-btn lb-next" :aria-label="t('media.nextPhoto')" @click="step(1)">
        <ChevronRight class="size-6 rtl:-scale-x-100" aria-hidden="true" />
      </button>
    </dialog>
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
.film-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 12px;
  background: var(--color-sea-950);
}
.film-poster {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}
.film-media {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
video.film-media {
  object-fit: contain;
}
.film-poster img {
  transition: transform 0.7s var(--ease-pour);
}
.film-poster:hover img {
  transform: scale(1.03);
}
.film-poster:focus-visible {
  outline-offset: -4px;
}
.play {
  position: absolute;
  bottom: 16px;
  inset-inline-start: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding-block: 6px;
  padding-inline: 6px 16px;
  border-radius: 999px;
  background: rgb(251 248 243 / 0.95);
  color: var(--color-sea-900);
  font-size: 14px;
  font-weight: 600;
  box-shadow: var(--shadow-depth-2);
}
.play-icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--color-sea-800);
  color: #fff;
}
.film-cap {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.film-cap strong {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17px;
}
.film-cap span {
  font-size: 13px;
  color: rgb(15 76 92 / 0.75);
}

.photos {
  margin-top: 30px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
@media (width >= 48rem) {
  .photos {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 14px;
  }
}
.photo {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 8px;
  background: var(--color-sand-200);
}
.photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease-pour);
}
.photo:hover img {
  transform: scale(1.05);
}
.photo:focus-visible {
  outline-offset: 2px;
}
.photo-more {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 8px;
  background: rgb(10 53 64 / 0.66);
  color: #fff;
  font-size: 14.5px;
  font-weight: 700;
  text-align: center;
}

.lightbox {
  width: min(1120px, calc(100vw - 24px));
  max-width: none;
  max-height: calc(100dvh - 24px);
  margin: auto;
  padding: 0;
  border: 0;
  background: transparent;
  color: #fff;
  overflow: visible;
}
.lightbox::backdrop {
  background: rgb(5 30 37 / 0.9);
}
.lb-figure {
  display: grid;
  justify-items: center;
  gap: 14px;
  padding-inline: 64px;
}
.lb-figure img {
  max-width: 100%;
  max-height: calc(100dvh - 140px);
  border-radius: 10px;
  object-fit: contain;
}
.lb-cap {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 18px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--color-sand-100);
}
.lb-btn,
.lb-close {
  position: fixed;
  display: grid;
  place-items: center;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: rgb(251 248 243 / 0.95);
  color: var(--color-sea-900);
  box-shadow: var(--shadow-depth-3);
  transition: background 0.2s;
}
.lb-btn:hover,
.lb-close:hover {
  background: #fff;
}
.lb-btn {
  top: 50%;
  translate: 0 -50%;
}
.lb-prev {
  inset-inline-start: 14px;
}
.lb-next {
  inset-inline-end: 14px;
}
.lb-close {
  top: 14px;
  inset-inline-end: 14px;
}
@media (width < 48rem) {
  .lb-figure {
    padding-inline: 0;
  }
  .lb-btn {
    top: auto;
    bottom: 14px;
    translate: none;
  }
}
</style>
