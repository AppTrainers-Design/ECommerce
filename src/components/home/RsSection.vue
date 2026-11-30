<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import BrandMark from '@/components/layout/BrandMark.vue'
import { useHeroPiece } from '@/composables/useHeroPiece'
import { useLocalized } from '@/composables/useLocalized'
import { RS, type RKey } from '@/data/rs'
import { productById } from '@/data/products'

const { t, tx, price, locale, isAr } = useLocalized()
const { piece } = useHeroPiece()

const selected = ref<RKey | null>(null)
// When the featured piece changes, the marker follows it again.
watch(
  () => piece.value.r,
  () => (selected.value = null),
)

const activeKey = computed(() => selected.value ?? piece.value.r)
const activeIndex = computed(() => RS.findIndex((r) => r.key === activeKey.value))
const active = computed(() => RS[activeIndex.value])
const example = computed(() => (active.value.example ? productById(active.value.example) : undefined))
</script>

<template>
  <section class="rs" aria-labelledby="rs-title">
    <WaveEdge :variant="1" class="section-edge text-sand-100" />
    <div class="container-page py-20 lg:py-24">
      <div class="max-w-[62ch]">
        <h2 id="rs-title" class="section-title">{{ t('rs.title') }}</h2>
        <p class="mt-3 text-[16.5px] leading-8 text-sea-800/80">{{ t('rs.lede') }}</p>
      </div>

      <div class="line-wrap">
        <ol class="stations" :aria-label="t('rs.lineAria')">
          <li v-for="r in RS" :key="r.key">
            <button
              type="button"
              class="station"
              :class="{ 'is-active': r.key === activeKey }"
              :aria-pressed="r.key === activeKey"
              @click="selected = r.key"
            >
              <span class="dot" aria-hidden="true" />
              <span class="st-name">{{ tx(r.name) }}</span>
              <span v-if="isAr" class="st-latin" lang="en">{{ r.latin }}</span>
            </button>
          </li>
        </ol>
        <span class="marker" :style="{ '--pos': activeIndex }" aria-hidden="true">
          <BrandMark class="h-[34px] w-[26px]" />
        </span>
      </div>

      <div class="detail" aria-live="polite">
        <div>
          <h3 class="detail-name">
            {{ tx(active.name) }}
            <span v-if="isAr" class="detail-latin" lang="en">{{ active.latin }}</span>
          </h3>
          <p v-if="activeKey === piece.r" class="detail-now">{{ t('rs.now') }}: {{ tx(piece.name) }}</p>
          <p class="detail-desc">{{ tx(active.desc) }}</p>
        </div>
        <RouterLink v-if="example" :to="`/${locale}/product/${example.id}`" class="example">
          <img :src="example.image" alt="" :style="{ objectPosition: example.imagePosition }" loading="lazy" />
          <span class="flex flex-col gap-1">
            <span class="text-[13px] text-sea-800/70">{{ t('rs.example') }}</span>
            <strong class="font-display text-[17px] font-extrabold">{{ tx(example.name) }}</strong>
            <span class="text-[14px] font-semibold">{{ price(example.price) }} {{ t('currency') }}</span>
          </span>
          <ArrowRight class="ms-auto size-5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
        <p v-else class="no-example">{{ t('rs.noExample') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.rs {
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

.line-wrap {
  position: relative;
  margin-top: 48px;
}
.stations {
  display: grid;
  gap: 2px;
}
@media (width >= 64rem) {
  .stations {
    grid-template-columns: repeat(9, minmax(0, 1fr));
    gap: 0;
    padding-top: 48px;
  }
  .stations::before {
    content: '';
    position: absolute;
    inset-inline: calc(100% / 18);
    top: 61px;
    height: 2px;
    background: rgb(15 76 92 / 0.28);
  }
}
.station {
  width: 100%;
  display: grid;
  grid-template-columns: 18px 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  text-align: start;
  color: var(--color-sea-800);
  transition: background 0.2s;
}
.station:hover {
  background: var(--color-sand-200);
}
@media (width >= 64rem) {
  .station {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    gap: 8px;
    padding: 0 4px 10px;
  }
  .station:hover {
    background: transparent;
  }
  .station:hover .st-name {
    text-decoration: underline;
    text-decoration-color: var(--color-sand-400);
  }
}
.dot {
  position: relative;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--color-sand-100);
  box-shadow:
    inset 0 0 0 2px rgb(15 76 92 / 0.45),
    0 0 0 3px var(--color-sand-100);
  transition:
    background 0.3s,
    box-shadow 0.3s,
    transform 0.4s var(--ease-pour);
}
.station.is-active .dot {
  background: var(--color-sea-800);
  box-shadow:
    inset 0 0 0 2px var(--color-sea-800),
    0 0 0 3px var(--color-sand-100);
  transform: scale(1.35);
}
.st-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 15px;
  line-height: 1.4;
}
.station.is-active .st-name {
  font-weight: 900;
}
.st-latin {
  font-size: 12px;
  color: rgb(15 76 92 / 0.68);
}

.marker {
  display: none;
}
@media (width >= 64rem) {
  .marker {
    display: block;
    position: absolute;
    top: 0;
    inset-inline-start: calc((var(--pos) + 0.5) * 100% / 9);
    translate: -50% 0;
    transition: inset-inline-start 0.7s var(--ease-pour);
  }
  .marker:dir(rtl) {
    translate: 50% 0;
  }
}

.detail {
  margin-top: 36px;
  display: grid;
  gap: 24px;
  padding-top: 28px;
  border-top: 1px solid rgb(15 76 92 / 0.14);
}
@media (width >= 64rem) {
  .detail {
    grid-template-columns: minmax(0, 1fr) 380px;
    gap: 56px;
    align-items: center;
  }
}
.detail-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 28px;
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}
.detail-latin {
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 500;
  color: rgb(15 76 92 / 0.68);
}
.detail-now {
  margin-top: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.detail-desc {
  margin-top: 10px;
  max-width: 60ch;
  font-size: 17px;
  line-height: 1.85;
}
.example {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  border-radius: 10px;
  background: var(--color-paper);
  color: var(--color-sea-800);
  text-decoration: none;
  box-shadow: var(--shadow-depth-1);
  transition: box-shadow 0.3s var(--ease-pour);
}
.example:hover {
  box-shadow: var(--shadow-depth-2);
}
.example img {
  width: 72px;
  height: 88px;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
}
.no-example {
  font-size: 15px;
  line-height: 1.8;
  color: rgb(15 76 92 / 0.78);
}
</style>
