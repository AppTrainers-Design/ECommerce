<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight, Search } from 'lucide-vue-next'
import StrataVessel from './StrataVessel.vue'
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useLocalized()
const router = useRouter()
const query = ref('')

function submit() {
  const q = query.value.trim()
  router.push(q ? { path: `/${locale.value}/search`, query: { q } } : `/${locale.value}/market`)
}
</script>

<template>
  <section class="hero container-page" aria-labelledby="hero-title">
    <div class="copy">
      <h1 id="hero-title" class="headline">
        <span>{{ t('hero.l1') }}</span>
        <span>{{ t('hero.l2') }}</span>
        <span class="poured"><span>{{ t('hero.l3') }}</span></span>
      </h1>
      <p class="lede">{{ t('hero.lede') }}</p>

      <form class="act" role="search" @submit.prevent="submit">
        <label class="search">
          <Search class="size-5 shrink-0 text-sea-800/60" aria-hidden="true" />
          <span class="visually-hidden">{{ t('hero.searchLabel') }}</span>
          <input v-model="query" type="search" :placeholder="t('hero.searchPlaceholder')" />
        </label>
        <button type="submit" class="cta">
          {{ t('hero.cta') }}
          <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
        </button>
      </form>

      <RouterLink :to="`/${locale}/donate`" class="donate-link donate-wide">{{ t('hero.donate') }}</RouterLink>
    </div>

    <StrataVessel class="vessel-slot" />
    <RouterLink :to="`/${locale}/donate`" class="donate-link donate-phone">{{ t('hero.donate') }}</RouterLink>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  gap: 32px;
  padding-block: 20px 48px;
}
@media (width >= 40rem) {
  .hero {
    gap: 48px;
    padding-block: 28px 56px;
  }
}
@media (width >= 64rem) {
  .hero {
    grid-template-columns: minmax(0, 1fr) 440px;
    gap: 72px;
    padding-block: 26px 72px;
    align-items: start;
  }
}
@media (width >= 80rem) {
  .hero {
    grid-template-columns: minmax(0, 1fr) 470px;
  }
}

.copy {
  padding-top: 8px;
}
@media (width >= 64rem) {
  .copy {
    padding-top: 64px;
  }
}

.headline {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.05rem, 1rem + 4.4vw, 3.9rem);
  line-height: 1.2;
  color: var(--color-sea-800);
}
.headline > span {
  display: block;
}
.headline:dir(ltr) {
  line-height: 1.08;
  letter-spacing: -0.02em;
}
.poured > span {
  position: relative;
  z-index: 0;
  white-space: nowrap;
}
.poured > span::after {
  content: '';
  position: absolute;
  inset: 58% -0.12em 4% -0.12em;
  z-index: -1;
  border-radius: 3px;
  background: var(--color-sand-200);
}

.lede {
  margin-top: 20px;
  max-width: 60ch;
  font-size: clamp(1.05rem, 0.98rem + 0.3vw, 1.18rem);
  line-height: 1.8;
  color: rgb(15 76 92 / 0.86);
}

.act {
  margin-top: 26px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.search {
  flex: 1 1 280px;
  max-width: 440px;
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
.cta {
  height: 58px;
  padding-inline: 30px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border-radius: 6px;
  background: var(--color-coral-500);
  color: #fff;
  font-size: 19.5px;
  font-weight: 700;
  transition:
    background 0.2s,
    transform 0.2s var(--ease-pour);
}
.cta:hover {
  background: var(--color-coral-600);
}
.cta:active {
  transform: translateY(1px);
}
@media (width < 40rem) {
  .cta {
    flex: 1 1 100%;
    justify-content: center;
  }
}

.donate-link {
  display: inline-block;
  margin-top: 18px;
  font-size: 16px;
  font-weight: 600;
  color: var(--color-lagoon-700);
  text-decoration: underline;
  text-decoration-color: rgb(23 107 107 / 0.4);
}
.donate-link:hover {
  text-decoration-color: currentColor;
}
.donate-phone {
  display: none;
}
@media (width < 40rem) {
  .donate-wide {
    display: none;
  }
  .donate-phone {
    display: inline-block;
    margin-top: -8px;
  }
}

@media (width < 64rem) {
  .vessel-slot {
    max-width: 440px;
    width: 100%;
    margin-inline: auto;
  }
}
</style>
