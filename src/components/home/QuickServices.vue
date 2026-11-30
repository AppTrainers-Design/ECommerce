<script setup lang="ts">
import { CalendarCheck, GraduationCap, Lightbulb, PackageSearch, ShoppingBag, Truck } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'

/** Quick access to the public services, straight under the hero (Annex 1-A, Home). */
const { t, locale } = useLocalized()
const ITEMS = [
  { key: 'donate', to: 'donate', icon: Truck },
  { key: 'training', to: 'training', icon: GraduationCap },
  { key: 'booking', to: 'facilities#booking', icon: CalendarCheck },
  { key: 'track', to: 'track', icon: PackageSearch },
  { key: 'shop', to: 'market', icon: ShoppingBag },
  { key: 'apply', to: 'innovation#apply', icon: Lightbulb },
]
const target = (to: string) => {
  const [path, hash] = to.split('#')
  return hash ? { path: `/${locale.value}/${path}`, hash: `#${hash}` } : `/${locale.value}/${path}`
}
</script>

<template>
  <nav class="quick container-page" :aria-label="t('quick.title')">
    <h2 class="visually-hidden">{{ t('quick.title') }}</h2>
    <ul>
      <li v-for="i in ITEMS" :key="i.key">
        <RouterLink :to="target(i.to)" class="q">
          <component :is="i.icon" class="size-5 shrink-0 text-lagoon-700" aria-hidden="true" />
          {{ t(`quick.${i.key}`) }}
        </RouterLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.quick {
  padding-bottom: 56px;
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.q {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border-radius: 999px;
  background: #fff;
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.12),
    var(--shadow-depth-1);
  font-size: 15px;
  font-weight: 600;
  color: var(--color-sea-800);
  text-decoration: none;
  transition: box-shadow 0.2s;
}
.q:hover {
  box-shadow:
    0 0 0 1.5px var(--color-sea-800),
    var(--shadow-depth-2);
}
@media (width < 40rem) {
  ul {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 6px;
    scrollbar-width: none;
  }
  .q {
    white-space: nowrap;
  }
}
</style>
