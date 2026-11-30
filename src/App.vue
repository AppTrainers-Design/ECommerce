<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DemoRibbon from '@/components/layout/DemoRibbon.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import ToastRegion from '@/components/layout/ToastRegion.vue'
import ConsentBanner from '@/components/layout/ConsentBanner.vue'

const route = useRoute()
// the admin panel brings its own layout; the public header and footer stay out of it
const isAdmin = computed(() => !!route.meta.admin)

// Hash routing owns the URL fragment, so the skip link moves focus itself.
function skipToContent() {
  document.getElementById('main')?.focus()
}
</script>

<template>
  <button type="button" class="skip-link" @click="skipToContent">{{ $t('a11y.skip') }}</button>
  <DemoRibbon />
  <RouterView v-if="isAdmin && route.name !== 'admin-login'" />
  <template v-else>
    <SiteHeader v-if="!isAdmin" />
    <main id="main" tabindex="-1" class="outline-none">
      <RouterView />
    </main>
    <SiteFooter v-if="!isAdmin" />
  </template>
  <ConsentBanner v-if="!isAdmin" />
  <ToastRegion />
</template>

<style scoped>
.skip-link {
  position: fixed;
  inset-inline-start: 16px;
  top: -60px;
  z-index: 60;
  padding: 10px 16px;
  border-radius: 6px;
  background: var(--color-sea-900);
  color: #fff;
  font-weight: 600;
  transition: top 0.2s var(--ease-pour);
}
.skip-link:focus-visible {
  top: 12px;
}
</style>
