<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, Trash2 } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import QtyStepper from '@/components/ui/QtyStepper.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCart } from '@/stores/useCart'
import { productById } from '@/data/products'
import { detailsOf } from '@/data/details'

const { t, tx, price, num, locale } = useLocalized()
const { lines, setQty, remove, subtotal, kgSaved, available, qtyOf, lineKey } = useCart()

const rows = computed(() =>
  lines.value
    .map((line) => {
      const p = productById(line.id)
      if (!p) return null
      const variant = detailsOf(p.id)?.variants?.find((v) => v.key === line.variant)
      // the most this line can hold: what is left after the other lines of the same piece
      const max = Math.max(1, available(p.id) - (qtyOf(p.id) - line.qty))
      return { key: lineKey(line), line, p, variant, max }
    })
    .filter((r): r is NonNullable<typeof r> => r !== null),
)
</script>

<template>
  <PageHero :title="t('cart.title')" :lede="t('cart.lede')" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page pt-14 pb-24 lg:pt-16 lg:pb-28">
      <div v-if="!rows.length" class="empty panel">
        <p class="h-sub">{{ t('cart.empty') }}</p>
        <p class="mt-2 text-sea-800/80">{{ t('cart.emptyText') }}</p>
        <RouterLink :to="`/${locale}/market`" class="btn-coral mt-6">
          {{ t('cart.browse') }}
          <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>

      <div v-else class="layout">
        <ul class="lines">
          <li v-for="r in rows" :key="r.key" class="line">
            <RouterLink :to="`/${locale}/product/${r.p.id}`" class="line-img" tabindex="-1" aria-hidden="true">
              <img :src="r.p.image" alt="" :style="{ objectPosition: r.p.imagePosition }" />
            </RouterLink>
            <div class="min-w-0">
              <h2 class="line-name">
                <RouterLink :to="`/${locale}/product/${r.p.id}`">{{ tx(r.p.name) }}</RouterLink>
              </h2>
              <p class="line-meta">
                <span v-if="r.variant">{{ tx(r.variant.label) }} · </span>
                {{ t('cart.each', { price: `${price(r.p.price)} ${t('currency')}` }) }}
              </p>
              <div class="line-controls">
                <QtyStepper
                  v-if="r.p.stock > 1"
                  :model-value="r.line.qty"
                  :max="r.max"
                  @update:model-value="(v: number) => setQty(r.key, v)"
                />
                <span v-else class="unique">{{ t('featured.unique') }}</span>
                <button type="button" class="rm" @click="remove(r.key)">
                  <Trash2 class="size-[18px]" aria-hidden="true" />
                  {{ t('common.remove') }}
                </button>
              </div>
            </div>
            <p class="line-total">{{ price(r.p.price * r.line.qty) }} <small>{{ t('currency') }}</small></p>
          </li>
        </ul>

        <aside class="panel summary">
          <dl>
            <div>
              <dt>{{ t('common.subtotal') }}</dt>
              <dd>{{ price(subtotal) }} {{ t('currency') }}</dd>
            </div>
            <div>
              <dt>{{ t('common.delivery') }}</dt>
              <dd class="muted">{{ t('cart.deliveryNext') }}</dd>
            </div>
          </dl>
          <p class="saved">{{ t('cart.savedTotal', { kg: num(kgSaved, 1) }) }}</p>
          <RouterLink :to="`/${locale}/checkout`" class="btn-coral w-full">
            {{ t('cart.checkout') }}
            <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
          <RouterLink :to="`/${locale}/market`" class="link-more mt-3">{{ t('order.continue') }}</RouterLink>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
.empty {
  max-width: 560px;
  text-align: center;
  margin-inline: auto;
}
.layout {
  display: grid;
  gap: 32px;
}
@media (width >= 64rem) {
  .layout {
    grid-template-columns: minmax(0, 1fr) 360px;
    gap: 56px;
    align-items: start;
  }
  .summary {
    position: sticky;
    top: 100px;
  }
}
.lines {
  border-top: 2px solid var(--color-sea-800);
}
.line {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 18px;
  padding-block: 20px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
}
@media (width >= 40rem) {
  .line {
    grid-template-columns: 104px minmax(0, 1fr) auto;
  }
}
.line-img img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 999px 999px 8px 8px;
}
.line-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
  line-height: 1.4;
}
.line-name a {
  color: var(--color-sea-800);
  text-decoration: none;
}
.line-meta {
  margin-top: 4px;
  font-size: 14px;
  color: rgb(15 76 92 / 0.78);
}
.line-controls {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
}
.unique {
  padding: 4px 10px;
  border-radius: 4px;
  background: var(--color-sand-200);
  font-size: 13px;
  font-weight: 600;
}
.rm {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-coral-600);
}
.rm:hover {
  text-decoration: underline;
}
.line-total {
  grid-column: 2;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
  white-space: nowrap;
}
@media (width >= 40rem) {
  .line-total {
    grid-column: auto;
  }
}
.line-total small {
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 500;
}
.summary dl > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-block: 10px;
  border-bottom: 1px solid rgb(15 76 92 / 0.12);
  font-size: 15.5px;
}
.summary dd {
  font-weight: 700;
}
.summary .muted {
  font-weight: 500;
  color: rgb(15 76 92 / 0.7);
}
.saved {
  margin-block: 16px 18px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
</style>
