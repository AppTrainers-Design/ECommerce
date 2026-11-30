<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { CATEGORIES } from '@/data/categories'

const { t, tx, locale } = useLocalized()
</script>

<template>
  <nav class="doors" :aria-label="t('doors.title')">
    <RouterLink
      v-for="(c, i) in CATEGORIES"
      :key="c.key"
      :to="{ path: `/${locale}/market`, query: { cat: c.key } }"
      class="door"
      :style="{ '--band': c.band, '--ink': c.ink }"
    >
      <WaveEdge :variant="i" class="door-edge" />
      <span class="container-page door-row">
        <strong class="door-name">{{ tx(c.name) }}</strong>
        <span class="door-desc">{{ tx(c.desc) }}</span>
        <span class="door-count">{{ t('doors.count', { n: c.count }) }}</span>
        <span class="door-thumbs" aria-hidden="true">
          <img v-for="src in c.thumbs" :key="src" :src="src" alt="" loading="lazy" />
        </span>
        <span class="door-go">
          <span class="hidden md:inline">{{ t('doors.enter') }}</span>
          <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
        </span>
      </span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.doors {
  position: relative;
  margin-top: 22px;
}
.door {
  position: relative;
  display: block;
  background: var(--band);
  color: var(--ink);
  text-decoration: none;
  padding-block: 22px;
}
.door:focus-visible {
  outline: none;
  box-shadow: inset 0 0 0 3px var(--ink);
}
.door-edge {
  position: absolute;
  inset-inline: 0;
  top: -21px;
  height: 22px;
  color: var(--band);
  transform-origin: bottom;
  transition: transform 0.45s var(--ease-pour);
}
/* hovering pours a little more of this layer: the edge rises, nothing below moves */
.door:hover .door-edge,
.door:focus-visible .door-edge {
  transform: scaleY(1.7);
}
.door-row {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr auto;
  grid-template-areas:
    'name count go'
    'desc desc desc';
  align-items: center;
  column-gap: 16px;
  row-gap: 2px;
}
@media (width >= 64rem) {
  .door-row {
    grid-template-columns: 270px minmax(0, 1fr) auto auto auto;
    grid-template-areas: 'name desc count thumbs go';
    column-gap: 28px;
  }
}
.door-name {
  grid-area: name;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.25rem, 1.05rem + 0.6vw, 1.6rem);
  white-space: nowrap;
}
.door-desc {
  grid-area: desc;
  font-size: 14.5px;
  opacity: 0.9;
}
.door-count {
  grid-area: count;
  font-size: 14.5px;
  font-weight: 600;
  white-space: nowrap;
}
.door-thumbs {
  grid-area: thumbs;
  display: none;
  gap: 6px;
}
@media (width >= 64rem) {
  .door-thumbs {
    display: flex;
  }
}
.door-thumbs img {
  width: 52px;
  height: 38px;
  object-fit: cover;
  border-radius: 4px;
  transition: transform 0.45s var(--ease-pour);
}
.door:hover .door-thumbs img {
  transform: translateY(-2px) scale(1.06);
}
.door-go {
  grid-area: go;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14.5px;
  font-weight: 600;
  white-space: nowrap;
}
</style>
