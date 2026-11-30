<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { useToast } from '@/stores/useToast'

const { message } = useToast()
</script>

<template>
  <div class="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4" role="status" aria-live="polite">
    <Transition name="toast">
      <p
        v-if="message"
        class="flex items-center gap-2.5 rounded-lg bg-sea-900 px-5 py-3 text-[15px] font-medium text-white shadow-depth-3"
      >
        <Check class="size-5 text-sand-400" aria-hidden="true" />
        {{ message }}
      </p>
    </Transition>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.3s var(--ease-pour),
    transform 0.4s var(--ease-pour);
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
