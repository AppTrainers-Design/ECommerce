<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useActiveWorkshop } from '@/composables/useActiveWorkshop'
import { WORKSHOPS } from '@/data/workshops'

const { t, tx, locale } = useLocalized()
const { active: activeKey } = useActiveWorkshop()
const active = computed(() => WORKSHOPS.find((w) => w.key === activeKey.value)!)
</script>

<template>
  <section id="workshops" class="workshops" aria-labelledby="ws-title">
    <WaveEdge :variant="4" class="section-edge text-sand-200" />
    <div class="container-page grid gap-14 py-20 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-20 lg:py-24">
      <div>
        <h2 id="ws-title" class="section-title">{{ t('workshops.title') }}</h2>
        <p class="mt-3 max-w-[58ch] text-[16.5px] leading-8 text-sea-800/85">{{ t('workshops.lede') }}</p>

        <ul class="ws-list">
          <li v-for="w in WORKSHOPS" :key="w.key">
            <RouterLink
              :to="{ path: `/${locale}/workshops`, hash: `#ws-${w.key}` }"
              class="ws-row"
              :class="{ 'is-active': w.key === activeKey }"
              @mouseenter="activeKey = w.key"
              @focus="activeKey = w.key"
            >
              <img :src="w.image" alt="" class="ws-thumb" loading="lazy" />
              <span class="ws-text">
                <strong class="ws-name">{{ tx(w.name) }}</strong>
                <span class="ws-makes">{{ tx(w.makes) }}</span>
                <span class="ws-takes">{{ t('workshops.takes') }}: {{ tx(w.takes) }}</span>
              </span>
              <span class="ws-count">{{ t('workshops.products', { n: w.products }) }}</span>
              <ArrowRight class="ws-arrow size-5 rtl:-scale-x-100" aria-hidden="true" />
            </RouterLink>
          </li>
        </ul>
        <div class="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
          <RouterLink :to="`/${locale}/workshops`" class="link-more">
            {{ t('workshops.all') }}
            <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
          <p class="text-[13px] text-sea-800/75">{{ t('workshops.indicative') }}</p>
        </div>
      </div>

      <figure class="ws-preview" aria-hidden="true">
        <Transition name="swap" mode="out-in">
          <img :key="active.key" :src="active.image" alt="" />
        </Transition>
        <figcaption>{{ tx(active.name) }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.workshops {
  position: relative;
  background: var(--color-sand-200);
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
.ws-list {
  margin-top: 34px;
  border-top: 1px solid rgb(15 76 92 / 0.16);
}
.ws-row {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 16px 8px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
  color: var(--color-sea-800);
  text-decoration: none;
  transition: background 0.25s;
}
.ws-row:hover,
.ws-row.is-active {
  background: rgb(251 248 243 / 0.55);
}
@media (width >= 64rem) {
  .ws-row {
    grid-template-columns: minmax(0, 1fr) auto auto;
    padding: 18px 14px;
  }
}
.ws-thumb {
  width: 56px;
  height: 70px;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
}
@media (width >= 64rem) {
  .ws-thumb {
    display: none;
  }
}
.ws-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.ws-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.15rem, 1rem + 0.5vw, 1.45rem);
}
.ws-makes {
  font-size: 15px;
}
.ws-takes {
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.78);
}
.ws-count {
  display: none;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
}
@media (width >= 40rem) {
  .ws-count {
    display: block;
  }
}
.ws-arrow {
  display: none;
  opacity: 0;
  transition:
    opacity 0.25s,
    translate 0.35s var(--ease-pour);
}
@media (width >= 64rem) {
  .ws-arrow {
    display: block;
  }
}
.ws-row:hover .ws-arrow,
.ws-row.is-active .ws-arrow {
  opacity: 1;
}

.ws-preview {
  display: none;
}
@media (width >= 64rem) {
  .ws-preview {
    display: block;
    position: sticky;
    top: 110px;
    align-self: start;
    margin-top: 96px;
  }
}
.ws-preview img {
  width: 100%;
  aspect-ratio: 360 / 460;
  object-fit: cover;
  border-radius: 999px 999px 18px 18px;
  box-shadow: var(--shadow-depth-3);
}
.ws-preview figcaption {
  margin-top: 14px;
  text-align: center;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17px;
}
.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.3s var(--ease-pour);
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
}
</style>
