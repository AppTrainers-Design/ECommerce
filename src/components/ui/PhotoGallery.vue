<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight, X } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { PHOTOS } from '@/data/media'

/** The album as a strip (home) or a full grid (media page), opening into a photo viewer. */
interface Props {
  /** show only the first n photos; the last tile then counts the rest */
  limit?: number
}
const props = defineProps<Props>()

const { t, tx, isAr } = useLocalized()

const shown = computed(() => (props.limit ? PHOTOS.slice(0, props.limit) : PHOTOS))
const hidden = computed(() => PHOTOS.length - shown.value.length)

const dialog = ref<HTMLDialogElement | null>(null)
const index = ref(0)
const photo = computed(() => PHOTOS[index.value])

function open(i: number) {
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
  <div>
    <ul class="photos" :class="{ 'is-strip': limit }" :aria-label="t('media.galleryAria')">
      <li v-for="(p, i) in shown" :key="p.src">
        <button type="button" class="photo" :aria-label="t('media.openPhoto', { caption: tx(p.caption) })" @click="open(i)">
          <img :src="p.src" alt="" :style="{ objectPosition: p.position }" loading="lazy" />
          <span v-if="i === shown.length - 1 && hidden > 0" class="photo-more" aria-hidden="true">
            {{ t('media.morePhotos', { n: hidden }) }}
          </span>
        </button>
        <p v-if="!limit" class="photo-cap">{{ tx(p.caption) }}</p>
      </li>
    </ul>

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
  </div>
</template>

<style scoped>
.photos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 14px;
}
@media (width >= 48rem) {
  .photos {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (width >= 64rem) {
  .photos {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 28px 18px;
  }
}
.photos.is-strip {
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
@media (width >= 48rem) {
  .photos.is-strip {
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
.photo-cap {
  margin-top: 8px;
  font-size: 13.5px;
  line-height: 1.6;
  color: rgb(15 76 92 / 0.82);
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
