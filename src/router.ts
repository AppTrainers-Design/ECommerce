import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import { i18n, setLocale, type Locale } from '@/i18n'
import { SECTION_OFFSET } from '@/composables/useSectionLink'

export const router = createRouter({
  // Hash history: deep links never 404 on GitHub Pages.
  history: createWebHashHistory(),
  scrollBehavior: (to, _from, saved) => {
    if (saved) return saved
    if (to.hash) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      return { el: to.hash, top: SECTION_OFFSET, behavior: reduce ? 'auto' : 'smooth' }
    }
    return { top: 0 }
  },
  routes: [
    { path: '/', redirect: '/ar' },
    { path: '/:locale(ar|en)', name: 'home', component: HomePage },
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
  const section = to.name === 'soon' ? t(`nav.${String(to.params.section)}`) : ''
  document.title = section ? `${section} · ${base}` : base
})
