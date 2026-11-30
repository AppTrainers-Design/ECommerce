<script setup lang="ts">
import BrandMark from './BrandMark.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useSectionLink } from '@/composables/useSectionLink'
import { ref } from 'vue'
import { useConsent } from '@/stores/useConsent'
import { useToast } from '@/stores/useToast'

const { t, locale } = useLocalized()
const to = (section: string) => `/${locale.value}/${section}`
const { href, go } = useSectionLink()

// newsletter sign-up (RFP 3.5.6 g); demo: kept in this browser
const { subscribe } = useConsent()
const { show } = useToast()
const email = ref('')
const emailErr = ref(false)
function join() {
  emailErr.value = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
  if (emailErr.value) return
  subscribe(email.value.trim())
  email.value = ''
  show(t('footer.subscribed'))
}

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
      { label: 'impact', route: 'impact' },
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
      { label: 'innovation', route: 'innovation' },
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
        <form class="news" novalidate @submit.prevent="join">
          <label for="nl-email" class="text-[13.5px] font-semibold text-sand-400">{{ t('footer.newsletter') }}</label>
          <div class="news-row">
            <input id="nl-email" v-model="email" type="email" dir="ltr" autocomplete="email" placeholder="name@example.com" :aria-invalid="emailErr" />
            <button type="submit">{{ t('footer.subscribe') }}</button>
          </div>
          <p v-if="emailErr" class="text-[13px] text-coral-500">{{ t('common.badEmail') }}</p>
        </form>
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
        <p class="flex shrink-0 flex-wrap gap-x-4 gap-y-1">
          <RouterLink :to="to('privacy')" class="underline decoration-white/30 hover:decoration-white">{{ t('nav.privacy') }}</RouterLink>
          <RouterLink :to="to('guide')" class="underline decoration-white/30 hover:decoration-white">{{ t('guidePage.title') }}</RouterLink>
          <span>{{ t('footer.credits') }}</span>
        </p>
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
.news {
  margin-top: 22px;
  display: grid;
  gap: 8px;
  max-width: 420px;
}
.news-row {
  display: flex;
  gap: 8px;
}
.news-row input {
  flex: 1;
  min-width: 0;
  height: 44px;
  padding-inline: 12px;
  border: 0;
  border-radius: 6px;
  background: rgb(255 255 255 / 0.08);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.2);
  font: inherit;
  font-size: 15px;
  color: #fff;
}
.news-row input:focus {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--color-sand-400);
}
.news-row button {
  height: 44px;
  padding-inline: 16px;
  border-radius: 6px;
  background: var(--color-sand-150);
  color: var(--color-sea-900);
  font-weight: 700;
  font-size: 14.5px;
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
