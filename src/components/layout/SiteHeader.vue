<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  Building2,
  CalendarCheck,
  ChartColumn,
  ChevronDown,
  GraduationCap,
  Hammer,
  Info,
  Lightbulb,
  MapPin,
  Menu,
  PackageSearch,
  Search,
  ShoppingBag,
  Truck,
  UserRound,
  Users,
  X,
} from 'lucide-vue-next'
import BrandMark from './BrandMark.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCart } from '@/stores/useCart'
import { CATEGORIES } from '@/data/categories'

const { t, tx, locale } = useLocalized()
const route = useRoute()
const { count } = useCart()

interface Item {
  to: string
  label: string
  desc: string
  icon: unknown
}
interface Group {
  key: string
  label: string
  /** a group without items is a plain link */
  to?: string
  items?: Item[]
  /** route names that light this group up */
  routes: string[]
}

/** The site's main sections, grouped the way visitors look for them: the Centre, its market, its services, then learning and news. */
const GROUPS: Group[] = [
  {
    key: 'centre',
    label: 'header.centre',
    items: [
      { to: 'about', label: 'nav.about', desc: 'header.d.about', icon: Info },
      { to: 'workshops', label: 'nav.workshops', desc: 'header.d.workshops', icon: Hammer },
      { to: 'facilities', label: 'nav.facilities', desc: 'header.d.facilities', icon: Building2 },
      { to: 'impact', label: 'nav.impact', desc: 'header.d.impact', icon: ChartColumn },
      { to: 'contact', label: 'nav.contact', desc: 'header.d.contact', icon: MapPin },
    ],
    routes: ['about', 'workshops', 'workshop', 'facilities', 'impact', 'contact'],
  },
  {
    key: 'market',
    label: 'nav.market',
    items: [
      { to: 'market', label: 'header.allPieces', desc: 'header.d.market', icon: ShoppingBag },
      { to: 'entrepreneurs', label: 'nav.entrepreneurs', desc: 'header.d.entrepreneurs', icon: Users },
      { to: 'track', label: 'nav.track', desc: 'header.d.track', icon: PackageSearch },
    ],
    routes: ['market', 'product', 'trace', 'cart', 'checkout', 'pay', 'order', 'entrepreneurs', 'entrepreneur'],
  },
  {
    key: 'services',
    label: 'header.services',
    items: [
      { to: 'donate', label: 'nav.donate', desc: 'header.d.donate', icon: Truck },
      { to: 'training', label: 'nav.training', desc: 'header.d.training', icon: GraduationCap },
      { to: 'facilities#booking', label: 'nav.booking', desc: 'header.d.booking', icon: CalendarCheck },
      { to: 'innovation', label: 'nav.innovation', desc: 'header.d.innovation', icon: Lightbulb },
    ],
    routes: ['donate', 'collection', 'training', 'innovation', 'track'],
  },
  { key: 'circular', label: 'nav.circular', to: 'circular', routes: ['circular'] },
  { key: 'media', label: 'nav.media', to: 'media', routes: ['media', 'article'] },
]

const link = (to: string) => {
  const [path, hash] = to.split('#')
  return hash ? { path: `/${locale.value}/${path}`, hash: `#${hash}` } : `/${locale.value}/${path}`
}
const home = computed(() => `/${locale.value}`)
const isActive = (g: Group) => g.routes.includes(String(route.name ?? ''))

/* ---------- desktop drop-downs: click or hover (mouse), close on outside click, Escape and navigation ---------- */
const openKey = ref<string | null>(null)
// a click on a menu the mouse already opened pins it open instead of closing it
const pinned = ref(false)
let hoverTimer: number | undefined
function toggle(key: string) {
  if (openKey.value === key && !pinned.value) {
    pinned.value = true
    return
  }
  pinned.value = openKey.value !== key
  openKey.value = openKey.value === key ? null : key
}
function hoverOpen(e: PointerEvent, key: string) {
  if (e.pointerType !== 'mouse') return
  window.clearTimeout(hoverTimer)
  if (openKey.value !== key) pinned.value = false
  openKey.value = key
}
function hoverClose(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || pinned.value) return
  window.clearTimeout(hoverTimer)
  hoverTimer = window.setTimeout(() => (openKey.value = null), 160)
}
const headerEl = ref<HTMLElement | null>(null)
function onDocPointer(e: PointerEvent) {
  if (openKey.value && headerEl.value && !headerEl.value.contains(e.target as Node)) openKey.value = null
}
function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape') return
  if (openKey.value) {
    const key = openKey.value
    openKey.value = null
    document.getElementById(`hd-btn-${key}`)?.focus()
  } else if (drawer.value) {
    drawer.value = false
  }
}

/* ---------- mobile and tablet: one full panel, grouped ---------- */
const drawer = ref(false)
watch(drawer, (v) => (document.body.style.overflow = v ? 'hidden' : ''))

const scrolled = ref(false)
function onScroll() {
  scrolled.value = window.scrollY > 8
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('pointerdown', onDocPointer)
  document.addEventListener('keydown', onKey)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('pointerdown', onDocPointer)
  document.removeEventListener('keydown', onKey)
  document.body.style.overflow = ''
})
watch(
  () => route.fullPath,
  () => {
    openKey.value = null
    drawer.value = false
  },
)

const otherLocale = computed(() => (locale.value === 'ar' ? 'en' : 'ar'))
const switchTarget = computed(() => {
  const rest = route.path.replace(/^\/(ar|en)/, '')
  return { path: `/${otherLocale.value}${rest}`, query: route.query, hash: route.hash }
})
</script>

<template>
  <header ref="headerEl" class="site-header" :class="{ 'is-scrolled': scrolled || drawer }">
    <div class="container-page bar">
      <RouterLink :to="home" class="brand" :aria-label="t('a11y.home')">
        <BrandMark class="h-[46px] w-[35px] shrink-0" />
        <span class="flex min-w-0 flex-col leading-tight">
          <strong class="brand-name font-display font-extrabold">{{ t('brand.name') }}</strong>
          <span class="brand-place">{{ t('brand.place') }} · {{ t('brand.short') }}</span>
        </span>
      </RouterLink>

      <nav class="main-nav" :aria-label="t('a11y.mainNav')">
        <ul class="nav-list">
          <li v-for="g in GROUPS" :key="g.key" class="nav-li" @pointerenter="g.items && hoverOpen($event, g.key)" @pointerleave="g.items && hoverClose($event)">
            <RouterLink v-if="g.to" :to="link(g.to)" class="nav-top" :class="{ 'is-active': isActive(g) }">{{ t(g.label) }}</RouterLink>
            <template v-else>
              <button
                :id="`hd-btn-${g.key}`"
                type="button"
                class="nav-top"
                :class="{ 'is-active': isActive(g), 'is-open': openKey === g.key }"
                :aria-expanded="openKey === g.key"
                :aria-controls="`hd-panel-${g.key}`"
                @click="toggle(g.key)"
              >
                {{ t(g.label) }}
                <ChevronDown class="chev size-4" aria-hidden="true" />
              </button>
              <Transition name="drop">
                <div v-show="openKey === g.key" :id="`hd-panel-${g.key}`" class="panel" :class="{ 'is-wide': g.key === 'market' }">
                  <ul class="panel-links">
                    <li v-for="i in g.items" :key="i.to">
                      <RouterLink :to="link(i.to)" class="p-link">
                        <component :is="i.icon" class="p-icon" aria-hidden="true" />
                        <span class="min-w-0">
                          <b>{{ t(i.label) }}</b>
                          <small>{{ t(i.desc) }}</small>
                        </span>
                      </RouterLink>
                    </li>
                  </ul>
                  <div v-if="g.key === 'market'" class="depts">
                    <p class="depts-title">{{ t('header.departments') }}</p>
                    <ul>
                      <li v-for="c in CATEGORIES" :key="c.key">
                        <RouterLink :to="{ path: `/${locale}/market`, query: { cat: c.key } }">
                          <span class="dot" :style="{ background: c.band }" aria-hidden="true" />
                          {{ tx(c.name) }}
                        </RouterLink>
                      </li>
                    </ul>
                  </div>
                </div>
              </Transition>
            </template>
          </li>
        </ul>
      </nav>

      <div class="tools">
        <RouterLink :to="`/${locale}/search`" class="tool search-tool" :aria-label="t('header.searchSite')">
          <Search class="size-[21px]" aria-hidden="true" />
        </RouterLink>
        <RouterLink :to="switchTarget" class="tool lang" :lang="otherLocale" :aria-label="t('lang.switchName')">{{ t('lang.switch') }}</RouterLink>
        <RouterLink :to="`/${locale}/account`" class="tool" :aria-label="t('nav.account')">
          <UserRound class="size-[22px]" aria-hidden="true" />
        </RouterLink>
        <RouterLink :to="`/${locale}/cart`" class="tool relative" :aria-label="t('a11y.cart', { n: count })">
          <ShoppingBag class="size-[22px]" aria-hidden="true" />
          <span v-if="count" class="cart-count" aria-hidden="true">{{ count }}</span>
        </RouterLink>
        <RouterLink :to="`/${locale}/donate`" class="cta">{{ t('header.cta') }}</RouterLink>
        <button
          type="button"
          class="tool menu-btn"
          :aria-expanded="drawer"
          aria-controls="site-drawer"
          :aria-label="drawer ? t('a11y.close') : t('a11y.menu')"
          @click="drawer = !drawer"
        >
          <X v-if="drawer" class="size-6" aria-hidden="true" />
          <Menu v-else class="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div v-show="drawer" id="site-drawer" class="drawer">
      <nav class="container-page drawer-inner" :aria-label="t('a11y.mainNav')">
        <RouterLink :to="`/${locale}/search`" class="d-search">
          <Search class="size-5" aria-hidden="true" />
          {{ t('header.searchSite') }}
        </RouterLink>
        <section v-for="g in GROUPS.filter((x) => x.items)" :key="g.key" class="d-group">
          <h2 class="d-title">{{ t(g.label) }}</h2>
          <ul>
            <li v-for="i in g.items" :key="i.to">
              <RouterLink :to="link(i.to)" class="d-link">
                <component :is="i.icon" class="size-5 shrink-0 text-lagoon-700" aria-hidden="true" />
                {{ t(i.label) }}
              </RouterLink>
            </li>
          </ul>
        </section>
        <section class="d-group">
          <h2 class="d-title">{{ t('header.learn') }}</h2>
          <ul>
            <li v-for="g in GROUPS.filter((x) => x.to)" :key="g.key">
              <RouterLink :to="link(g.to!)" class="d-link">{{ t(g.label) }}</RouterLink>
            </li>
          </ul>
        </section>
        <RouterLink :to="`/${locale}/donate`" class="btn-coral d-cta">{{ t('header.cta') }}</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--color-paper);
  transition: box-shadow 0.3s var(--ease-pour);
}
.site-header.is-scrolled {
  box-shadow: 0 1px 0 rgb(15 76 92 / 0.1), var(--shadow-depth-1);
}
.bar {
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  color: var(--color-sea-800);
  text-decoration: none;
}
.brand-name {
  font-size: 17px;
  white-space: nowrap;
}
.brand-place {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--color-lagoon-700);
}
@media (width < 40rem) {
  .brand {
    gap: 10px;
  }
  .brand-name {
    max-width: 128px;
    font-size: 13px;
    line-height: 1.3;
    white-space: normal;
    text-wrap: balance;
  }
  .brand-place {
    display: none;
  }
}

/* desktop navigation from 80rem; below that the drawer carries everything */
.main-nav {
  display: none;
}
@media (width >= 80rem) {
  .main-nav {
    display: block;
  }
}
.nav-list {
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav-li {
  position: relative;
}
.nav-top {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 8px;
  font-size: 15.5px;
  font-weight: 500;
  color: rgb(15 76 92 / 0.85);
  text-decoration: none;
  white-space: nowrap;
  transition:
    background 0.2s,
    color 0.2s;
}
.nav-top:hover,
.nav-top.is-open {
  background: var(--color-sand-100);
  color: var(--color-sea-800);
}
.nav-top.is-active {
  color: var(--color-sea-800);
  font-weight: 700;
  box-shadow: inset 0 -3px 0 var(--color-sand-400);
  border-end-start-radius: 0;
  border-end-end-radius: 0;
}
.chev {
  transition: transform 0.25s var(--ease-pour);
}
.nav-top.is-open .chev {
  transform: rotate(180deg);
}

.panel {
  position: absolute;
  top: calc(100% + 8px);
  inset-inline-start: 0;
  z-index: 50;
  width: 340px;
  padding: 10px;
  border-radius: 14px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.1),
    var(--shadow-depth-4);
}
.panel::before {
  /* a bridge over the gap, so the pointer can travel from the button to the panel */
  content: '';
  position: absolute;
  inset-inline: 0;
  top: -10px;
  height: 10px;
}
.panel.is-wide {
  width: 560px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 190px;
  gap: 8px;
}
.p-link {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  color: var(--color-sea-800);
  text-decoration: none;
}
.p-link:hover,
.p-link:focus-visible {
  background: var(--color-sand-100);
}
.p-icon {
  flex-shrink: 0;
  width: 20px;
  height: 20px;
  margin-top: 2px;
  color: var(--color-lagoon-700);
}
.p-link b {
  display: block;
  font-size: 15px;
  font-weight: 700;
}
.p-link small {
  display: block;
  margin-top: 1px;
  font-size: 13px;
  line-height: 1.5;
  color: rgb(15 76 92 / 0.75);
}
.depts {
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--color-sand-50);
}
.depts-title {
  font-size: 12.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.72);
}
.depts ul {
  margin-top: 6px;
  display: grid;
  gap: 2px;
}
.depts a {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 4px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-sea-800);
  text-decoration: none;
}
.depts a:hover {
  background: var(--color-sand-100);
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  box-shadow: inset 0 0 0 1px rgb(15 76 92 / 0.2);
}
.drop-enter-active,
.drop-leave-active {
  transition:
    opacity 0.2s var(--ease-pour),
    transform 0.3s var(--ease-pour);
}
.drop-enter-from,
.drop-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

.tools {
  display: flex;
  align-items: center;
  gap: 4px;
}
.tool {
  display: inline-grid;
  place-items: center;
  min-width: 44px;
  height: 44px;
  border-radius: 8px;
  color: var(--color-sea-800);
  text-decoration: none;
  transition: background 0.2s;
}
.tool:hover {
  background: var(--color-sand-100);
}
.lang {
  font-weight: 700;
  font-size: 15px;
}
.cta {
  display: none;
  margin-inline-start: 8px;
  height: 42px;
  padding-inline: 16px;
  align-items: center;
  border-radius: 6px;
  background: var(--color-sea-800);
  color: #fff;
  font-size: 14.5px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.2s;
}
.cta:hover {
  background: var(--color-sea-900);
}
@media (width >= 90rem) {
  .cta {
    display: inline-flex;
  }
}
@media (width >= 80rem) {
  .menu-btn {
    display: none;
  }
}
@media (width < 40rem) {
  .search-tool {
    display: none;
  }
  .tool {
    min-width: 40px;
  }
}
.cart-count {
  position: absolute;
  top: 3px;
  inset-inline-end: 1px;
  min-width: 19px;
  height: 19px;
  padding-inline: 4px;
  border-radius: 10px;
  background: var(--color-sea-800);
  color: #fff;
  font-size: 11.5px;
  font-weight: 600;
  display: grid;
  place-items: center;
  box-shadow: 0 0 0 2px var(--color-paper);
}

/* the drawer: below the bar, filling the screen, grouped like the desktop menu */
.drawer {
  position: absolute;
  inset-inline: 0;
  top: 100%;
  height: calc(100dvh - 76px);
  overflow-y: auto;
  border-top: 1px solid rgb(15 76 92 / 0.1);
  background: var(--color-paper);
}
@media (width >= 80rem) {
  .drawer {
    display: none !important;
  }
}
.drawer-inner {
  display: grid;
  gap: 22px;
  padding-block: 18px 40px;
}
@media (width >= 48rem) {
  .drawer-inner {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 26px 40px;
  }
}
.d-search {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 50px;
  padding-inline: 14px;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.2);
  color: rgb(15 76 92 / 0.75);
  text-decoration: none;
}
@media (width >= 48rem) {
  .d-search,
  .d-cta {
    grid-column: 1 / -1;
  }
}
.d-title {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-ochre-700);
}
.d-group ul {
  margin-top: 6px;
  border-top: 1px solid rgb(15 76 92 / 0.1);
}
.d-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 2px;
  border-bottom: 1px solid rgb(15 76 92 / 0.08);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
  color: var(--color-sea-800);
  text-decoration: none;
}
.d-cta {
  justify-self: stretch;
}
</style>
