<script setup lang="ts">
import { Check, Minus, ShieldCheck } from 'lucide-vue-next'
import AdminPage from '../AdminPage.vue'
import StatusChip from '../StatusChip.vue'
import { useLocalized } from '@/composables/useLocalized'
import { ALL_PERMS, ROLES, type Role } from '@/stores/useAdmin'

const { t, tx } = useLocalized()
const ROLE_ORDER: Role[] = ['super', 'operator', 'staff', 'vendor']

/** Demo accounts; the live platform keeps one personal account per person. */
const ACCOUNTS: { name: { ar: string; en: string }; role: Role; last: string }[] = [
  { name: { ar: 'حساب الإشراف · سلطة العقبة', en: 'Oversight account · ASEZA' }, role: 'super', last: '30/11 · 08:02' },
  { name: { ar: 'مدير تشغيل المركز', en: 'Centre operations manager' }, role: 'operator', last: '30/11 · 09:15' },
  { name: { ar: 'موظّف خدمة العملاء', en: 'Customer service officer' }, role: 'staff', last: '29/11 · 16:40' },
  { name: { ar: 'استوديو مرسى للخياطة', en: 'Marsa Sewing Studio' }, role: 'vendor', last: '28/11 · 12:05' },
]
</script>

<template>
  <AdminPage :title="t('admin.nav.users')" :lede="t('admin.users.lede')">
    <section class="box" aria-labelledby="matrix-title">
      <h2 id="matrix-title" class="box-title">{{ t('admin.users.matrix') }}</h2>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">{{ t('admin.users.perm') }}</th>
              <th v-for="r in ROLE_ORDER" :key="r" scope="col" class="c">{{ t(`admin.roles.${r}`) }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in ALL_PERMS" :key="p">
              <th scope="row">{{ t(`admin.users.p.${p.replace('.', '_')}`) }}</th>
              <td v-for="r in ROLE_ORDER" :key="r" class="c">
                <Check v-if="ROLES[r].perms.includes(p)" class="mx-auto size-5 text-lagoon-700" :aria-label="t('admin.users.yes')" />
                <Minus v-else class="mx-auto size-5 text-sea-800/30" :aria-label="t('admin.users.no')" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="box mt-5" aria-labelledby="acc-title">
      <h2 id="acc-title" class="box-title">{{ t('admin.users.accounts') }}</h2>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">{{ t('admin.users.user') }}</th>
              <th scope="col">{{ t('admin.users.role') }}</th>
              <th scope="col">{{ t('admin.users.mfa') }}</th>
              <th scope="col">{{ t('admin.users.lastLogin') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="a in ACCOUNTS" :key="a.name.en">
              <th scope="row">{{ tx(a.name) }}</th>
              <td><StatusChip :tone="a.role === 'vendor' ? 'done' : 'progress'" :label="t(`admin.roles.${a.role}`)" /></td>
              <td>
                <span v-if="ROLES[a.role].mfa" class="inline-flex items-center gap-1 font-semibold text-lagoon-700">
                  <ShieldCheck class="size-4" aria-hidden="true" /> {{ t('admin.users.on') }}
                </span>
                <span v-else class="text-sea-800/70">{{ t('admin.users.off') }}</span>
              </td>
              <td dir="ltr" class="tabular-nums">{{ a.last }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </AdminPage>
</template>

<style scoped>
.box {
  padding: 18px 20px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-1);
}
.box-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16.5px;
}
.scroll {
  margin-top: 12px;
  overflow-x: auto;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
}
th,
td {
  padding: 10px 12px;
  text-align: start;
  border-bottom: 1px solid rgb(15 76 92 / 0.08);
  white-space: nowrap;
}
thead th {
  font-size: 12.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.72);
  background: var(--color-sand-50);
}
tbody th {
  font-weight: 500;
}
.c {
  text-align: center;
}
</style>
