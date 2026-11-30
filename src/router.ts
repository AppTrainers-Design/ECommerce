import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import { i18n, setLocale, type Locale } from '@/i18n'
import { SECTION_OFFSET } from '@/composables/useSectionLink'
import { newsById } from '@/data/news'
import { productById } from '@/data/products'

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
    // shopping: product with QR traceability, cart, guest checkout, simulated gateway, order tracking
    { path: `${L}/product/:id`, name: 'product', component: () => import('@/pages/ProductPage.vue') },
    { path: `${L}/trace/:code`, name: 'trace', component: () => import('@/pages/TracePage.vue') },
    { path: `${L}/cart`, name: 'cart', component: () => import('@/pages/CartPage.vue') },
    { path: `${L}/checkout`, name: 'checkout', component: () => import('@/pages/CheckoutPage.vue') },
    { path: `${L}/pay/:ref`, name: 'pay', component: () => import('@/pages/PayPage.vue') },
    { path: `${L}/order/:ref`, name: 'order', component: () => import('@/pages/OrderPage.vue') },
    { path: `${L}/track`, name: 'track', component: () => import('@/pages/TrackPage.vue') },
    // public services
    { path: `${L}/donate`, name: 'donate', component: () => import('@/pages/DonatePage.vue') },
    { path: `${L}/donate/:ref`, name: 'collection', component: () => import('@/pages/CollectionPage.vue') },
    { path: `${L}/training`, name: 'training', component: () => import('@/pages/TrainingPage.vue') },
    { path: `${L}/faq`, name: 'faq', component: () => import('@/pages/FaqPage.vue') },
    { path: `${L}/contact`, name: 'contact', component: () => import('@/pages/ContactPage.vue') },
    { path: `${L}/collection-points`, redirect: (to) => ({ path: `/${String(to.params.locale)}/facilities`, hash: '#sccp' }) },
    { path: `${L}/search`, redirect: (to) => ({ path: `/${String(to.params.locale)}/market`, query: to.query }) },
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
  const locale = (to.params.locale as Locale) || 'ar'
  const TITLES: Record<string, string> = {
    market: 'marketPage.title',
    trace: 'trace.title',
    cart: 'cart.title',
    checkout: 'checkout.title',
    pay: 'pay.gateway',
    order: 'order.status',
    track: 'track.title',
    collection: 'nav.track',
  }
  let section = ''
  if (name === 'article') section = newsById(String(to.params.id))?.title[locale] ?? ''
  else if (name === 'product') section = productById(String(to.params.id))?.name[locale] ?? ''
  else if (name === 'soon') section = t(`nav.${String(to.params.section)}`)
  else if (name && name !== 'home') section = t(TITLES[name] ?? `nav.${name}`)
  document.title = section ? `${section} · ${base}` : base
})
