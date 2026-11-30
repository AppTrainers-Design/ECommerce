<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized, type L10n } from '@/composables/useLocalized'
import { useContent } from '@/stores/useContent'
import { useEntrepreneurs } from '@/composables/useEntrepreneurs'
import { norm } from '@/composables/search'
import { PRODUCTS } from '@/data/products'
import { WORKSHOPS } from '@/data/workshops'
import { EVENTS } from '@/data/events'
import { FACILITIES } from '@/data/facilities'
import { PUBLICATIONS } from '@/data/publications'
import { RS } from '@/data/rs'

/** Site-wide search across products, news, workshops, facilities, events, entrepreneurs and pages. */
const { t, tx, locale } = useLocalized()
const route = useRoute()
const router = useRouter()
const { published } = useContent()
const { approved } = useEntrepreneurs()

const q = ref(typeof route.query.q === 'string' ? route.query.q : '')
watch(
  () => route.query.q,
  (v) => (q.value = typeof v === 'string' ? v : ''),
)
function submit() {
  router.replace({ query: q.value.trim() ? { q: q.value.trim() } : {} })
}

interface Hit {
  group: string
  title: string
  text: string
  to: string
}

const PAGES: { key: string; to: string; words: L10n }[] = [
  { key: 'about', to: 'about', words: { ar: 'عن المركز رسالة رؤية شركاء سلطة العقبة الأمم المتحدة الاتحاد الأوروبي', en: 'about mission vision partners aseza undp european union' } },
  { key: 'circular', to: 'circular', words: { ar: 'الاقتصاد الدائري 9R سلم إعادة تدوير', en: 'circular economy 9r ladder recycle reuse' } },
  { key: 'impact', to: 'impact', words: { ar: 'أثرنا مؤشرات انبعاثات طن RT-CMS', en: 'impact indicators emissions tonnes rt-cms' } },
  { key: 'donate', to: 'donate', words: { ar: 'تبرع جمع مواد طلب جمع', en: 'donate collect collection pickup materials' } },
  { key: 'innovation', to: 'innovation', words: { ar: 'ابتكار ريادة احتضان فرص', en: 'innovation entrepreneurship incubation opportunities' } },
  { key: 'contact', to: 'contact', words: { ar: 'تواصل زيارة عنوان ساعات العمل', en: 'contact visit address opening hours' } },
  { key: 'faq', to: 'faq', words: { ar: 'أسئلة شائعة', en: 'faq questions' } },
  { key: 'track', to: 'track', words: { ar: 'تتبع طلب رقم', en: 'track order request number' } },
]

const hits = computed<Hit[]>(() => {
  const needle = norm(q.value.trim())
  if (needle.length < 2) return []
  const has = (...parts: (string | undefined)[]) => norm(parts.filter(Boolean).join(' ')).includes(needle)
  const both = (v: L10n) => `${v.ar} ${v.en}`
  const out: Hit[] = []
  for (const p of PRODUCTS)
    if (has(both(p.name), ...p.materials.map((m) => both(m.label)), both(p.source)))
      out.push({ group: t('nav.market'), title: tx(p.name), text: p.materials.map((m) => tx(m.label)).join('، '), to: `/${locale.value}/product/${p.id}` })
  for (const n of published.value)
    if (has(both(n.title), both(n.excerpt))) out.push({ group: t('media.title'), title: tx(n.title), text: tx(n.excerpt), to: `/${locale.value}/media/${n.id}` })
  for (const d of PUBLICATIONS)
    if (has(both(d.title), both(d.desc))) out.push({ group: t('mediaPage.tabPublications'), title: tx(d.title), text: tx(d.desc), to: `/${locale.value}/media?type=publications` })
  for (const w of WORKSHOPS)
    if (has(both(w.name), both(w.makes), both(w.takes), both(w.desc))) out.push({ group: t('nav.workshops'), title: tx(w.name), text: tx(w.makes), to: `/${locale.value}/workshops/${w.key}` })
  for (const f of FACILITIES)
    if (has(both(f.name), both(f.desc))) out.push({ group: t('nav.facilities'), title: tx(f.name), text: tx(f.desc), to: `/${locale.value}/facilities` })
  for (const e of EVENTS)
    if (has(both(e.title), both(e.place))) out.push({ group: t('nav.training'), title: tx(e.title), text: tx(e.place), to: `/${locale.value}/training?event=${e.id}` })
  for (const e of approved.value)
    if (has(both(e.name), both(e.tagline))) out.push({ group: t('nav.entrepreneurs'), title: tx(e.name), text: tx(e.tagline), to: `/${locale.value}/entrepreneurs/${e.key}` })
  for (const r of RS)
    if (has(both(r.name), r.latin, both(r.desc))) out.push({ group: t('nav.circular'), title: `${r.code} · ${tx(r.name)}`, text: tx(r.desc), to: `/${locale.value}/circular` })
  for (const pg of PAGES)
    if (has(both(pg.words), t(`nav.${pg.key}`))) out.push({ group: t('searchPage.pages'), title: t(`nav.${pg.key}`), text: '', to: `/${locale.value}/${pg.to}` })
  return out
})

const groups = computed(() => {
  const map = new Map<string, Hit[]>()
  for (const h of hits.value) map.set(h.group, [...(map.get(h.group) ?? []), h])
  return [...map.entries()]
})
</script>

<template>
  <PageHero :title="t('searchPage.title')" :lede="t('searchPage.lede')">
    <form class="search" role="search" @submit.prevent="submit">
      <Search class="size-5 shrink-0 text-sea-800/60" aria-hidden="true" />
      <label for="site-q" class="visually-hidden">{{ t('searchPage.title') }}</label>
      <input id="site-q" v-model="q" type="search" :placeholder="t('searchPage.placeholder')" @input="submit" />
    </form>
  </PageHero>

  <section class="band bg-sand-100">
    <WaveEdge :variant="2" class="band-edge text-sand-100" />
    <div class="container-page pt-14 pb-24 lg:pb-28" aria-live="polite">
      <p v-if="q.trim().length >= 2" class="count">{{ t('searchPage.count', { n: hits.length, q: q.trim() }) }}</p>
      <p v-else class="count">{{ t('searchPage.hint') }}</p>
      <div v-for="[group, list] in groups" :key="group" class="group">
        <h2 class="h-sub">{{ group }}</h2>
        <ul class="hits">
          <li v-for="h in list" :key="h.to + h.title">
            <RouterLink :to="h.to" class="hit">
              <b>{{ h.title }}</b>
              <span v-if="h.text">{{ h.text }}</span>
            </RouterLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.search {
  margin-top: 26px;
  max-width: 560px;
  height: 58px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-inline: 18px;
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
  font-size: 16.5px;
  color: var(--color-sea-800);
}
.count {
  font-size: 15px;
  color: rgb(15 76 92 / 0.8);
}
.group {
  margin-top: 32px;
}
.hits {
  margin-top: 10px;
  border-top: 2px solid var(--color-sea-800);
}
.hit {
  display: grid;
  gap: 2px;
  padding: 12px 6px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
  color: var(--color-sea-800);
  text-decoration: none;
}
.hit:hover {
  background: rgb(251 248 243 / 0.6);
}
.hit b {
  font-weight: 700;
}
.hit span {
  font-size: 14px;
  color: rgb(15 76 92 / 0.78);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
