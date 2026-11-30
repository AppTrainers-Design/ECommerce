<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { R_GROUPS, type RStrategy } from '@/data/rs'
import { productById } from '@/data/products'

interface Props {
  r: RStrategy
}
const props = defineProps<Props>()

const { t, tx, price, locale, isAr } = useLocalized()
const group = computed(() => R_GROUPS.find((g) => g.key === props.r.group)!)
const example = computed(() => (props.r.example ? productById(props.r.example) : undefined))
</script>

<template>
  <div class="rd">
    <p class="rd-top">
      <span class="rd-code" lang="en">{{ r.code }}</span>
      <span>{{ tx(group.name) }}</span>
    </p>
    <h4 class="rd-name">
      {{ tx(r.name) }}
      <span v-if="isAr" class="rd-latin" lang="en">{{ r.latin }}</span>
    </h4>
    <p class="rd-desc">{{ tx(r.desc) }}</p>
    <p class="rd-label">{{ t('circular.atCentre') }}</p>
    <p class="rd-at">{{ tx(r.atCentre) }}</p>
    <RouterLink v-if="example" :to="`/${locale}/product/${example.id}`" class="rd-example">
      <img :src="example.image" alt="" :style="{ objectPosition: example.imagePosition }" loading="lazy" />
      <span class="flex min-w-0 flex-col gap-1">
        <span class="text-[13px] text-sand-200">{{ t('circular.example') }}</span>
        <strong class="font-display text-[17px] font-extrabold">{{ tx(example.name) }}</strong>
        <span class="text-[14px] font-semibold text-sand-100">{{ price(example.price) }} {{ t('currency') }}</span>
      </span>
      <ArrowRight class="ms-auto size-5 shrink-0 rtl:-scale-x-100" aria-hidden="true" />
    </RouterLink>
  </div>
</template>

<style scoped>
.rd-top {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13.5px;
  color: var(--color-sand-200);
}
.rd-code {
  padding: 3px 9px;
  border-radius: 4px;
  background: var(--color-lagoon-200);
  color: var(--color-sea-900);
  font-weight: 700;
}
.rd-name {
  margin-top: 12px;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 12px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.6rem, 1.3rem + 1vw, 2.25rem);
  line-height: 1.3;
  color: #fff;
}
.rd-latin {
  font-family: var(--font-sans);
  font-size: 15px;
  font-weight: 500;
  color: var(--color-sand-200);
}
.rd-desc {
  margin-top: 12px;
  max-width: 56ch;
  font-size: 17px;
  line-height: 1.85;
  color: var(--color-sand-100);
}
.rd-label {
  margin-top: 22px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-200);
}
.rd-at {
  margin-top: 4px;
  max-width: 56ch;
  font-size: 15.5px;
  line-height: 1.8;
  color: var(--color-sand-100);
}
.rd-example {
  margin-top: 22px;
  max-width: 420px;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  border-radius: 10px;
  background: var(--color-sea-800);
  color: #fff;
  text-decoration: none;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.08);
  transition: box-shadow 0.25s;
}
.rd-example:hover {
  box-shadow: inset 0 0 0 1.5px var(--color-lagoon-200);
}
.rd-example img {
  width: 64px;
  height: 78px;
  flex-shrink: 0;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
}
</style>
