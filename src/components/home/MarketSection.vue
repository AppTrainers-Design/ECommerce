<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Search } from 'lucide-vue-next'
import StrataVessel from './StrataVessel.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { CATEGORIES } from '@/data/categories'

const { t, tx, num, locale } = useLocalized()
const router = useRouter()
const query = ref('')

function submit() {
  const q = query.value.trim()
  router.push(q ? { path: `/${locale.value}/search`, query: { q } } : `/${locale.value}/market`)
}
</script>

<template>
  <section id="market" class="market" aria-labelledby="market-title">
    <WaveEdge :variant="4" class="section-edge text-sand-100" />
    <div class="container-page inner">
      <div class="copy">
        <h2 id="market-title" class="headline">
          <span>{{ t('hero.l1') }}</span>
          <span>{{ t('hero.l2') }}</span>
          <span class="poured"><span>{{ t('hero.l3') }}</span></span>
        </h2>
        <p class="lede">{{ t('hero.lede') }}</p>

        <form class="act" role="search" @submit.prevent="submit">
          <label class="search">
            <Search class="size-5 shrink-0 text-sea-800/60" aria-hidden="true" />
            <span class="visually-hidden">{{ t('hero.searchLabel') }}</span>
            <input v-model="query" type="search" :placeholder="t('hero.searchPlaceholder')" />
          </label>
          <button type="submit" class="cta">
            {{ t('hero.cta') }}
            <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
          </button>
        </form>

        <nav class="depts" :aria-label="t('market.departments')">
          <RouterLink
            v-for="c in CATEGORIES"
            :key="c.key"
            :to="{ path: `/${locale}/market`, query: { cat: c.key } }"
            class="dept"
          >
            {{ tx(c.name) }}
            <span class="dept-n">{{ num(c.count) }}</span>
          </RouterLink>
        </nav>
      </div>

      <StrataVessel class="vessel-slot" />
    </div>
  </section>
</template>

<style scoped>
.market {
  position: relative;
  background: var(--color-sand-100);
}
.section-edge {
  position: absolute;
  inset-inline: 0;
  top: -21px;
  height: 22px;
}
.inner {
  display: grid;
  gap: 36px;
  padding-block: 72px 80px;
}
@media (width >= 64rem) {
  .inner {
    grid-template-columns: minmax(0, 1fr) 440px;
    gap: 72px;
    padding-block: 88px 96px;
    align-items: center;
  }
}
@media (width >= 80rem) {
  .inner {
    grid-template-columns: minmax(0, 1fr) 470px;
  }
}

.headline {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.9rem, 1rem + 3.4vw, 3.3rem);
  line-height: 1.22;
  color: var(--color-sea-800);
}
.headline > span {
  display: block;
}
.headline:dir(ltr) {
  line-height: 1.1;
  letter-spacing: -0.02em;
}
.poured > span {
  position: relative;
  z-index: 0;
  white-space: nowrap;
}
.poured > span::after {
  content: '';
  position: absolute;
  inset: 58% -0.12em 4% -0.12em;
  z-index: -1;
  border-radius: 3px;
  background: var(--color-sand-400);
}

.lede {
  margin-top: 18px;
  max-width: 58ch;
  font-size: clamp(1.02rem, 0.98rem + 0.25vw, 1.12rem);
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}

.act {
  margin-top: 26px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.search {
  flex: 1 1 280px;
  max-width: 440px;
  height: 58px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-inline: 18px;
  border-radius: 6px;
  background: #fff;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.22);
  transition: box-shadow 0.2s;
}
.search:focus-within {
  box-shadow: inset 0 0 0 2px var(--color-lagoon-600);
}
.search input {
  width: 100%;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none;
  background: transparent;
  font: inherit;
  font-size: 16.5px;
  color: var(--color-sea-800);
}
.search input::placeholder {
  color: rgb(15 76 92 / 0.62);
}
.cta {
  height: 58px;
  padding-inline: 30px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 6px;
  background: var(--color-coral-500);
  color: #fff;
  font-size: 19.5px;
  font-weight: 700;
  transition:
    background 0.2s,
    transform 0.2s var(--ease-pour);
}
.cta:hover {
  background: var(--color-coral-600);
}
.cta:active {
  transform: translateY(1px);
}
@media (width < 40rem) {
  .cta {
    flex: 1 1 100%;
    justify-content: center;
  }
}

.depts {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dept {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.2);
  color: var(--color-sea-800);
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none;
  transition:
    background 0.2s,
    box-shadow 0.2s;
}
.dept:hover {
  background: var(--color-paper);
  box-shadow: inset 0 0 0 1.5px var(--color-sea-800);
}
.dept-n {
  font-size: 12.5px;
  font-weight: 500;
  color: rgb(15 76 92 / 0.75);
}

@media (width < 64rem) {
  .vessel-slot {
    max-width: 440px;
    width: 100%;
    margin-inline: auto;
  }
}
</style>
