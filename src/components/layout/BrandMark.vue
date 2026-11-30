<script setup lang="ts">
/** Provisional CCEC mark: an arch-topped vessel holding three poured strata. */
interface Props {
  inverse?: boolean
}
withDefaults(defineProps<Props>(), { inverse: false })
</script>

<template>
  <svg viewBox="0 0 38 50" aria-hidden="true" focusable="false">
    <path
      d="M3 18a16 16 0 0 1 32 0v27a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z"
      fill="none"
      :stroke="inverse ? '#F3EADB' : '#0F4C5C'"
      stroke-width="2.2"
    />
    <path d="M4.2 28c7-2 12 2 17 0s9-1 12.6 0v5c-5-1-8 2-13 1s-11-1-16.6 1Z" fill="#D4BC94" />
    <path d="M4.2 34c6-3 11 2 17-1s8-1 12.6-.5V45a2 2 0 0 1-2 2H6.2a2 2 0 0 1-2-2Z" fill="#1E8A8A" />
    <path
      d="M4.2 41c7-2 12 1.5 18-.5s8-.5 11.6 0V45a2 2 0 0 1-2 2H6.2a2 2 0 0 1-2-2Z"
      :fill="inverse ? '#F3EADB' : '#0F4C5C'"
    />
  </svg>
</template>
