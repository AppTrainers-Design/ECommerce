<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { SECTION_OFFSET, scrollToSection } from '@/composables/useSectionLink'
import { FACILITIES, type FacilityKey } from '@/data/facilities'
import { WORKSHOP_STRATA } from '@/data/workshops'

interface Props {
  /** home page: names and facts only, with a link to the Facilities page */
  compact?: boolean
  /** the Facilities page has its own page title */
  showHead?: boolean
}
withDefaults(defineProps<Props>(), { compact: false, showHead: true })

const { t, tx, locale, isAr } = useLocalized()

interface Box {
  x: number
  y: number
  w: number
  h: number
}

/** Illustrative plan (viewBox 600 x 440), not to scale. The collection points sit off-site. */
const ZONES: Partial<Record<FacilityKey, Box>> = {
  hall: { x: 22, y: 22, w: 352, h: 244 },
  training: { x: 386, y: 22, w: 192, h: 150 },
  lab: { x: 386, y: 184, w: 192, h: 118 },
  bank: { x: 22, y: 278, w: 170, h: 140 },
  showroom: { x: 204, y: 278, w: 170, h: 140 },
}
const ENTRANCE: Box = { x: 386, y: 314, w: 192, h: 104 }

/** The seven workshop bays inside the hall, filled with the hero's strata colours when lit. */
const BAY_FILLS = WORKSHOP_STRATA.map((s) => s.bg)
const BAYS: Box[] = [
  ...[0, 1, 2, 3].map((i) => ({ x: 36 + i * 83, y: 84, w: 75, h: 82 })),
  ...[0, 1, 2].map((i) => ({ x: 36 + i * (102.67 + 8), y: 174, w: 102.67, h: 80 })),
]

const onPlan = computed(() =>
  FACILITIES.filter((f) => ZONES[f.key]).map((f) => {
    const box = ZONES[f.key]!
    return {
      ...f,
      box,
      badgeX: isAr.value ? box.x + box.w - 26 : box.x + 26,
      labelY: f.key === 'hall' ? box.y + 38 : box.y + box.h / 2 + 12,
    }
  }),
)

// A pointer over a row or zone lights it; a tap on a zone pins it and brings its row into view.
const selected = ref<FacilityKey>('hall')
const hovered = ref<FacilityKey | null>(null)
const lit = computed(() => hovered.value ?? selected.value)

function onEnter(e: PointerEvent, key: FacilityKey) {
  if (e.pointerType === 'mouse') hovered.value = key
}
function pick(key: FacilityKey) {
  selected.value = key
  if (window.matchMedia('(width < 64rem)').matches) {
    const row = document.getElementById(`fac-${key}`)
    if (row) window.scrollTo({ top: row.getBoundingClientRect().top + window.scrollY - SECTION_OFFSET, behavior: 'smooth' })
  }
}
</script>

<template>
  <section id="facilities" class="facilities" aria-labelledby="fac-title">
    <WaveEdge :variant="2" class="section-edge text-paper" />
    <div class="container-page" :class="showHead ? 'py-20 lg:py-24' : 'pb-20 lg:pb-24'">
      <div v-if="showHead" class="max-w-[60ch]">
        <h2 id="fac-title" class="section-title">{{ t('facilities.title') }}</h2>
        <p class="mt-3 text-[16.5px] leading-8 text-sea-800/85">{{ t('facilities.lede') }}</p>
      </div>

      <div class="fac-grid" :class="{ 'mt-11': showHead }">
        <figure class="plan-wrap">
          <svg viewBox="0 0 600 440" class="plan" role="img" :aria-label="t('facilities.planAria')">
            <rect x="8" y="8" width="584" height="424" rx="18" class="shell" />
  
            <rect x="452" y="424" width="60" height="16" class="door" />

            <g
              v-for="f in onPlan"
              :key="f.key"
              class="zone"
              :class="{ 'is-on': lit === f.key }"
              aria-hidden="true"
              @pointerenter="onEnter($event, f.key)"
              @pointerleave="hovered = null"
              @click="pick(f.key)"
            >
              <rect :x="f.box.x" :y="f.box.y" :width="f.box.w" :height="f.box.h" rx="10" class="zone-box" />
              <template v-if="f.key === 'hall'">
                <rect
                  v-for="(b, i) in BAYS"
                  :key="i"
                  :x="b.x"
                  :y="b.y"
                  :width="b.w"
                  :height="b.h"
                  rx="6"
                  class="bay"
                  :style="{ '--bay': BAY_FILLS[i] }"
                />
              </template>
              <circle :cx="f.badgeX" :cy="f.box.y + 26" r="15" class="zone-badge" />
              <text :x="f.badgeX" :y="f.box.y + 31.5" text-anchor="middle" class="zone-n">{{ f.n }}</text>
              <text :x="f.box.x + f.box.w / 2" :y="f.labelY" text-anchor="middle" class="zone-name">{{ tx(f.short) }}</text>
            </g>

            <g aria-hidden="true">
              <rect :x="ENTRANCE.x" :y="ENTRANCE.y" :width="ENTRANCE.w" :height="ENTRANCE.h" rx="10" class="entrance" />
              <text :x="ENTRANCE.x + ENTRANCE.w / 2" :y="ENTRANCE.y + ENTRANCE.h / 2 + 5" text-anchor="middle" class="entrance-name">
                {{ t('facilities.entrance') }}
              </text>
            </g>
          </svg>
          <figcaption class="plan-note">{{ t('facilities.planNote') }}</figcaption>
        </figure>

        <div>
          <ul class="fac-list">
            <li
              v-for="f in FACILITIES"
              :id="`fac-${f.key}`"
              :key="f.key"
              class="fac"
              :class="{ 'is-on': lit === f.key }"
              @pointerenter="onEnter($event, f.key)"
              @pointerleave="hovered = null"
            >
              <img :src="f.image" alt="" class="fac-img" loading="lazy" />
              <div class="min-w-0">
                <h3 class="fac-name">
                  <span class="fac-n" aria-hidden="true">{{ f.n }}</span>
                  {{ tx(f.name) }}
                </h3>
                <p v-if="!compact" class="fac-desc">{{ tx(f.desc) }}</p>
                <ul class="fac-facts">
                  <li v-for="fact in f.facts" :key="fact.en">{{ tx(fact) }}</li>
                  <li v-if="f.key === 'sccp'">{{ t('facilities.offsite') }}</li>
                  <li v-if="f.bookable" class="is-book">{{ t('facilities.bookable') }}</li>
                  <li v-if="f.planned" class="is-planned">{{ t('facilities.planned') }}</li>
                </ul>
              </div>
            </li>
          </ul>

          <RouterLink v-if="compact" :to="`/${locale}/facilities`" class="more-link">
            {{ t('facilities.more') }}
            <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
          <a v-else href="#booking" class="more-link" @click.prevent="scrollToSection('booking')">
            {{ t('facilities.book') }}
            <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.facilities {
  position: relative;
  background: var(--color-paper);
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

.fac-grid {
  display: grid;
  gap: 40px;
}
@media (width >= 64rem) {
  .fac-grid {
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    gap: 64px;
    align-items: start;
  }
  .plan-wrap {
    position: sticky;
    top: 104px;
  }
}

.plan {
  display: block;
  width: 100%;
  height: auto;
}
.shell {
  fill: var(--color-sand-50);
  stroke: rgb(15 76 92 / 0.42);
  stroke-width: 2.5;
}
.door {
  fill: var(--color-paper);
}
.zone {
  cursor: pointer;
}
.zone-box {
  fill: var(--color-sand-150);
  stroke: rgb(15 76 92 / 0.28);
  stroke-width: 1.5;
  transition:
    fill 0.3s var(--ease-pour),
    stroke 0.3s;
}
.zone.is-on .zone-box {
  fill: var(--color-lagoon-200);
  stroke: var(--color-sea-800);
  stroke-width: 2;
}
.bay {
  fill: var(--color-paper);
  stroke: rgb(15 76 92 / 0.22);
  stroke-width: 1.2;
  transition: fill 0.4s var(--ease-pour);
}
.zone.is-on .bay {
  fill: var(--bay);
}
.zone-badge {
  fill: var(--color-sea-800);
  transition: stroke-width 0.25s;
}
.zone.is-on .zone-badge {
  stroke: var(--color-paper);
  stroke-width: 3;
}
.zone-n {
  fill: #fff;
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 700;
}
.zone-name {
  fill: var(--color-sea-800);
  font-family: var(--font-sans);
  font-size: 15.5px;
  font-weight: 700;
}
.entrance {
  fill: none;
  stroke: rgb(15 76 92 / 0.42);
  stroke-width: 1.5;
  stroke-dasharray: 6 5;
}
.entrance-name {
  fill: rgb(15 76 92 / 0.78);
  font-family: var(--font-sans);
  font-size: 14px;
  font-weight: 600;
}
@media (width < 48rem) {
  .zone-name,
  .entrance-name {
    display: none;
  }
}
.plan-note {
  margin-top: 12px;
  font-size: 13px;
  line-height: 1.6;
  color: rgb(15 76 92 / 0.75);
}

.fac-list {
  border-top: 2px solid var(--color-sea-800);
}
.fac {
  display: grid;
  grid-template-columns: 72px minmax(0, 1fr);
  gap: 18px;
  padding: 18px 12px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
  transition: background 0.25s;
}
.fac.is-on {
  background: var(--color-sand-100);
}
.fac-img {
  width: 72px;
  height: 88px;
  object-fit: cover;
  border-radius: 999px 999px 8px 8px;
}
.fac-name {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17.5px;
  line-height: 1.4;
}
.fac-n {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--color-sea-800);
  color: #fff;
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 700;
}
.fac-desc {
  margin-top: 6px;
  font-size: 14.5px;
  line-height: 1.75;
  color: rgb(15 76 92 / 0.85);
}
.fac-facts {
  margin-top: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.fac-facts li {
  padding: 3px 9px;
  border-radius: 4px;
  background: var(--color-sand-200);
  font-size: 12.5px;
  font-weight: 600;
}
.fac-facts .is-book {
  background: var(--color-lagoon-600);
  color: #fff;
}
.fac-facts .is-planned {
  background: var(--color-ochre-500);
  color: var(--color-sea-900);
}
.more-link {
  margin-top: 22px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-block: 6px;
  font-weight: 600;
  font-size: 15.5px;
  color: var(--color-lagoon-700);
  text-decoration: underline;
  text-decoration-color: rgb(23 107 107 / 0.35);
}
.more-link:hover {
  text-decoration-color: currentColor;
}
</style>
