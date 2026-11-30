<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'

/** A request's stages; done stages are filled, the current one is ringed, later ones wait in outline. */
interface Props {
  steps: { label: string; at?: string }[]
  current: number
}
defineProps<Props>()

const { t, date } = useLocalized()
const two = (n: number) => String(n).padStart(2, '0')
const when = (iso: string) => {
  const d = new Date(iso)
  const day = `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`
  return `${date(day, { day: 'numeric', month: 'short' })} · ${two(d.getHours())}:${two(d.getMinutes())}`
}
</script>

<template>
  <ol class="steps">
    <li
      v-for="(s, i) in steps"
      :key="s.label"
      class="step"
      :class="{ 'is-done': i < current, 'is-now': i === current }"
      :aria-current="i === current ? 'step' : undefined"
    >
      <span class="dot" aria-hidden="true">
        <Check v-if="i < current" class="size-4" />
        <template v-else>{{ i + 1 }}</template>
      </span>
      <span class="label">{{ s.label }}</span>
      <span v-if="i === current" class="now">{{ t('common.now') }}</span>
      <span v-else-if="s.at && i < current" class="at" dir="ltr">{{ when(s.at) }}</span>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: grid;
  gap: 0;
}
@media (width >= 48rem) {
  .steps {
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
  }
}
.step {
  position: relative;
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding-block: 10px;
}
@media (width >= 48rem) {
  .step {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
    gap: 8px;
    padding-block: 0;
  }
  .step:not(:last-child)::after {
    content: '';
    position: absolute;
    top: 16px;
    inset-inline-start: calc(50% + 22px);
    inset-inline-end: calc(-50% + 22px);
    height: 2px;
    background: rgb(15 76 92 / 0.18);
  }
  .step.is-done:not(:last-child)::after {
    background: var(--color-lagoon-600);
  }
}
.dot {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px rgb(15 76 92 / 0.25);
  color: rgb(15 76 92 / 0.7);
  font-size: 14px;
  font-weight: 700;
  background: var(--color-paper);
}
.is-done .dot {
  background: var(--color-lagoon-600);
  box-shadow: none;
  color: #fff;
}
.is-now .dot {
  background: var(--color-sea-800);
  box-shadow: 0 0 0 4px rgb(15 76 92 / 0.15);
  color: #fff;
}
.label {
  font-size: 15px;
  font-weight: 600;
}
.is-now .label {
  font-weight: 800;
}
.step:not(.is-done):not(.is-now) .label {
  color: rgb(15 76 92 / 0.6);
}
.now {
  padding: 2px 8px;
  border-radius: 4px;
  background: var(--color-sea-800);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
}
.at {
  font-size: 12.5px;
  color: rgb(15 76 92 / 0.7);
}
</style>
