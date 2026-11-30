<script setup lang="ts">
import { computed } from 'vue'
import AdminPage from '../AdminPage.vue'
import StatusChip from '../StatusChip.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useAdmin, useVendors } from '@/stores/useAdmin'

const { t, tx, date, num } = useLocalized()
const { role, can } = useAdmin()
const { statusOf, decide, allApps } = useVendors()
const manage = computed(() => can('vendors.manage'))
const tone = (s: string) => (s === 'approved' ? 'ready' : s === 'declined' ? 'off' : 'new')
</script>

<template>
  <AdminPage :title="t('admin.nav.vendors')" :lede="t('admin.vendors.lede')">
    <ul class="list">
      <li v-for="v in allApps" :key="v.key" class="vendor">
        <div class="min-w-0">
          <h2 class="v-name">{{ tx(v.name) }}</h2>
          <p v-if="v.founder" class="v-meta">{{ v.founder }} · <span dir="ltr">{{ v.phone }}</span> · <span dir="ltr">{{ v.key }}</span></p>
          <p v-if="v.about" class="v-meta">{{ v.about }}</p>
          <p class="v-meta">
            {{ t('admin.vendors.craft') }}: {{ tx(v.craft) }} · {{ t('admin.vendors.products') }}: {{ num(v.products) }} ·
            {{ t('admin.vendors.applied') }}: {{ date(v.applied, { day: 'numeric', month: 'short', year: 'numeric' }) }}
          </p>
        </div>
        <StatusChip :tone="tone(statusOf(v.key))" :label="t(`admin.vendors.${statusOf(v.key)}`)" />
        <div v-if="manage && role && statusOf(v.key) === 'pending'" class="acts">
          <button type="button" class="btn-line h-10" @click="decide(v.key, 'approved', role)">{{ t('admin.vendors.approve') }}</button>
          <button type="button" class="decline" @click="decide(v.key, 'declined', role)">{{ t('admin.vendors.decline') }}</button>
        </div>
      </li>
    </ul>
  </AdminPage>
</template>

<style scoped>
.list {
  display: grid;
  gap: 12px;
}
.vendor {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px 20px;
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-1);
}
@media (width >= 64rem) {
  .vendor {
    grid-template-columns: minmax(0, 1fr) auto auto;
  }
}
.v-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17px;
}
.v-meta {
  margin-top: 4px;
  font-size: 14px;
  color: rgb(15 76 92 / 0.78);
}
.acts {
  display: flex;
  align-items: center;
  gap: 12px;
}
.decline {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-coral-600);
}
.decline:hover {
  text-decoration: underline;
}
</style>
