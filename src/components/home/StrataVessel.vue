<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useHeroPiece } from '@/composables/useHeroPiece'
import { useLocalized } from '@/composables/useLocalized'
import { strataSteps } from '@/data/materials'
import { rByKey } from '@/data/rs'
import { workshopByKey } from '@/data/workshops'

const { t, tx, price, num, pct } = useLocalized()
const { piece, index, total, poured, next, prev } = useHeroPiece()

const steps = computed(() => strataSteps(piece.value.materials.length))
const compositionLabel = computed(
  () => `${t('hero.composition')}: ${piece.value.materials.map((m) => `${tx(m.label)} ${pct(m.pct)}`).join('، ')}`,
)
</script>

<template>
  <div class="vessel-col">
    <figure class="vessel">
      <Transition name="swap" mode="out-in">
        <img
          :key="piece.id"
          :src="piece.image"
          :alt="tx(piece.name)"
          :style="{ objectPosition: piece.imagePosition }"
          class="vessel-img"
        />
      </Transition>
      <div class="strata" role="img" :aria-label="compositionLabel">
        <!-- poured bottom-up; each lower layer paints its wavy edge over the one above -->
        <div
          v-for="(m, i) in piece.materials"
          :key="piece.id + m.key"
          class="layer"
          :class="{ 'is-pouring': poured }"
          :style="{
            flexGrow: m.pct,
            zIndex: piece.materials.length - i,
            '--c': steps[i].bg,
            '--ink': steps[i].ink,
            '--i': i,
          }"
        >
          <WaveEdge :variant="i * 2 + index" class="layer-edge" />
          <span class="layer-label" aria-hidden="true">{{ tx(m.label) }} <b>{{ pct(m.pct) }}</b></span>
        </div>
      </div>
    </figure>

    <div class="chip" aria-live="polite">
      <p class="chip-name">{{ tx(piece.name) }}</p>
      <p class="chip-meta">{{ tx(workshopByKey(piece.workshop).name) }}</p>
      <div class="chip-row">
        <p class="chip-price">
          {{ price(piece.price) }} <small>{{ t('currency') }}</small>
        </p>
        <span class="chip-stock">{{ piece.stock === 1 ? t('hero.onlyOne') : t('hero.inStock', { n: piece.stock }) }}</span>
      </div>
      <p class="chip-saved">{{ t('hero.saved', { kg: num(piece.kgSaved, 1) }) }}</p>
      <p class="chip-r">
        {{ t('hero.madeBy') }} <b>{{ tx(rByKey(piece.r).name) }}</b>
      </p>
    </div>

    <div class="pager">
      <button type="button" :aria-label="t('a11y.prev')" @click="prev">
        <ChevronLeft class="size-5 rtl:-scale-x-100" aria-hidden="true" />
      </button>
      <span class="pager-count">{{ t('hero.piece', { i: index + 1, n: total }) }}</span>
      <button type="button" :aria-label="t('a11y.next')" @click="next">
        <ChevronRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<style scoped>
.vessel-col {
  position: relative;
}

.vessel {
  position: relative;
  aspect-ratio: 470 / 560;
  width: 100%;
  border-radius: 999px 999px 24px 24px;
  overflow: hidden;
  background: var(--color-sand-100);
  box-shadow:
    0 0 0 1.5px rgb(15 76 92 / 0.16),
    inset 0 0 0 6px rgb(255 255 255 / 0.35),
    var(--shadow-depth-2);
}
.vessel-img {
  position: absolute;
  inset: 0 0 auto 0;
  width: 100%;
  height: 62%;
  object-fit: cover;
}

.strata {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 46%;
  display: flex;
  flex-direction: column-reverse;
}
.layer {
  position: relative;
  flex-basis: 0;
  min-height: 0;
  background: var(--c);
  display: flex;
  align-items: center;
  padding-inline: 24px;
}
.layer-edge {
  position: absolute;
  inset-inline: 0;
  top: -13px;
  height: 14px;
  color: var(--c);
  /* the 2px surface gap between poured layers */
  filter: drop-shadow(0 -2px 0 var(--color-paper));
}
.layer-label {
  position: relative;
  color: var(--ink);
  font-size: 19px;
  font-weight: 700;
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.layer-label b {
  font-size: 20px;
  font-weight: 800;
}
.is-pouring {
  animation: pour 0.9s var(--ease-pour) both;
  animation-delay: calc(var(--i) * 110ms);
}
@keyframes pour {
  from {
    clip-path: inset(100% 0 0 0);
  }
  to {
    clip-path: inset(-26px 0 0 0);
  }
}

.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.35s var(--ease-pour);
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
}

/* The tag hangs at the vessel's outer shoulder, clear of the piece's subject. */
.chip {
  position: absolute;
  top: 6%;
  inset-inline-end: 14px;
  z-index: 5;
  width: 250px;
  padding: 14px 18px;
  border-radius: 8px;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-3);
}
@media (width >= 90rem) {
  .chip {
    inset-inline-end: -28px;
  }
}
.chip-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
  line-height: 1.35;
}
.chip-meta {
  margin-top: 2px;
  font-size: 13px;
  color: rgb(15 76 92 / 0.72);
}
.chip-row {
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.chip-price {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 20px;
  white-space: nowrap;
}
.chip-price small {
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
}
.chip-stock {
  white-space: nowrap;
  padding: 4px 9px;
  border-radius: 4px;
  background: var(--color-sand-200);
  font-size: 12.5px;
  font-weight: 600;
}
.chip-saved {
  margin-top: 9px;
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.chip-r {
  margin-top: 8px;
  padding-top: 8px;
  border-top: 1px solid rgb(15 76 92 / 0.1);
  font-size: 13px;
  color: rgb(15 76 92 / 0.8);
}
.chip-r b {
  color: var(--color-sea-800);
}

/* Carousel control sits on the photo's inner corner, just above the first poured seam. */
.pager {
  position: absolute;
  z-index: 5;
  top: calc(54% - 64px);
  inset-inline-start: 16px;
  display: flex;
  align-items: center;
  padding: 3px;
  border-radius: 999px;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-2);
}
.pager button {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  color: var(--color-sea-800);
  transition: background 0.2s;
}
.pager button:hover {
  background: var(--color-sand-100);
}
.pager-count {
  min-width: 48px;
  text-align: center;
  font-size: 13px;
  font-weight: 600;
}

/* Phones: a compact price tag rides on the photo so name and price reach the fold;
   the pager steps below the vessel. */
@media (width < 40rem) {
  .chip {
    top: auto;
    bottom: 49%;
    inset-inline-end: 10px;
    width: auto;
    max-width: 240px;
    padding: 10px 14px;
  }
  .chip-meta,
  .chip-saved,
  .chip-r {
    display: none;
  }
  .chip-name {
    font-size: 16px;
  }
  .chip-row {
    margin-top: 6px;
  }
  .layer-label {
    font-size: 17px;
  }
  .layer-label b {
    font-size: 19px;
  }
  .pager {
    position: static;
    width: max-content;
    margin: 14px auto 0;
  }
}
</style>
