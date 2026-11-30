<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import CentreVessel from './CentreVessel.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useSectionLink } from '@/composables/useSectionLink'

const { t } = useLocalized()
const { href, go } = useSectionLink()

const PARTNERS = [
  { role: 'footer.owned', name: 'footer.aseza' },
  { role: 'footer.implemented', name: 'footer.undp' },
  { role: 'footer.funded', name: 'footer.eu' },
]
</script>

<template>
  <section id="top" class="hero container-page" aria-labelledby="hero-title">
    <div class="copy">
      <h1 id="hero-title" class="headline">
        <span>{{ t('centre.l1') }}</span>
        <span>{{ t('centre.l2') }}</span>
        <span class="poured"><span>{{ t('centre.l3') }}</span></span>
      </h1>
      <p class="lede">{{ t('centre.lede') }}</p>

      <div class="act">
        <a :href="href('about')" class="cta" @click="go($event, 'about')">
          {{ t('centre.cta') }}
          <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
        </a>
        <a :href="href('market')" class="shop-link" @click="go($event, 'market')">{{ t('centre.shop') }}</a>
      </div>

      <ul class="partners" :aria-label="t('about.partnersTitle')">
        <li v-for="p in PARTNERS" :key="p.name">
          <span class="p-role">{{ t(p.role) }}</span>
          <span class="p-name">{{ t(p.name) }}</span>
        </li>
      </ul>
    </div>

    <CentreVessel class="vessel-slot" />
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  gap: 36px;
  padding-block: 20px 64px;
}
@media (width >= 40rem) {
  .hero {
    gap: 48px;
    padding-block: 28px 72px;
  }
}
@media (width >= 64rem) {
  .hero {
    grid-template-columns: minmax(0, 1fr) 440px;
    gap: 72px;
    padding-block: 26px 88px;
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
    padding-top: 72px;
  }
}

.headline {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.1rem, 1rem + 4.6vw, 4.1rem);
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
  margin-top: 22px;
  max-width: 56ch;
  font-size: clamp(1.05rem, 0.98rem + 0.3vw, 1.2rem);
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}

.act {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 30px;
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
  text-decoration: none;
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
.shop-link {
  font-size: 16.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
  text-decoration: underline;
  text-decoration-color: rgb(23 107 107 / 0.4);
}
.shop-link:hover {
  text-decoration-color: currentColor;
}
@media (width < 40rem) {
  .cta {
    flex: 1 1 100%;
    justify-content: center;
  }
}

.partners {
  margin-top: 44px;
  max-width: 660px;
  display: grid;
  gap: 14px;
  padding-top: 22px;
  border-top: 1px solid rgb(15 76 92 / 0.16);
}
@media (width >= 48rem) {
  .partners {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 28px;
  }
}
.partners li {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.p-role {
  font-size: 12.5px;
  color: rgb(15 76 92 / 0.74);
}
.p-name {
  font-size: 14px;
  font-weight: 600;
  line-height: 1.55;
}

@media (width < 64rem) {
  .vessel-slot {
    max-width: 440px;
    width: 100%;
    margin-inline: auto;
  }
}
</style>
