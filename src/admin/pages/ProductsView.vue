<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import AdminPage from '../AdminPage.vue'
import DataTable from '../DataTable.vue'
import SideDrawer from '../SideDrawer.vue'
import StatusChip from '../StatusChip.vue'
import type { Column } from '../types'
import { useLocalized } from '@/composables/useLocalized'
import { ROLES, useAdmin, VENDOR_PRODUCTS } from '@/stores/useAdmin'
import { useCatalog } from '@/stores/useCatalog'
import { useCart } from '@/stores/useCart'
import { useToast } from '@/stores/useToast'
import { PRODUCTS, productById, type Product } from '@/data/products'
import { CATEGORIES } from '@/data/categories'
import { detailsOf } from '@/data/details'

const { t, tx, price, num } = useLocalized()
const { role, can, owns } = useAdmin()
const { save } = useCatalog()
const { available, soldOf } = useCart()
const { show } = useToast()

const manage = computed(() => can('products.manage'))
// the catalogue objects are plain data; bump this after a save so the table re-reads them
const version = ref(0)
const rows = computed(() => {
  void version.value
  return PRODUCTS.filter((p) => owns(p.id)).map((p) => ({ ...p }))
})
const vendorName = (id: string) => (VENDOR_PRODUCTS.includes(id) ? tx(ROLES.vendor.account) : t('admin.products.centre'))
const state = (p: Product) => {
  const n = available(p.id)
  if (n === 0) return { tone: 'warn' as const, label: t('admin.products.out') }
  if (p.stock > 1 && n <= 2) return { tone: 'warn' as const, label: t('admin.products.low') }
  return { tone: 'done' as const, label: t('admin.products.ok') }
}
const columns = computed<Column<Product>[]>(() => [
  { key: 'name', label: t('admin.products.product'), sort: (p) => tx(p.name) },
  { key: 'category', label: t('product.workshop'), wide: true },
  { key: 'vendor', label: t('admin.products.vendor'), wide: true },
  { key: 'price', label: t('admin.products.price'), sort: (p) => p.price, align: 'end' },
  { key: 'stock', label: t('admin.products.stock'), sort: (p) => available(p.id), align: 'end' },
  { key: 'status', label: t('admin.products.status') },
  { key: 'code', label: t('admin.products.trace'), wide: true },
])

const editing = ref<string | null>(null)
const current = computed(() => (editing.value ? productById(editing.value) : undefined))
const tab = ref<'ar' | 'en'>('ar')
const form = reactive({ ar: '', en: '', price: 0, stock: 0 })

function open(p: Product) {
  editing.value = p.id
  tab.value = 'ar'
  form.ar = p.name.ar
  form.en = p.name.en
  form.price = p.price
  form.stock = available(p.id)
}
function commit() {
  const p = current.value
  if (!p || !role.value) return
  save(
    p.id,
    { name: { ar: form.ar.trim() || p.name.ar, en: form.en.trim() || p.name.en }, price: Math.max(0, Number(form.price) || 0), stock: Math.max(0, Math.round(Number(form.stock) || 0)) + soldOf(p.id) },
    role.value,
  )
  version.value++
  editing.value = null
  show(t('admin.products.saved'))
}
</script>

<template>
  <AdminPage :title="t('admin.nav.products')" :lede="t('admin.products.lede')">
    <DataTable
      :columns="columns"
      :rows="rows"
      :row-key="(p) => p.id"
      :text="(p) => `${p.name.ar} ${p.name.en} ${detailsOf(p.id)?.trace.code ?? ''}`"
      clickable
      @open="open"
    >
      <template #cell-name="{ row }">
        <span class="name-cell">
          <img :src="row.image" alt="" />
          <b>{{ tx(row.name) }}</b>
        </span>
      </template>
      <template #cell-category="{ row }">{{ tx(CATEGORIES.find((c) => c.key === row.category)!.name) }}</template>
      <template #cell-vendor="{ row }">{{ vendorName(row.id) }}</template>
      <template #cell-price="{ row }">{{ price(row.price) }}</template>
      <template #cell-stock="{ row }">{{ num(available(row.id)) }}</template>
      <template #cell-status="{ row }"><StatusChip :tone="state(row).tone" :label="state(row).label" /></template>
      <template #cell-code="{ row }"><span dir="ltr">{{ detailsOf(row.id)?.trace.code }}</span></template>
    </DataTable>

    <SideDrawer :open="!!current" :title="current ? tx(current.name) : ''" @close="editing = null">
      <form v-if="current" id="product-form" class="f-grid" @submit.prevent="commit">
        <div class="tabs" role="tablist" :aria-label="t('admin.products.name')">
          <button type="button" role="tab" :aria-selected="tab === 'ar'" :class="{ 'is-on': tab === 'ar' }" @click="tab = 'ar'">العربية</button>
          <button type="button" role="tab" :aria-selected="tab === 'en'" :class="{ 'is-on': tab === 'en' }" @click="tab = 'en'">English</button>
        </div>
        <div v-show="tab === 'ar'" class="f-field" role="tabpanel">
          <label class="f-label" for="p-ar">{{ t('admin.products.name') }} (العربية)</label>
          <input id="p-ar" v-model="form.ar" class="f-input" dir="rtl" lang="ar" :disabled="!manage" />
        </div>
        <div v-show="tab === 'en'" class="f-field" role="tabpanel">
          <label class="f-label" for="p-en">{{ t('admin.products.name') }} (English)</label>
          <input id="p-en" v-model="form.en" class="f-input" dir="ltr" lang="en" :disabled="!manage" />
        </div>
        <div class="f-row">
          <div class="f-field">
            <label class="f-label" for="p-price">{{ t('admin.products.priceLabel') }}</label>
            <input id="p-price" v-model.number="form.price" class="f-input" type="number" min="0" step="0.5" dir="ltr" :disabled="!manage" />
          </div>
          <div class="f-field">
            <label class="f-label" for="p-stock">{{ t('admin.products.stockLabel') }}</label>
            <input id="p-stock" v-model.number="form.stock" class="f-input" type="number" min="0" step="1" dir="ltr" :disabled="!manage" />
          </div>
        </div>
        <p class="f-hint">
          {{ t('admin.products.trace') }}: <span dir="ltr">{{ detailsOf(current.id)?.trace.code }}</span> ·
          {{ t('admin.products.sold', { n: soldOf(current.id) }) }}
        </p>
      </form>
      <template #footer>
        <template v-if="manage">
          <button type="submit" form="product-form" class="btn-coral">{{ t('admin.products.save') }}</button>
          <button type="button" class="btn-line" @click="editing = null">{{ t('admin.products.cancel') }}</button>
        </template>
        <span v-else class="text-[14px] text-sea-800/75">{{ t('admin.orders.readOnly') }}</span>
      </template>
    </SideDrawer>
  </AdminPage>
</template>

<style scoped>
.name-cell {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.name-cell img {
  width: 36px;
  height: 44px;
  object-fit: cover;
  border-radius: 999px 999px 5px 5px;
}
.tabs {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 8px;
  background: var(--color-sand-100);
  justify-self: start;
}
.tabs button {
  padding: 7px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
}
.tabs button.is-on {
  background: var(--color-paper);
  box-shadow: var(--shadow-depth-1);
}
.f-input:disabled {
  opacity: 0.7;
  background: var(--color-sand-50);
}
</style>
