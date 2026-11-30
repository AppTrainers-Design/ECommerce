<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useLocalized } from '@/composables/useLocalized'

const { t, locale } = useLocalized()
const route = useRoute()
</script>

<template>
  <div class="bg-sea-900 text-sand-200">
    <p class="container-page py-1.5 text-center text-[12.5px] leading-snug">
      <strong class="font-semibold text-white">{{ t('ribbon.label') }}</strong>
      <span class="long"><span aria-hidden="true"> · </span>{{ t('ribbon.text') }}</span>
      <template v-if="!route.meta.admin">
        <span aria-hidden="true"> · </span>
        <RouterLink :to="`/${locale}/guide`" class="font-semibold text-white underline decoration-white/40 underline-offset-2 hover:decoration-white">
          {{ t('guidePage.title') }}
        </RouterLink>
        <span aria-hidden="true"> · </span>
        <RouterLink :to="`/${locale}/admin`" class="font-semibold text-white underline decoration-white/40 underline-offset-2 hover:decoration-white">
          {{ t('admin.enter') }}
        </RouterLink>
      </template>
    </p>
  </div>
</template>

<style scoped>
@media (width < 40rem) {
  .long {
    display: none;
  }
}
</style>
