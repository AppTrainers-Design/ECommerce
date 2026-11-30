<script setup lang="ts">
import { ref } from 'vue'
import { Play } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import type { Film } from '@/data/media'

/** A film that plays in place: the poster gives way to the player on request. */
interface Props {
  film: Film
}
defineProps<Props>()

const { t, tx } = useLocalized()
const playing = ref(false)
</script>

<template>
  <figure class="film">
    <div class="film-frame">
      <video v-if="playing" :src="film.src" :poster="film.poster" class="film-media" controls autoplay playsinline />
      <button v-else type="button" class="film-poster" :aria-label="t('media.play', { title: tx(film.title) })" @click="playing = true">
        <img :src="film.poster" alt="" class="film-media" loading="lazy" />
        <span class="play" aria-hidden="true">
          <span class="play-icon"><Play class="size-[18px] fill-current" /></span>
          <span dir="ltr">{{ film.duration }}</span>
        </span>
      </button>
    </div>
    <figcaption class="film-cap">
      <strong>{{ tx(film.title) }}</strong>
      <span>{{ t('media.illustrative') }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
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
</style>
