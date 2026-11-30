<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useSectionLink } from '@/composables/useSectionLink'
import { useActiveWorkshop } from '@/composables/useActiveWorkshop'
import { WORKSHOPS, type WorkshopKey } from '@/data/workshops'

const { t, tx } = useLocalized()
const { href, go } = useSectionLink()
const { active } = useActiveWorkshop()

const COAST = 'images/coast-boat-dusk.webp'

/** Seven poured strata, light sand on top to deep sea below. Every layer prints its own name. */
const RAMP = [
  { bg: 'var(--color-sand-150)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-sand-400)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-ochre-500)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-lagoon-200)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-lagoon-600)', ink: '#FFFFFF' },
  { bg: 'var(--color-sea-800)', ink: '#FFFFFF' },
  { bg: 'var(--color-sea-950)', ink: '#FFFFFF' },
]

// Tap or click pins a layer; a mouse hover or keyboard focus previews one.
const pinned = ref<WorkshopKey | null>(null)
const previewed = ref<WorkshopKey | null>(null)
const shownKey = computed(() => previewed.value ?? pinned.value)
const shown = computed(() => WORKSHOPS.find((w) => w.key === shownKey.value) ?? null)

function toggle(key: WorkshopKey) {
  pinned.value = pinned.value === key ? null : key
}
function onPointerEnter(e: PointerEvent, key: WorkshopKey) {
  if (e.pointerType === 'mouse') previewed.value = key
}
function onFocus(e: FocusEvent, key: WorkshopKey) {
  if ((e.target as HTMLElement).matches(':focus-visible')) previewed.value = key
}
function visit(e: MouseEvent) {
  if (shown.value) active.value = shown.value.key
  go(e, 'workshops')
}

onMounted(() => {
  // warm the workshop photos, so the first pour into the window is instant
  const warm = () =>
    WORKSHOPS.forEach((w) => {
      const img = new Image()
      img.src = w.image
    })
  if ('requestIdleCallback' in window) window.requestIdleCallback(warm)
  else setTimeout(warm, 1500)
})
</script>

<template>
  <div class="vessel-col">
    <figure class="vessel">
      <Transition name="pour-in">
        <img
          :key="shown?.key ?? 'coast'"
          :src="shown?.image ?? COAST"
          alt=""
          class="window"
          :class="{ 'is-coast': !shown }"
        />
      </Transition>

      <ol class="strata" :aria-label="t('centre.vesselAria')">
        <li v-for="(w, i) in WORKSHOPS" :key="w.key" :style="{ zIndex: i + 1 }">
          <button
            type="button"
            class="layer"
            :class="{ 'is-on': shownKey === w.key }"
            :style="{ '--c': RAMP[i].bg, '--ink': RAMP[i].ink }"
            :aria-pressed="pinned === w.key"
            @pointerenter="onPointerEnter($event, w.key)"
            @pointerleave="previewed = null"
            @focus="onFocus($event, w.key)"
            @blur="previewed = null"
            @click="toggle(w.key)"
          >
            <WaveEdge :variant="i" class="layer-edge" />
            <span class="layer-label">{{ tx(w.name) }}</span>
            <ArrowRight class="layer-go size-4 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </li>
      </ol>
    </figure>

    <div class="chip" aria-live="polite">
      <template v-if="shown">
        <p class="chip-name">{{ tx(shown.name) }}</p>
        <p class="chip-text">{{ t('centre.makes', { list: tx(shown.makes) }) }}</p>
        <a :href="href('workshops')" class="chip-link" @click="visit">
          {{ t('centre.visit') }}
          <ArrowRight class="size-4 rtl:-scale-x-100" aria-hidden="true" />
        </a>
      </template>
      <template v-else>
        <p class="chip-name">{{ t('centre.chipPlace') }}</p>
        <p class="chip-text">{{ t('centre.chipHint') }}</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.vessel-col {
  position: relative;
}

.vessel {
  position: relative;
  aspect-ratio: 470 / 600;
  width: 100%;
  border-radius: 999px 999px 24px 24px;
  overflow: hidden;
  background: var(--color-sand-100);
  box-shadow:
    0 0 0 1.5px rgb(15 76 92 / 0.16),
    inset 0 0 0 6px rgb(255 255 255 / 0.35),
    var(--shadow-depth-2);
}
.window {
  position: absolute;
  inset: 0 0 auto 0;
  width: 100%;
  height: 56%;
  object-fit: cover;
}
.window.is-coast {
  object-position: 50% 62%;
}
.pour-in-enter-active {
  transition:
    opacity 0.5s var(--ease-pour),
    transform 1.1s var(--ease-pour);
}
.pour-in-leave-active {
  transition: opacity 0.5s var(--ease-pour);
}
.pour-in-enter-from {
  opacity: 0;
  transform: scale(1.06);
}
.pour-in-leave-to {
  opacity: 0;
}

.strata {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 50%;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
}
.strata > li {
  position: relative;
  flex: 1 1 0;
  min-height: 0;
  display: flex;
}
.layer {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding-inline: 26px;
  background: var(--c);
  color: var(--ink);
  text-align: start;
  transition: filter 0.25s;
}
.layer:hover,
.layer.is-on {
  filter: brightness(1.06);
}
.layer:focus-visible {
  outline: 2.5px solid var(--ink);
  outline-offset: -6px;
  border-radius: 6px;
}
.layer-edge {
  position: absolute;
  inset-inline: 0;
  top: -11px;
  height: 12px;
  color: var(--c);
  /* the 2px surface gap between poured layers */
  filter: drop-shadow(0 -2px 0 var(--color-paper));
  transform-origin: bottom;
  transition: transform 0.45s var(--ease-pour);
}
/* choosing a workshop pours a little more of its layer: the edge rises, nothing below moves */
.layer.is-on .layer-edge {
  transform: scaleY(1.75);
}
.layer-label {
  position: relative;
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.25;
}
.layer-go {
  position: relative;
  margin-inline-start: auto;
  opacity: 0;
  transition: opacity 0.25s;
}
.layer.is-on .layer-go {
  opacity: 1;
}

/* The tag hangs at the vessel's outer shoulder, clear of the window's subject. */
.chip {
  position: absolute;
  top: 6%;
  inset-inline-end: 14px;
  z-index: 10;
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
.chip-text {
  margin-top: 4px;
  font-size: 13.5px;
  line-height: 1.65;
  color: rgb(15 76 92 / 0.8);
}
.chip-link {
  margin-top: 10px;
  padding-top: 9px;
  border-top: 1px solid rgb(15 76 92 / 0.1);
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
  text-decoration: none;
}
.chip-link:hover {
  text-decoration: underline;
}

/* Phones: thinner strata, smaller labels, and the tag rides low on the window. */
@media (width < 40rem) {
  .layer {
    padding-inline: 20px;
  }
  .layer-label {
    font-size: 14px;
  }
  .chip {
    top: auto;
    bottom: 53%;
    inset-inline-end: 10px;
    width: auto;
    max-width: 230px;
    padding: 10px 14px;
  }
  .chip-name {
    font-size: 15.5px;
  }
  .chip-text {
    font-size: 12.5px;
  }
}
</style>
