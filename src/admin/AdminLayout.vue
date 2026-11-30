<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  BadgeCheck,
  CalendarCheck,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PlugZap,
  ScrollText,
  ShoppingBag,
  Truck,
  Users,
  X,
  FileText,
  BadgePercent,
  ChartColumn,
} from 'lucide-vue-next'
import BrandMark from '@/components/layout/BrandMark.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { ROLES, seedAdminDemo, useAdmin, type Perm } from '@/stores/useAdmin'

const { t, tx, locale } = useLocalized()
const route = useRoute()
const router = useRouter()
const { role, can, signOut } = useAdmin()

seedAdminDemo()

const ITEMS: { key: string; perm: Perm; icon: unknown }[] = [
  { key: 'dashboard', perm: 'dashboard', icon: LayoutDashboard },
  { key: 'orders', perm: 'orders', icon: ShoppingBag },
  { key: 'collections', perm: 'collections', icon: Truck },
  { key: 'products', perm: 'products', icon: Package },
  { key: 'bookings', perm: 'bookings', icon: CalendarCheck },
  { key: 'vendors', perm: 'vendors', icon: BadgeCheck },
  { key: 'content', perm: 'content', icon: FileText },
  { key: 'promotions', perm: 'promotions', icon: BadgePercent },
  { key: 'reports', perm: 'reports', icon: ChartColumn },
  { key: 'integrations', perm: 'integrations', icon: PlugZap },
  { key: 'users', perm: 'users', icon: Users },
  { key: 'audit', perm: 'audit', icon: ScrollText },
]
const items = computed(() => ITEMS.filter((i) => can(i.perm)))

const open = ref(false)
watch(
  () => route.fullPath,
  () => (open.value = false),
)

const otherLocale = computed(() => (locale.value === 'ar' ? 'en' : 'ar'))
const switchTarget = computed(() => route.path.replace(/^\/(ar|en)/, `/${otherLocale.value}`))

function leave() {
  signOut()
  router.push(`/${locale.value}/admin/login`)
}
</script>

<template>
  <div class="admin">
    <aside class="side" :class="{ 'is-open': open }">
      <div class="side-head">
        <RouterLink :to="`/${locale}/admin/dashboard`" class="brand">
          <BrandMark inverse class="h-[40px] w-[30px] shrink-0" />
          <span class="flex flex-col leading-tight">
            <strong class="font-display text-[16px] font-extrabold text-white">{{ t('admin.title') }}</strong>
            <span class="text-[12px] text-sand-200">{{ t('brand.short') }} · {{ t('brand.place') }}</span>
          </span>
        </RouterLink>
        <button type="button" class="menu-btn" :aria-expanded="open" aria-controls="admin-nav" :aria-label="t('admin.menu')" @click="open = !open">
          <X v-if="open" class="size-6" aria-hidden="true" />
          <Menu v-else class="size-6" aria-hidden="true" />
        </button>
      </div>

      <nav id="admin-nav" class="nav" :aria-label="t('admin.menu')">
        <RouterLink v-for="i in items" :key="i.key" :to="`/${locale}/admin/${i.key}`" class="nav-item" active-class="is-active">
          <component :is="i.icon" class="size-5 shrink-0" aria-hidden="true" />
          {{ t(`admin.nav.${i.key}`) }}
        </RouterLink>
      </nav>

      <div v-if="role" class="account">
        <WaveEdge :variant="2" class="account-edge" />
        <p class="text-[12px] text-sand-400">{{ t('admin.signedAs') }}</p>
        <p class="font-semibold text-white">{{ tx(ROLES[role].account) }}</p>
        <p class="role-chip">{{ t(`admin.roles.${role}`) }}</p>
        <button type="button" class="out" @click="leave">
          <LogOut class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
          {{ t('admin.signOut') }}
        </button>
      </div>
    </aside>

    <div class="body">
      <header class="top">
        <RouterLink :to="`/${locale}`" class="top-link">
          <ExternalLink class="size-4" aria-hidden="true" />
          {{ t('admin.viewSite') }}
        </RouterLink>
        <RouterLink :to="switchTarget" class="top-link lang" :lang="otherLocale">{{ t('lang.switch') }}</RouterLink>
      </header>
      <main id="main" tabindex="-1" class="content outline-none">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.admin {
  min-height: calc(100vh - 32px);
  display: grid;
  background: var(--color-sand-50);
}
@media (width >= 64rem) {
  .admin {
    grid-template-columns: 264px minmax(0, 1fr);
  }
}
.side {
  position: relative;
  z-index: 30;
  display: flex;
  flex-direction: column;
  background: var(--color-sea-900);
  color: var(--color-sand-100);
}
@media (width >= 64rem) {
  .side {
    position: sticky;
    top: 0;
    height: 100vh;
  }
}
.side-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}
.menu-btn {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 8px;
  color: #fff;
}
@media (width >= 64rem) {
  .menu-btn {
    display: none;
  }
}
.nav {
  display: none;
  flex-direction: column;
  gap: 2px;
  padding: 8px 12px 16px;
}
.side.is-open .nav,
.side.is-open .account {
  display: flex;
}
@media (width >= 64rem) {
  .nav {
    display: flex;
    flex: 1;
    overflow-y: auto;
  }
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 14px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  color: var(--color-sand-100);
  text-decoration: none;
  transition: background 0.2s;
}
.nav-item:hover {
  background: rgb(255 255 255 / 0.07);
}
.nav-item.is-active {
  background: var(--color-sand-150);
  color: var(--color-sea-900);
  font-weight: 700;
}
.nav-item:focus-visible {
  outline-color: var(--color-sand-400);
}
.account {
  position: relative;
  display: none;
  flex-direction: column;
  gap: 2px;
  padding: 22px 20px 20px;
  background: var(--color-sea-950);
}
@media (width >= 64rem) {
  .account {
    display: flex;
  }
}
.account-edge {
  position: absolute;
  inset-inline: 0;
  top: -11px;
  height: 12px;
  color: var(--color-sea-950);
}
.role-chip {
  margin-top: 6px;
  align-self: flex-start;
  padding: 2px 9px;
  border-radius: 4px;
  background: var(--color-ochre-500);
  color: var(--color-sea-900);
  font-size: 12.5px;
  font-weight: 700;
}
.out {
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-sand-100);
}
.out:hover {
  color: #fff;
  text-decoration: underline;
}
.body {
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.top {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border-bottom: 1px solid rgb(15 76 92 / 0.1);
  background: var(--color-paper);
}
.top-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 40px;
  padding-inline: 12px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-sea-800);
  text-decoration: none;
}
.top-link:hover {
  background: var(--color-sand-100);
}
.lang {
  font-weight: 700;
}
.content {
  padding: 28px 24px 64px;
}
@media (width >= 80rem) {
  .content {
    padding: 36px 40px 80px;
  }
}
</style>
