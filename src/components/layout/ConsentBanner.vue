<script setup lang="ts">
import { Cookie } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useConsent } from '@/stores/useConsent'

/** Privacy and consent controls for analytics (RFP 3.5.6 h): nothing optional runs until the visitor chooses. */
const { t, locale } = useLocalized()
const { consent, choose } = useConsent()
</script>

<template>
  <Transition name="rise">
    <div v-if="!consent.decided" class="consent" role="region" :aria-label="t('consent.title')">
      <Cookie class="size-6 shrink-0 text-ochre-700" aria-hidden="true" />
      <p class="text">
        {{ t('consent.text') }}
        <RouterLink :to="`/${locale}/privacy`" class="font-semibold text-lagoon-700 underline">{{ t('consent.more') }}</RouterLink>
      </p>
      <div class="acts">
        <button type="button" class="btn-line h-11" @click="choose(false)">{{ t('consent.essential') }}</button>
        <button type="button" class="accept" @click="choose(true)">{{ t('consent.accept') }}</button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.consent {
  position: fixed;
  inset-inline: 16px;
  bottom: 16px;
  z-index: 45;
  margin-inline: auto;
  max-width: 860px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 18px;
  padding: 16px 18px;
  border-radius: 14px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.12),
    var(--shadow-depth-4);
}
.text {
  flex: 1 1 320px;
  font-size: 14.5px;
  line-height: 1.7;
}
.acts {
  display: flex;
  gap: 8px;
}
.accept {
  height: 44px;
  padding-inline: 18px;
  border-radius: 6px;
  background: var(--color-sea-800);
  color: #fff;
  font-weight: 700;
  font-size: 15px;
}
.accept:hover {
  background: var(--color-sea-900);
}
.rise-enter-active,
.rise-leave-active {
  transition:
    opacity 0.3s var(--ease-pour),
    transform 0.4s var(--ease-pour);
}
.rise-enter-from,
.rise-leave-to {
  opacity: 0;
  transform: translateY(16px);
}
</style>
