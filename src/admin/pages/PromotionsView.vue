<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import AdminPage from '../AdminPage.vue'
import StatusChip from '../StatusChip.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useAdmin } from '@/stores/useAdmin'
import { FEATURED, usePromotions } from '@/stores/usePromotions'
import { useOrders } from '@/stores/useRequests'
import { productById } from '@/data/products'

/** Promotions, featured collections and discount codes (RFP 3.5.2 l). */
const { t, tx, price } = useLocalized()
const { role, can } = useAdmin()
const { promos, toggle, create } = usePromotions()
const { orders } = useOrders()
const manage = computed(() => can('promotions.manage'))

const used = (code: string) => orders.value.filter((o) => o.promo === code)
const form = reactive({ code: '', pct: 10, ar: '', en: '' })
const err = ref('')
function add() {
  if (!role.value) return
  const code = form.code.trim().toUpperCase()
  err.value = ''
  if (!/^[A-Z0-9]{4,16}$/.test(code)) return (err.value = t('admin.promotions.badCode'))
  if (!form.ar.trim()) return (err.value = t('common.required'))
  const ok = create({ code, pct: Math.min(50, Math.max(1, Math.round(form.pct))), active: true, label: { ar: form.ar.trim(), en: form.en.trim() || form.ar.trim() } }, role.value)
  if (!ok) return (err.value = t('admin.promotions.exists'))
  Object.assign(form, { code: '', pct: 10, ar: '', en: '' })
}
</script>

<template>
  <AdminPage :title="t('admin.nav.promotions')" :lede="t('admin.promotions.lede')">
    <section class="feat">
      <div class="min-w-0">
        <p class="text-[12.5px] font-semibold text-sand-200">{{ t('admin.promotions.featured') }}</p>
        <h2 class="font-display text-[19px] font-extrabold">{{ tx(FEATURED.title) }}</h2>
        <p class="mt-1 text-[14.5px] leading-7 text-sand-100">{{ tx(FEATURED.text) }}</p>
      </div>
      <ul class="thumbs">
        <li v-for="id in FEATURED.products" :key="id"><img :src="productById(id)!.image" :alt="tx(productById(id)!.name)" /></li>
      </ul>
    </section>

    <ul class="codes">
      <li v-for="p in promos" :key="p.code" class="code">
        <span class="c" dir="ltr">{{ p.code }}</span>
        <div class="min-w-0">
          <b>{{ tx(p.label) }}</b>
          <small>{{ p.pct }}% · {{ t('admin.promotions.used', { n: used(p.code).length, total: price(used(p.code).reduce((s, o) => s + (o.discount ?? 0), 0)) }) }}</small>
        </div>
        <StatusChip :tone="p.active ? 'ready' : 'off'" :label="p.active ? t('admin.promotions.active') : t('admin.promotions.inactive')" />
        <button v-if="manage && role" type="button" class="btn-line h-10" :aria-pressed="p.active" @click="toggle(p.code, role)">
          {{ p.active ? t('admin.promotions.stop') : t('admin.promotions.start') }}
        </button>
      </li>
    </ul>

    <form v-if="manage" class="panel f-grid mt-6" novalidate @submit.prevent="add">
      <h2 class="h-sub">{{ t('admin.promotions.newTitle') }}</h2>
      <div class="f-row">
        <div class="f-field">
          <label class="f-label" for="pr-code">{{ t('admin.promotions.code') }}</label>
          <input id="pr-code" v-model="form.code" class="f-input" dir="ltr" placeholder="SUMMER20" />
        </div>
        <div class="f-field">
          <label class="f-label" for="pr-pct">{{ t('admin.promotions.pct') }}</label>
          <input id="pr-pct" v-model.number="form.pct" class="f-input" type="number" min="1" max="50" dir="ltr" />
        </div>
      </div>
      <div class="f-row">
        <div class="f-field">
          <label class="f-label" for="pr-ar">{{ t('admin.promotions.label') }} (العربية)</label>
          <input id="pr-ar" v-model="form.ar" class="f-input" dir="rtl" />
        </div>
        <div class="f-field">
          <label class="f-label" for="pr-en">{{ t('admin.promotions.label') }} (English)</label>
          <input id="pr-en" v-model="form.en" class="f-input" dir="ltr" />
        </div>
      </div>
      <p v-if="err" class="f-err">{{ err }}</p>
      <button type="submit" class="btn-coral justify-self-start h-11 text-[16px]">{{ t('admin.promotions.create') }}</button>
    </form>
  </AdminPage>
</template>

<style scoped>
.feat {
  display: grid;
  gap: 14px 24px;
  align-items: center;
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--color-sea-800);
  color: #fff;
}
@media (width >= 64rem) {
  .feat {
    grid-template-columns: minmax(0, 1fr) auto;
  }
}
.thumbs {
  display: flex;
  gap: 8px;
}
.thumbs img {
  width: 52px;
  height: 64px;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
}
.codes {
  margin-top: 18px;
  display: grid;
  gap: 10px;
}
.code {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 10px 16px;
  padding: 14px 18px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.08);
}
@media (width >= 64rem) {
  .code {
    grid-template-columns: 140px minmax(0, 1fr) auto auto;
  }
}
.c {
  justify-self: start;
  padding: 5px 10px;
  border-radius: 6px;
  background: var(--color-sand-150);
  font-weight: 800;
  letter-spacing: 0.04em;
}
.code b {
  display: block;
}
.code small {
  font-size: 13px;
  color: rgb(15 76 92 / 0.75);
}
</style>
