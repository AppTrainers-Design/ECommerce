<script setup lang="ts">
import { useLocalized } from '@/composables/useLocalized'

const { t } = useLocalized()
</script>

<template>
  <div class="compare">
    <div class="cmp">
      <h3>{{ t('circular.linearTitle') }}</h3>
      <svg viewBox="0 0 240 14" class="cmp-line is-linear rtl:-scale-x-100" aria-hidden="true">
        <path d="M2 7 H220" stroke-dasharray="6 6" />
        <path d="M230 1 V13" stroke-width="3" />
      </svg>
      <p>{{ t('circular.linear') }}</p>
    </div>
    <div class="cmp">
      <h3>{{ t('circular.circularTitle') }}</h3>
      <svg viewBox="0 0 240 14" class="cmp-line is-circular" aria-hidden="true">
        <path d="M2 7 C22 1 42 13 62 7 S102 1 122 7 S162 13 182 7 S222 1 238 7" />
      </svg>
      <p>{{ t('circular.circularText') }}</p>
    </div>
  </div>
</template>

<style scoped>
.compare {
  display: grid;
  gap: 30px;
}
@media (width >= 48rem) {
  .compare {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 56px;
  }
}
.cmp {
  padding: 22px 24px 24px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.1);
}
.cmp h3 {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
}
.cmp p {
  margin-top: 10px;
  font-size: 16px;
  line-height: 1.85;
  color: rgb(15 76 92 / 0.86);
}
.cmp-line {
  display: block;
  margin-top: 12px;
  width: 100%;
  max-width: 240px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
}
.cmp-line.is-linear {
  color: rgb(15 76 92 / 0.4);
}
.cmp-line.is-circular {
  color: var(--color-lagoon-600);
}
</style>
