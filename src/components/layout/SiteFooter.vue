<script setup lang="ts">
import BrandMark from './BrandMark.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useSectionLink } from '@/composables/useSectionLink'

const { t, locale } = useLocalized()
const to = (section: string) => `/${locale.value}/${section}`
const { href, go } = useSectionLink()

/** `section` jumps to a part of the home page; `route` opens a page of its own. */
interface FooterLink {
  label: string
  section?: string
  route?: string
}
const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: 'footer.colCentre',
    links: [
      { label: 'about', route: 'about' },
      { label: 'workshops', route: 'workshops' },
      { label: 'facilities', route: 'facilities' },
      { label: 'circular', route: 'circular' },
      { label: 'media', route: 'media' },
    ],
  },
  {
    title: 'footer.colMarket',
    links: [
      { label: 'market', route: 'market' },
      { label: 'entrepreneurs', route: 'entrepreneurs' },
      { label: 'cart', route: 'cart' },
      { label: 'account', route: 'account' },
    ],
  },
  {
    title: 'footer.colServices',
    links: [
      { label: 'donate', route: 'donate' },
      { label: 'track', route: 'track' },
      { label: 'training', route: 'training' },
      { label: 'collection-points', route: 'collection-points' },
      { label: 'faq', route: 'faq' },
      { label: 'contact', route: 'contact' },
    ],
  },
]

const PARTNERS = [
  { role: 'footer.owned', name: 'footer.aseza', file: 'logos/aseza.svg' },
  { role: 'footer.implemented', name: 'footer.undp', file: 'logos/undp.svg' },
  { role: 'footer.funded', name: 'footer.eu', file: 'logos/eu.svg' },
]
</script>

<template>
  <footer class="relative bg-sea-900 text-sand-100">
    <WaveEdge :variant="3" class="absolute inset-x-0 -top-[22px] h-[23px] text-sea-900" />
    <div class="container-page grid gap-12 pb-10 pt-16 lg:grid-cols-[1.3fr_2fr]">
      <div>
        <div class="flex items-center gap-3">
          <BrandMark inverse class="h-[46px] w-[35px]" />
          <p class="font-display text-[18px] font-extrabold leading-tight text-white">
            {{ t('brand.name') }}<br /><span class="text-[13px] font-medium text-sand-200">{{ t('brand.place') }}</span>
          </p>
        </div>
        <p class="mt-5 max-w-[46ch] text-[15px] leading-7 text-sand-200">{{ t('footer.about') }}</p>
        <address class="mt-5 not-italic text-[14px] leading-7 text-sand-200">
          {{ t('footer.address') }}<br />{{ t('footer.hours') }}<br />
          <span dir="ltr">+962 3 000 0000 · info@ccec.example</span>
          <span class="text-sand-400"> ({{ t('footer.contactNote') }})</span>
        </address>
      </div>

      <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
        <div v-for="col in COLUMNS" :key="col.title">
          <h2 class="text-[13.5px] font-semibold text-sand-400">{{ t(col.title) }}</h2>
          <ul class="mt-3 space-y-2">
            <li v-for="link in col.links" :key="link.label">
              <a v-if="link.section" :href="href(link.section)" class="footer-link" @click="go($event, link.section)">{{
                t(`nav.${link.label}`)
              }}</a>
              <RouterLink v-else :to="to(link.route ?? '')" class="footer-link">{{ t(`nav.${link.label}`) }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="container-page">
      <ul class="grid gap-4 border-t border-white/10 py-8 sm:grid-cols-3">
        <li v-for="p in PARTNERS" :key="p.name" class="flex items-center gap-4">
          <span class="text-[12.5px] text-sand-400">{{ t(p.role) }}</span>
          <span class="logo-slot">
            <img :src="p.file" :alt="t(p.name)" class="h-full w-full object-contain" />
          </span>
        </li>
      </ul>
    </div>

    <div class="bg-[#072A33]">
      <div class="container-page flex flex-col gap-2 py-5 text-[12.5px] leading-6 text-sand-200 md:flex-row md:items-center md:justify-between">
        <p>{{ t('footer.demo') }}</p>
        <p class="shrink-0">{{ t('footer.credits') }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer-link {
  font-size: 14.5px;
  color: var(--color-sand-100);
  text-decoration: none;
}
.footer-link:hover {
  color: #fff;
  text-decoration: underline;
}
.logo-slot {
  display: block;
  height: 56px;
  flex: 1;
  max-width: 220px;
  border-radius: 6px;
  background: rgb(255 255 255 / 0.04);
}
</style>
