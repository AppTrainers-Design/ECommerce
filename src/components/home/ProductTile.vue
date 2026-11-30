<script setup lang="ts">
import { computed } from 'vue'
import { Check, Minus, Plus } from 'lucide-vue-next'
import type { Product } from '@/data/products'
import { strataSteps } from '@/data/materials'
import { useLocalized } from '@/composables/useLocalized'
import { useCart } from '@/stores/useCart'
import { useToast } from '@/stores/useToast'
import { detailsOf } from '@/data/details'

interface Props {
  product: Product
}
const props = defineProps<Props>()

const { t, tx, price, pct, locale } = useLocalized()
const { add, canAdd, qtyOf, available } = useCart()
const { show } = useToast()

const link = computed(() => `/${locale.value}/product/${props.product.id}`)
const unique = computed(() => props.product.stock === 1)
const soldToYou = computed(() => !canAdd(props.product.id))
const left = computed(() => available(props.product.id))
const soldOut = computed(() => left.value === 0)
const steps = computed(() => strataSteps(props.product.materials.length))
const materialsText = computed(() =>
  props.product.materials.map((m) => `${t(`materials.${m.key}`)} ${pct(m.pct)}`).join(' · '),
)

function addToCart() {
  const firstVariant = detailsOf(props.product.id)?.variants?.[0]?.key
  if (add(props.product.id, firstVariant)) show(t('featured.added', { name: tx(props.product.name) }))
}
</script>

<template>
  <article class="tile">
    <RouterLink :to="link" class="tile-media" tabindex="-1" aria-hidden="true">
      <img
        :src="product.image"
        :alt="tx(product.name)"
        :style="{ objectPosition: product.imagePosition }"
        loading="lazy"
      />
      <span v-if="soldOut" class="tile-badge is-sold">{{ t('product.soldOut') }}</span>
      <span v-else-if="unique" class="tile-badge">{{ t('featured.unique') }}</span>
      <span v-else-if="left <= 4" class="tile-badge">{{ t('featured.left', { n: left - qtyOf(product.id) }) }}</span>
    </RouterLink>

    <h3 class="tile-name">
      <RouterLink :to="link">{{ tx(product.name) }}</RouterLink>
    </h3>

    <div class="tile-bar" role="img" :aria-label="t('featured.materialsAria', { list: materialsText })">
      <span
        v-for="(m, i) in product.materials"
        :key="m.key"
        :style="{ flexGrow: m.pct, background: steps[i].bg }"
      />
    </div>
    <p class="tile-materials" aria-hidden="true">{{ materialsText }}</p>

    <div class="tile-foot">
      <p class="tile-price">
        {{ price(product.price) }} <small>{{ t('currency') }}</small>
      </p>
      <button
        type="button"
        class="tile-add"
        :disabled="soldToYou"
        :aria-label="soldOut ? t('product.soldOut') : soldToYou ? t('featured.inCart') : t('featured.addAria', { name: tx(product.name) })"
        @click="addToCart"
      >
        <Check v-if="soldToYou && !soldOut" class="size-[18px]" aria-hidden="true" />
        <Minus v-else-if="soldOut" class="size-[18px]" aria-hidden="true" />
        <Plus v-else class="size-5" aria-hidden="true" />
      </button>
    </div>
  </article>
</template>

<style scoped>
.tile {
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.tile-media {
  position: relative;
  display: block;
  aspect-ratio: 4 / 5;
  border-radius: 999px 999px 10px 10px;
  overflow: hidden;
  background: var(--color-sand-100);
}
.tile-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease-pour);
}
.tile:hover .tile-media img {
  transform: scale(1.04);
}
.tile-badge {
  position: absolute;
  bottom: 12px;
  inset-inline-start: 12px;
  padding: 4px 10px;
  border-radius: 4px;
  background: var(--color-paper);
  color: var(--color-sea-800);
  font-size: 12.5px;
  font-weight: 600;
  box-shadow: var(--shadow-depth-1);
}
.tile-badge.is-sold {
  background: var(--color-sea-900);
  color: #fff;
}
.tile-name {
  margin-top: 16px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
  line-height: 1.4;
}
.tile-name a {
  color: var(--color-sea-800);
  text-decoration: none;
}
.tile-name a:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-sand-400);
}
.tile-bar {
  margin-top: 10px;
  display: flex;
  gap: 2px;
  height: 8px;
}
.tile-bar span {
  flex-basis: 0;
  min-width: 6px;
}
.tile-bar span:first-child {
  border-start-start-radius: 4px;
  border-end-start-radius: 4px;
}
.tile-bar span:last-child {
  border-start-end-radius: 4px;
  border-end-end-radius: 4px;
}
.tile-materials {
  margin-top: 6px;
  font-size: 12.5px;
  line-height: 1.6;
  color: rgb(15 76 92 / 0.75);
}
.tile-foot {
  margin-top: auto;
  padding-top: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.tile-price {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
  white-space: nowrap;
}
.tile-price small {
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 13px;
}
.tile-add {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--color-sea-800);
  color: #fff;
  transition:
    background 0.2s,
    transform 0.2s var(--ease-pour);
}
.tile-add:hover:not(:disabled) {
  background: var(--color-lagoon-600);
}
.tile-add:active:not(:disabled) {
  transform: scale(0.94);
}
.tile-add:disabled {
  cursor: default;
  background: var(--color-sand-200);
  color: var(--color-sea-800);
}
</style>
