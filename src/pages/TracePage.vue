<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ShieldCheck } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import TraceTimeline from '@/components/ui/TraceTimeline.vue'
import { useLocalized } from '@/composables/useLocalized'
import { productById } from '@/data/products'
import { detailsOf, productIdByCode } from '@/data/details'
import { workshopByKey } from '@/data/workshops'
import { useCart } from '@/stores/useCart'

/** What the QR on a piece's tag opens: a phone-first record of where it came from. */
const { t, tx, num, price, locale } = useLocalized()
const route = useRoute()
const { available } = useCart()

const code = computed(() => String(route.params.code))
const product = computed(() => {
  const id = productIdByCode(code.value)
  return id ? productById(id) : undefined
})
const details = computed(() => (product.value ? detailsOf(product.value.id) : undefined))
</script>

<template>
  <div v-if="!product || !details" class="container-page py-24 text-center">
    <p class="h-sub">{{ t('trace.notFound') }}</p>
    <RouterLink :to="`/${locale}/market`" class="btn-line mt-6">{{ t('cart.browse') }}</RouterLink>
  </div>

  <template v-else>
    <section class="container-page head" aria-labelledby="trace-title">
      <img :src="product.image" alt="" class="head-img" :style="{ objectPosition: product.imagePosition }" />
      <div class="min-w-0">
        <p class="seal">
          <ShieldCheck class="size-[18px]" aria-hidden="true" />
          {{ t('trace.title') }}
        </p>
        <h1 id="trace-title" class="head-name">{{ tx(product.name) }}</h1>
        <p class="head-meta">{{ tx(workshopByKey(product.workshop).name) }}</p>
        <p class="head-code"><span>{{ t('trace.code') }}</span> <b dir="ltr">{{ details.trace.code }}</b></p>
        <span class="tag-sample mt-3">{{ t('trace.record') }}</span>
      </div>
    </section>

    <section class="band bg-sand-100">
      <WaveEdge :variant="1" class="band-edge text-sand-100" />
      <div class="container-page body pt-14 pb-24 lg:pb-28">
        <div class="impact">
          <p><strong>{{ num(product.kgSaved, 1) }}</strong> {{ t('product.saved') }}</p>
          <p><strong>{{ num(details.co2Kg, 1) }}</strong> {{ t('product.co2') }}</p>
          <p class="verified">{{ t('product.verified') }}</p>
        </div>

        <TraceTimeline :product="product" :trace="details.trace" class="mt-10" />

        <div class="actions">
          <RouterLink v-if="available(product.id) > 0" :to="`/${locale}/product/${product.id}`" class="btn-coral">
            {{ t('trace.buy') }} · {{ price(product.price) }} {{ t('currency') }}
          </RouterLink>
          <RouterLink v-else :to="`/${locale}/product/${product.id}`" class="btn-line">{{ t('trace.view') }}</RouterLink>
        </div>
      </div>
    </section>
  </template>
</template>

<style scoped>
.head {
  max-width: 760px;
  display: grid;
  grid-template-columns: 110px minmax(0, 1fr);
  gap: 22px;
  align-items: center;
  padding-block: 30px 56px;
}
@media (width >= 48rem) {
  .head {
    grid-template-columns: 160px minmax(0, 1fr);
    gap: 32px;
  }
}
@media (width >= 80rem) {
  .head {
    padding-inline: 0;
  }
}
.head-img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 999px 999px 12px 12px;
  box-shadow: var(--shadow-depth-2);
}
.seal {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.head-name {
  margin-top: 6px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.5rem, 1.2rem + 1.4vw, 2.3rem);
  line-height: 1.3;
}
.head-meta {
  margin-top: 4px;
  font-size: 15px;
  color: rgb(15 76 92 / 0.8);
}
.head-code {
  margin-top: 10px;
  font-size: 14px;
}
.head-code span {
  color: rgb(15 76 92 / 0.72);
}
.body {
  max-width: 760px;
}
@media (width >= 80rem) {
  .body {
    padding-inline: 0;
  }
}
.impact {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 28px;
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.08);
  font-size: 14.5px;
}
.impact strong {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 26px;
}
.verified {
  flex-basis: 100%;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.actions {
  margin-top: 12px;
}
</style>
