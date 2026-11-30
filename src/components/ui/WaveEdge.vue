<script setup lang="ts">
/**
 * The poured edge of a stratum. Fills with currentColor; the parent places and
 * sizes it (just above the band it belongs to). No scoped sizing here on purpose:
 * width/height are presentation attributes, so any parent class overrides them.
 */
interface Props {
  variant?: number
}
const props = withDefaults(defineProps<Props>(), { variant: 0 })

const PATHS = [
  'M0 12 C240 0 480 22 720 11 S1200 0 1440 13 V24 H0Z',
  'M0 10 C300 22 560 2 840 12 S1260 20 1440 8 V24 H0Z',
  'M0 14 C200 4 520 20 760 9 S1180 2 1440 15 V24 H0Z',
  'M0 8 C320 18 620 0 900 12 S1300 18 1440 10 V24 H0Z',
  'M0 13 C180 3 420 19 700 10 S1160 4 1440 12 V24 H0Z',
]
</script>

<template>
  <svg
    viewBox="0 0 1440 24"
    preserveAspectRatio="none"
    width="100%"
    height="100%"
    aria-hidden="true"
    focusable="false"
    style="display: block; pointer-events: none"
  >
    <path :d="PATHS[props.variant % PATHS.length]" fill="currentColor" />
  </svg>
</template>
