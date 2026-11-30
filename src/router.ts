import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import { i18n, setLocale, type Locale } from '@/i18n'
import { SECTION_OFFSET } from '@/composables/useSectionLink'
import { newsById } from '@/data/news'

const L = '/:locale(ar|en)'

export const router = createRouter({
  // Hash history: deep links never 404 on GitHub Pages.
  history: createWebHashHistory(),
  scrollBehavior: (to, from, saved) => {
    if (saved) return saved
    // filters and tabs only change the query: keep the reader where they are
    if (to.path === from.path && !to.hash) return false
    if (to.hash) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return { el: to.hash, top: SECTION_OFFSET, behavior: reduce ? 'auto' : 'smooth' }
    }
    return { top: 0 }
  },
  routes: [
    { path: '/', redirect: '/ar' },
    { path: '/:locale(ar|en)', name: 'home', component: HomePage },
    // the official website: one page for every item in the header
    { path: `${L}/about`, name: 'about', component: () => import('@/pages/AboutPage.vue') },
    { path: `${L}/workshops`, name: 'workshops', component: () => import('@/pages/WorkshopsPage.vue') },
    { path: `${L}/facilities`, name: 'facilities', component: () => import('@/pages/FacilitiesPage.vue') },
    { path: `${L}/circular`, name: 'circular', component: () => import('@/pages/CircularPage.vue') },
    { path: `${L}/media`, name: 'media', component: () => import('@/pages/MediaPage.vue') },
    { path: `${L}/media/:id`, name: 'article', component: () => import('@/pages/ArticlePage.vue') },
    { path: `${L}/market`, name: 'market', component: () => import('@/pages/MarketPage.vue') },
    {
      path: '/:locale(ar|en)/:section/:rest(.*)*',
      name: 'soon',
      component: () => import('@/pages/ComingSoon.vue'),
    },
    { path: '/:pathMatch(.*)*', redirect: '/ar' },
  ],
})

router.beforeEach((to) => {
  setLocale(((to.params.locale as string) || 'ar') as Locale)
})

router.afterEach((to) => {
  const t = i18n.global.t
  const base = `${t('brand.name')} — ${t('brand.place')}`
  const name = String(to.name ?? '')
  const article = name === 'article' ? newsById(String(to.params.id)) : undefined
  const locale = (to.params.locale as Locale) || 'ar'
  const section = article
    ? article.title[locale]
    : name === 'soon'
      ? t(`nav.${String(to.params.section)}`)
      : name && name !== 'home'
        ? t(name === 'market' ? 'marketPage.title' : `nav.${name}`)
        : ''
  document.title = section ? `${section} · ${base}` : base
})
