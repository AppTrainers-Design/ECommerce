<script setup lang="ts">
import { Minus, Plus } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'

interface Props {
  min?: number
  max: number
}
const props = withDefaults(defineProps<Props>(), { min: 1 })
const model = defineModel<number>({ required: true })
const { t } = useLocalized()

const step = (d: number) => (model.value = Math.max(props.min, Math.min(props.max, model.value + d)))
</script>

<template>
  <div class="qty" role="group" :aria-label="t('common.qty')">
    <button type="button" :aria-label="t('common.decrease')" :disabled="model <= min" @click="step(-1)">
      <Minus class="size-4" aria-hidden="true" />
    </button>
    <output aria-live="polite">{{ model }}</output>
    <button type="button" :aria-label="t('common.increase')" :disabled="model >= max" @click="step(1)">
      <Plus class="size-4" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.qty {
  display: inline-flex;
  align-items: center;
  height: 48px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.22);
  background: #fff;
}
.qty button {
  display: grid;
  place-items: center;
  width: 44px;
  height: 100%;
  color: var(--color-sea-800);
  border-radius: 6px;
}
.qty button:hover:not(:disabled) {
  background: var(--color-sand-100);
}
.qty button:disabled {
  opacity: 0.35;
  cursor: default;
}
output {
  min-width: 32px;
  text-align: center;
  font-weight: 700;
  font-size: 16px;
}
</style>
