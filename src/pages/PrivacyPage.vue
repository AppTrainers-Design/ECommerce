<script setup lang="ts">
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useConsent } from '@/stores/useConsent'

const { t } = useLocalized()
const { consent, reopen } = useConsent()
const SECTIONS = [1, 2, 3, 4, 5, 6]
</script>

<template>
  <PageHero :title="t('nav.privacy')" :lede="t('privacyPage.lede')" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page body pt-14 pb-24 lg:pb-28">
      <div v-for="n in SECTIONS" :key="n" class="sec">
        <h2 class="h-sub">{{ t(`privacyPage.h${n}`) }}</h2>
        <p>{{ t(`privacyPage.p${n}`) }}</p>
      </div>
      <div class="panel mt-10">
        <h2 class="h-sub">{{ t('privacyPage.settingsTitle') }}</h2>
        <p class="mt-2 text-[15px]">
          {{ consent.decided ? (consent.analytics ? t('privacyPage.stateAll') : t('privacyPage.stateEssential')) : t('privacyPage.stateNone') }}
        </p>
        <button type="button" class="btn-line mt-4" @click="reopen">{{ t('privacyPage.change') }}</button>
      </div>
      <p class="mt-6 text-[13px] text-sea-800/70">{{ t('privacyPage.demo') }}</p>
    </div>
  </section>
</template>

<style scoped>
.body {
  max-width: 860px;
}
@media (width >= 80rem) {
  .body {
    padding-inline: 0;
  }
}
.sec + .sec {
  margin-top: 28px;
}
.sec p {
  margin-top: 8px;
  max-width: 68ch;
  font-size: 16px;
  line-height: 1.9;
  color: rgb(15 76 92 / 0.88);
}
</style>
