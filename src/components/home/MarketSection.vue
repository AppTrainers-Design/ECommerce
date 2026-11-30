<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Search } from 'lucide-vue-next'
import ProductTile from './ProductTile.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { CATEGORIES } from '@/data/categories'
import { PRODUCTS } from '@/data/products'

/** The market on the home page: search, departments and four featured pieces. */
const { t, tx, num, locale } = useLocalized()
const router = useRouter()
const query = ref('')
const featured = PRODUCTS.slice(0, 4)

function submit() {
  const q = query.value.trim()
  router.push(q ? { path: `/${locale.value}/market`, query: { q } } : `/${locale.value}/market`)
}
</script>

<template>
  <section id="market" class="market" aria-labelledby="market-title">
    <WaveEdge :variant="4" class="band-edge text-paper" />
    <div class="container-page py-20 lg:py-24">
      <div class="head">
        <div class="max-w-[60ch]">
          <h2 id="market-title" class="h-section">{{ t('marketPage.title') }}</h2>
          <p class="mt-3 text-[16.5px] leading-8 text-sea-800/85">{{ t('hero.lede') }}</p>
        </div>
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
      </div>

      <nav class="depts" :aria-label="t('market.departments')">
        <RouterLink v-for="c in CATEGORIES" :key="c.key" :to="{ path: `/${locale}/market`, query: { cat: c.key } }" class="dept">
          <span class="dot" :style="{ background: c.band }" aria-hidden="true" />
          {{ tx(c.name) }}
          <span class="dept-n">{{ num(c.count) }}</span>
        </RouterLink>
      </nav>

      <div class="tiles">
        <ProductTile v-for="p in featured" :key="p.id" :product="p" />
      </div>
      <RouterLink :to="`/${locale}/market`" class="link-more mt-10">
        {{ t('featured.all') }}
        <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.market {
  position: relative;
  background: var(--color-paper);
}
.head {
  display: grid;
  gap: 24px;
}
@media (width >= 64rem) {
  .head {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: end;
    gap: 48px;
  }
}
.act {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.search {
  flex: 1 1 260px;
  width: 340px;
  max-width: 100%;
  height: 54px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-inline: 16px;
  border-radius: 6px;
  background: #fff;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.22);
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
  font-size: 16px;
  color: var(--color-sea-800);
}
.search input::placeholder {
  color: rgb(15 76 92 / 0.62);
}
.cta {
  height: 54px;
  padding-inline: 26px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 6px;
  background: var(--color-coral-500);
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  transition: background 0.2s;
}
.cta:hover {
  background: var(--color-coral-600);
}
.depts {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.dept {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.18);
  color: var(--color-sea-800);
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none;
}
.dept:hover {
  background: var(--color-sand-100);
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  box-shadow: inset 0 0 0 1px rgb(15 76 92 / 0.2);
}
.dept-n {
  font-size: 12.5px;
  font-weight: 500;
  color: rgb(15 76 92 / 0.72);
}
.tiles {
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 20px;
}
@media (width >= 64rem) {
  .tiles {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 48px 32px;
  }
}
@media (width < 40rem) {
  .cta {
    flex: 1 1 100%;
    justify-content: center;
  }
}
</style>
