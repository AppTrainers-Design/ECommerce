<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'

interface Props {
  title: string
  lede: string
  image?: string
  imagePosition?: string
  /** an extra step between Home and this page */
  crumb?: { label: string; to: string }
}
defineProps<Props>()

const { t, locale } = useLocalized()
</script>

<template>
  <section class="ph container-page" aria-labelledby="page-title">
    <div class="ph-copy">
      <nav class="crumbs" :aria-label="t('a11y.breadcrumb')">
        <ol>
          <li>
            <RouterLink :to="`/${locale}`">{{ t('nav.home') }}</RouterLink>
          </li>
          <li v-if="crumb">
            <RouterLink :to="crumb.to">{{ crumb.label }}</RouterLink>
          </li>
          <li aria-current="page">{{ title }}</li>
        </ol>
      </nav>
      <h1 id="page-title" class="ph-title">{{ title }}</h1>
      <p class="ph-lede">{{ lede }}</p>
      <slot />
    </div>
    <div v-if="image || $slots.aside" class="ph-aside">
      <slot name="aside">
        <img :src="image" alt="" class="ph-img" :style="{ objectPosition: imagePosition }" />
      </slot>
    </div>
  </section>
</template>

<style scoped>
.ph {
  display: grid;
  gap: 32px;
  padding-block: 26px 64px;
}
@media (width >= 64rem) {
  .ph {
    grid-template-columns: minmax(0, 1fr) 360px;
    gap: 72px;
    align-items: end;
    padding-block: 34px 84px;
  }
}
.crumbs ol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.76);
}
.crumbs li + li::before {
  content: '/';
  margin-inline: 8px;
  color: rgb(15 76 92 / 0.45);
}
.crumbs a {
  color: var(--color-lagoon-700);
  text-decoration: none;
}
.crumbs a:hover {
  text-decoration: underline;
}
.crumbs [aria-current] {
  max-width: 34ch;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ph-title {
  margin-top: 18px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.05rem, 1.2rem + 3.4vw, 3.5rem);
  line-height: 1.22;
}
.ph-title:dir(ltr) {
  line-height: 1.1;
  letter-spacing: -0.02em;
}
.ph-lede {
  margin-top: 16px;
  max-width: 58ch;
  font-size: clamp(1.05rem, 0.98rem + 0.3vw, 1.2rem);
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}
.ph-img {
  display: block;
  width: 100%;
  aspect-ratio: 360 / 420;
  object-fit: cover;
  border-radius: 999px 999px 20px 20px;
  box-shadow:
    0 0 0 1.5px rgb(15 76 92 / 0.14),
    var(--shadow-depth-2);
}
@media (width < 64rem) {
  .ph-aside {
    max-width: 420px;
  }
  .ph-img {
    aspect-ratio: 4 / 3;
  }
}
</style>
