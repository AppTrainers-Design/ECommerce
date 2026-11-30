import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import { i18n, setLocale, type Locale } from '@/i18n'
import { SECTION_OFFSET } from '@/composables/useSectionLink'
import { newsById } from '@/data/news'
import { productById } from '@/data/products'
import { workshopByKey, type WorkshopKey } from '@/data/workshops'
import { useAdmin, type Perm } from '@/stores/useAdmin'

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
    { path: `${L}/workshops/:key`, name: 'workshop', component: () => import('@/pages/WorkshopPage.vue') },
    { path: `${L}/facilities`, name: 'facilities', component: () => import('@/pages/FacilitiesPage.vue') },
    { path: `${L}/circular`, name: 'circular', component: () => import('@/pages/CircularPage.vue') },
    { path: `${L}/impact`, name: 'impact', component: () => import('@/pages/ImpactPage.vue') },
    { path: `${L}/innovation`, name: 'innovation', component: () => import('@/pages/InnovationPage.vue') },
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
    { path: `${L}/entrepreneurs`, name: 'entrepreneurs', component: () => import('@/pages/EntrepreneursPage.vue') },
    { path: `${L}/entrepreneurs/:key`, name: 'entrepreneur', component: () => import('@/pages/EntrepreneurPage.vue'), meta: { title: 'nav.entrepreneurs' } },
    { path: `${L}/account`, name: 'account', component: () => import('@/pages/AccountPage.vue') },
    { path: `${L}/collection-points`, redirect: (to) => ({ path: `/${String(to.params.locale)}/facilities`, hash: '#sccp' }) },
    // role-based administration
    { path: `${L}/admin/login`, name: 'admin-login', component: () => import('@/admin/AdminLogin.vue'), meta: { admin: true, title: 'admin.login.title' } },
    {
      path: `${L}/admin`,
      component: () => import('@/admin/AdminLayout.vue'),
      meta: { admin: true },
      children: [
        { path: '', redirect: (to) => `/${String(to.params.locale)}/admin/dashboard` },
        { path: 'dashboard', name: 'admin-dashboard', component: () => import('@/admin/pages/DashboardView.vue'), meta: { perm: 'dashboard', title: 'admin.nav.dashboard' } },
        { path: 'orders', name: 'admin-orders', component: () => import('@/admin/pages/OrdersView.vue'), meta: { perm: 'orders', title: 'admin.nav.orders' } },
        { path: 'collections', name: 'admin-collections', component: () => import('@/admin/pages/CollectionsView.vue'), meta: { perm: 'collections', title: 'admin.nav.collections' } },
        { path: 'products', name: 'admin-products', component: () => import('@/admin/pages/ProductsView.vue'), meta: { perm: 'products', title: 'admin.nav.products' } },
        { path: 'bookings', name: 'admin-bookings', component: () => import('@/admin/pages/BookingsView.vue'), meta: { perm: 'bookings', title: 'admin.nav.bookings' } },
        { path: 'vendors', name: 'admin-vendors', component: () => import('@/admin/pages/VendorsView.vue'), meta: { perm: 'vendors', title: 'admin.nav.vendors' } },
        { path: 'integrations', name: 'admin-integrations', component: () => import('@/admin/pages/IntegrationsView.vue'), meta: { perm: 'integrations', title: 'admin.nav.integrations' } },
        { path: 'users', name: 'admin-users', component: () => import('@/admin/pages/UsersView.vue'), meta: { perm: 'users', title: 'admin.nav.users' } },
        { path: 'content', name: 'admin-content', component: () => import('@/admin/pages/ContentView.vue'), meta: { perm: 'content', title: 'admin.nav.content' } },
        { path: 'promotions', name: 'admin-promotions', component: () => import('@/admin/pages/PromotionsView.vue'), meta: { perm: 'promotions', title: 'admin.nav.promotions' } },
        { path: 'reports', name: 'admin-reports', component: () => import('@/admin/pages/ReportsView.vue'), meta: { perm: 'reports', title: 'admin.nav.reports' } },
        { path: 'audit', name: 'admin-audit', component: () => import('@/admin/pages/AuditView.vue'), meta: { perm: 'audit', title: 'admin.nav.audit' } },
      ],
    },
    { path: `${L}/search`, name: 'search', component: () => import('@/pages/SearchPage.vue') },
    { path: `${L}/privacy`, name: 'privacy', component: () => import('@/pages/PrivacyPage.vue') },
    { path: `${L}/guide`, name: 'guide', component: () => import('@/pages/GuidePage.vue'), meta: { title: 'guidePage.title' } },
    {
      path: '/:locale(ar|en)/:section/:rest(.*)*',
      name: 'soon',
      component: () => import('@/pages/ComingSoon.vue'),
    },
    { path: '/:pathMatch(.*)*', redirect: '/ar' },
  ],
})

router.beforeEach((to) => {
  const locale = ((to.params.locale as string) || 'ar') as Locale
  setLocale(locale)
  // the admin panel: signed in (with MFA where the role needs it), and only the screens the role may see
  if (to.meta.admin && to.name !== 'admin-login') {
    const { signedIn, can } = useAdmin()
    if (!signedIn.value) return { path: `/${locale}/admin/login`, query: { next: to.fullPath } }
    const perm = to.meta.perm as Perm | undefined
    if (perm && !can(perm)) return `/${locale}/admin/dashboard`
  }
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
    search: 'searchPage.title',
  }
  let section = ''
  if (name === 'article') section = newsById(String(to.params.id))?.title[locale] ?? t('media.title')
  else if (name === 'workshop') section = workshopByKey(to.params.key as WorkshopKey)?.name[locale] ?? t('nav.workshops')
  else if (name === 'product') section = productById(String(to.params.id))?.name[locale] ?? ''
  else if (name === 'soon') section = t(`nav.${String(to.params.section)}`)
  else if (typeof to.meta.title === 'string') section = t(to.meta.title)
  else if (name && name !== 'home') section = t(TITLES[name] ?? `nav.${name}`)
  document.title = section ? `${section} · ${base}` : base

  // a description for every page (F20); the live platform also ships an XML sitemap and structured data
  const DESCS: Record<string, string> = {
    home: 'centre.lede', about: 'aboutPage.lede', workshops: 'workshopsPage.lede', facilities: 'facilities.lede', circular: 'circularPage.lede',
    impact: 'impactPage.lede', innovation: 'innovationPage.lede', media: 'media.lede', market: 'marketPage.lede', donate: 'donatePage.lede',
    training: 'trainingPage.lede', entrepreneurs: 'entrepreneursPage.lede', faq: 'faqPage.lede', contact: 'contactPage.lede', privacy: 'privacyPage.lede',
  }
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = 'description'
    document.head.appendChild(meta)
  }
  meta.content = t(DESCS[name] ?? 'footer.about')
})
