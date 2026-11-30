<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import ProductTile from '@/components/home/ProductTile.vue'
import { useLocalized } from '@/composables/useLocalized'
import { PRODUCTS, type Product } from '@/data/products'
import { CATEGORIES } from '@/data/categories'
import { WORKSHOPS, workshopByKey } from '@/data/workshops'
import { RS } from '@/data/rs'
import { FEATURED } from '@/stores/usePromotions'
import { productById } from '@/data/products'

type Sort = 'new' | 'low' | 'high' | 'saved'

const { t, tx } = useLocalized()
const route = useRoute()
const router = useRouter()

// Filters live in the URL (?cat=&ws=&r=&q=&unique=1&sort=), so links from the home page land filtered.
const str = (v: unknown) => (typeof v === 'string' ? v : '')
const cat = ref(str(route.query.cat))
const ws = ref(str(route.query.ws))
const r = ref(str(route.query.r))
const q = ref(str(route.query.q))
const unique = ref(route.query.unique === '1')
const sort = ref<Sort>((['new', 'low', 'high', 'saved'].includes(str(route.query.sort)) ? str(route.query.sort) : 'new') as Sort)

watch([cat, ws, r, q, unique, sort], () => {
  const query: Record<string, string> = {}
  if (cat.value) query.cat = cat.value
  if (ws.value) query.ws = ws.value
  if (r.value) query.r = r.value
  if (q.value.trim()) query.q = q.value.trim()
  if (unique.value) query.unique = '1'
  if (sort.value !== 'new') query.sort = sort.value
  router.replace({ query })
})

// Arriving from another link (the header, a department, a workshop) resets the filters to match the URL.
watch(
  () => route.query,
  (qq) => {
    cat.value = str(qq.cat)
    ws.value = str(qq.ws)
    r.value = str(qq.r)
    if (q.value.trim() !== str(qq.q)) q.value = str(qq.q)
    unique.value = qq.unique === '1'
    const s = str(qq.sort)
    sort.value = (['low', 'high', 'saved'].includes(s) ? s : 'new') as Sort
  },
)

/** Arabic-aware matching: ignore diacritics and the common letter variants. */
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[«»“”"'’]/g, '')

const haystack = (p: Product) => {
  const c = CATEGORIES.find((x) => x.key === p.category)
  const w = workshopByKey(p.workshop)
  return norm(
    [p.name.ar, p.name.en, c?.name.ar, c?.name.en, w.name.ar, w.name.en, ...p.materials.flatMap((m) => [m.label.ar, m.label.en, t(`materials.${m.key}`)])].join(' '),
  )
}

const results = computed(() => {
  const needle = norm(q.value.trim())
  const list = PRODUCTS.filter(
    (p) =>
      (!cat.value || p.category === cat.value) &&
      (!ws.value || p.workshop === ws.value) &&
      (!r.value || p.r === r.value) &&
      (!unique.value || p.stock === 1) &&
      (!needle || haystack(p).includes(needle)),
  )
  if (sort.value === 'low') return [...list].sort((a, b) => a.price - b.price)
  if (sort.value === 'high') return [...list].sort((a, b) => b.price - a.price)
  if (sort.value === 'saved') return [...list].sort((a, b) => b.kgSaved - a.kgSaved)
  return list
})

const filtered = computed(() => !!(cat.value || ws.value || r.value || q.value.trim() || unique.value))
function clear() {
  cat.value = ''
  ws.value = ''
  r.value = ''
  q.value = ''
  unique.value = false
}
</script>

<template>
  <PageHero :title="t('marketPage.title')" :lede="t('marketPage.lede')" image="images/prod-pallet-bench.webp">
    <form class="search" role="search" @submit.prevent>
      <Search class="size-5 shrink-0 text-sea-800/60" aria-hidden="true" />
      <label for="market-q" class="visually-hidden">{{ t('hero.searchLabel') }}</label>
      <input id="market-q" v-model="q" type="search" :placeholder="t('hero.searchPlaceholder')" />
    </form>
  </PageHero>

  <section class="band bg-sand-100" :aria-label="t('marketPage.filtersAria')">
    <WaveEdge :variant="2" class="band-edge text-sand-100" />
    <div class="container-page pt-14 pb-24 lg:pt-16 lg:pb-28">
      <aside class="featured" aria-labelledby="feat-title">
        <div class="min-w-0">
          <h2 id="feat-title" class="font-display text-[20px] font-extrabold">{{ tx(FEATURED.title) }}</h2>
          <p class="mt-1 text-[15px] leading-7">{{ tx(FEATURED.text) }}</p>
        </div>
        <ul class="feat-thumbs">
          <li v-for="id in FEATURED.products" :key="id">
            <RouterLink :to="`/${$route.params.locale}/product/${id}`" :aria-label="tx(productById(id)!.name)">
              <img :src="productById(id)!.image" alt="" />
            </RouterLink>
          </li>
        </ul>
        <span class="code" dir="ltr">{{ FEATURED.code }}</span>
      </aside>

      <div class="depts" role="group" :aria-label="t('market.departments')">
        <button type="button" class="dept" :class="{ 'is-on': !cat }" :aria-pressed="!cat" @click="cat = ''">
          {{ t('marketPage.all') }}
        </button>
        <button
          v-for="c in CATEGORIES"
          :key="c.key"
          type="button"
          class="dept"
          :class="{ 'is-on': cat === c.key }"
          :aria-pressed="cat === c.key"
          @click="cat = cat === c.key ? '' : c.key"
        >
          {{ tx(c.name) }}
        </button>
      </div>

      <div class="controls">
        <label class="ctl">
          <span>{{ t('marketPage.workshop') }}</span>
          <select v-model="ws">
            <option value="">{{ t('marketPage.anyWorkshop') }}</option>
            <option v-for="w in WORKSHOPS" :key="w.key" :value="w.key">{{ tx(w.name) }}</option>
          </select>
        </label>
        <label class="ctl">
          <span>{{ t('marketPage.strategy') }}</span>
          <select v-model="r">
            <option value="">{{ t('marketPage.anyStrategy') }}</option>
            <option v-for="x in RS" :key="x.key" :value="x.key">{{ x.code }} · {{ tx(x.name) }}</option>
          </select>
        </label>
        <label class="ctl">
          <span>{{ t('marketPage.sort') }}</span>
          <select v-model="sort">
            <option value="new">{{ t('marketPage.sortNew') }}</option>
            <option value="low">{{ t('marketPage.sortLow') }}</option>
            <option value="high">{{ t('marketPage.sortHigh') }}</option>
            <option value="saved">{{ t('marketPage.sortSaved') }}</option>
          </select>
        </label>
        <label class="check">
          <input v-model="unique" type="checkbox" />
          {{ t('marketPage.unique') }}
        </label>
      </div>

      <div class="summary" aria-live="polite">
        <p>
          <strong>{{ t('marketPage.results', { n: results.length }) }}</strong>
          <span v-if="q.trim()"> · {{ t('marketPage.query', { q: q.trim() }) }}</span>
        </p>
        <div class="flex items-center gap-4">
          <button v-if="filtered" type="button" class="link-more" @click="clear">{{ t('marketPage.clear') }}</button>
          <span class="tag-sample">{{ t('marketPage.sample') }}</span>
        </div>
      </div>

      <div v-if="results.length" class="grid">
        <ProductTile v-for="p in results" :key="p.id" :product="p" />
      </div>
      <div v-else class="empty">
        <p class="h-sub">{{ t('marketPage.empty') }}</p>
        <button type="button" class="btn-coral mt-6" @click="clear">{{ t('marketPage.clear') }}</button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.search {
  margin-top: 26px;
  max-width: 520px;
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
.featured {
  margin-bottom: 28px;
  display: grid;
  gap: 14px 24px;
  align-items: center;
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--color-sea-800);
  color: #fff;
}
@media (width >= 64rem) {
  .featured {
    grid-template-columns: minmax(0, 1fr) auto auto;
  }
}
.feat-thumbs {
  display: flex;
  gap: 8px;
}
.feat-thumbs img {
  width: 56px;
  height: 68px;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
  box-shadow: 0 0 0 2px rgb(255 255 255 / 0.25);
}
.code {
  justify-self: start;
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--color-sand-150);
  color: var(--color-sea-900);
  font-weight: 800;
  letter-spacing: 0.04em;
}
.depts {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}
@media (width >= 64rem) {
  .depts {
    flex-wrap: wrap;
    overflow: visible;
  }
}
.dept {
  flex-shrink: 0;
  padding: 9px 16px;
  border-radius: 999px;
  background: var(--color-paper);
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.18);
  font-size: 14.5px;
  font-weight: 600;
  color: var(--color-sea-800);
  transition:
    background 0.2s,
    color 0.2s;
}
.dept:hover {
  box-shadow: inset 0 0 0 1.5px var(--color-sea-800);
}
.dept.is-on {
  background: var(--color-sea-800);
  color: #fff;
  box-shadow: none;
}
.controls {
  margin-top: 20px;
  display: grid;
  gap: 14px;
}
@media (width >= 48rem) {
  .controls {
    grid-template-columns: repeat(3, minmax(0, 1fr)) auto;
    align-items: end;
  }
}
.ctl {
  display: grid;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
}
.ctl select {
  height: 48px;
  padding-inline: 12px;
  border: 0;
  border-radius: 6px;
  background: #fff;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.2);
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-sea-800);
}
.ctl select:focus {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--color-lagoon-600);
}
.check {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  height: 48px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
.check input {
  width: 20px;
  height: 20px;
  accent-color: var(--color-sea-800);
}
.summary {
  margin-top: 28px;
  padding-block: 14px;
  border-block: 1px solid rgb(15 76 92 / 0.14);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 20px;
  font-size: 15px;
}
.grid {
  margin-top: 36px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 20px;
}
@media (width >= 48rem) {
  .grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
@media (width >= 64rem) {
  .grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 48px 32px;
  }
}
.empty {
  margin-top: 40px;
  padding: 48px 24px;
  border-radius: 14px;
  background: var(--color-paper);
  text-align: center;
}
</style>
