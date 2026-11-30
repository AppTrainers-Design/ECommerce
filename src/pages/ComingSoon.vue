<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import BrandMark from '@/components/layout/BrandMark.vue'
import { useLocalized } from '@/composables/useLocalized'

const route = useRoute()
const { t, locale } = useLocalized()
const section = computed(() => t(`nav.${String(route.params.section)}`))
</script>

<template>
  <section class="container-page grid min-h-[62vh] place-items-center py-24 text-center">
    <div class="max-w-[560px]">
      <BrandMark class="mx-auto h-[76px] w-[58px]" />
      <h1 class="mt-8 font-display text-[clamp(1.8rem,1.4rem+1.5vw,2.5rem)] font-extrabold leading-snug">
        {{ t('soon.title', { section }) }}
      </h1>
      <p class="mt-4 text-[17px] leading-8 text-sea-800/80">{{ t('soon.body') }}</p>
      <RouterLink
        :to="`/${locale}`"
        class="mt-8 inline-flex items-center gap-2 rounded-md px-6 py-3 font-semibold text-sea-800 shadow-[inset_0_0_0_1.5px_var(--color-sea-800)] hover:bg-sand-100"
      >
        {{ t('soon.home') }}
        <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
      </RouterLink>
    </div>
  </section>
</template>
