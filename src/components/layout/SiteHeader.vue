<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, Search, ShoppingBag, X } from 'lucide-vue-next'
import BrandMark from './BrandMark.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCart } from '@/stores/useCart'
import { useCurrentSection, useSectionLink } from '@/composables/useSectionLink'

const { t, locale } = useLocalized()
const route = useRoute()
const { count } = useCart()

// The official website first, the market last; each item jumps to its section of the home page.
const NAV = ['about', 'workshops', 'facilities', 'circular', 'media', 'market'] as const

const open = ref(false)
const scrolled = ref(false)

const to = (section?: string) => (section ? `/${locale.value}/${section}` : `/${locale.value}`)
const { href, go } = useSectionLink()
const current = useCurrentSection()
const isActive = (id: string) => route.name === 'home' && current.value === id

function navigate(e: MouseEvent, id: string) {
  open.value = false
  go(e, id)
}

const otherLocale = computed(() => (locale.value === 'ar' ? 'en' : 'ar'))
const switchTarget = computed(() => {
  const rest = route.path.replace(/^\/(ar|en)/, '')
  return { path: `/${otherLocale.value}${rest}`, query: route.query }
})

function onScroll() {
  scrolled.value = window.scrollY > 8
}
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
watch(
  () => route.fullPath,
  () => (open.value = false),
)
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled || open }">
    <div class="container-page flex h-[76px] items-center justify-between gap-6">
      <RouterLink :to="to()" class="brand" :aria-label="t('a11y.home')">
        <BrandMark class="h-[46px] w-[35px] shrink-0" />
        <span class="flex min-w-0 flex-col leading-tight">
          <strong class="brand-name font-display font-extrabold">{{ t('brand.name') }}</strong>
          <span class="brand-place text-[12.5px] font-medium text-lagoon-700">{{ t('brand.place') }} · {{ t('brand.short') }}</span>
        </span>
      </RouterLink>

      <nav class="hidden xl:block" :aria-label="t('a11y.mainNav')">
        <ul class="flex items-center gap-7 xl:gap-9">
          <li v-for="item in NAV" :key="item">
            <a
              :href="href(item)"
              class="nav-link"
              :class="{ 'is-active': isActive(item) }"
              :aria-current="isActive(item) ? 'location' : undefined"
              @click="navigate($event, item)"
              >{{ t(`nav.${item}`) }}</a
            >
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-1 sm:gap-2">
        <RouterLink :to="to('search')" class="tool search-tool" :aria-label="t('a11y.search')">
          <Search class="size-[21px]" aria-hidden="true" />
        </RouterLink>
        <RouterLink :to="switchTarget" class="tool lang" :lang="otherLocale" :aria-label="t('lang.switchName')">
          {{ t('lang.switch') }}
        </RouterLink>
        <RouterLink :to="to('cart')" class="tool relative" :aria-label="t('a11y.cart', { n: count })">
          <ShoppingBag class="size-[22px]" aria-hidden="true" />
          <span v-if="count" class="cart-count" aria-hidden="true">{{ count }}</span>
        </RouterLink>
        <button
          type="button"
          class="tool menu-btn"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          :aria-label="open ? t('a11y.close') : t('a11y.menu')"
          @click="open = !open"
        >
          <X v-if="open" class="size-6" aria-hidden="true" />
          <Menu v-else class="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav v-show="open" id="mobile-nav" class="mobile-nav xl:hidden" :aria-label="t('a11y.mainNav')">
      <ul class="container-page py-4">
        <li v-for="item in NAV" :key="item">
          <a :href="href(item)" class="mobile-link" @click="navigate($event, item)">{{ t(`nav.${item}`) }}</a>
        </li>
      </ul>
    </nav>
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
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--color-sea-800);
  text-decoration: none;
  min-width: 0;
}
.nav-link {
  display: inline-block;
  padding-block: 8px 6px;
  font-size: 15.5px;
  font-weight: 500;
  color: rgb(15 76 92 / 0.8);
  text-decoration: none;
  box-shadow: inset 0 -3px 0 transparent;
  transition:
    color 0.2s,
    box-shadow 0.25s var(--ease-pour);
}
.nav-link:hover {
  color: var(--color-sea-800);
  box-shadow: inset 0 -3px 0 var(--color-sand-200);
}
.nav-link.is-active {
  color: var(--color-sea-800);
  font-weight: 600;
  box-shadow: inset 0 -3px 0 var(--color-sand-400);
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
@media (width >= 80rem) {
  .menu-btn,
  .mobile-nav {
    display: none !important;
  }
}
.brand-name {
  font-size: 17px;
}
@media (width < 40rem) {
  .brand-name {
    font-size: 13.5px;
    max-width: 150px;
  }
  .brand-place,
  .search-tool {
    display: none;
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
.mobile-nav {
  border-top: 1px solid rgb(15 76 92 / 0.1);
  background: var(--color-paper);
}
.mobile-link {
  display: block;
  padding: 12px 0;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 21px;
  color: var(--color-sea-800);
  text-decoration: none;
  border-bottom: 1px solid rgb(15 76 92 / 0.08);
}
</style>
