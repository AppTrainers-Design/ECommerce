<script setup lang="ts">
import { computed, nextTick, reactive, ref, watch } from 'vue'
import { ArrowRight, LogOut, Mail, MessageSquare, ShieldCheck } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import StatusChip from '@/admin/StatusChip.vue'
import { useLocalized } from '@/composables/useLocalized'
import { ACCOUNT_CODE, useAccount } from '@/stores/useAccount'
import { useBookings, useCollections, useOrders, useRegistrations } from '@/stores/useRequests'
import { useToast } from '@/stores/useToast'
import { useNotifications } from '@/stores/useNotifications'
import { productById } from '@/data/products'
import { detailsOf, AREAS } from '@/data/details'
import { EVENTS } from '@/data/events'
import { FACILITIES } from '@/data/facilities'

const { t, tx, price, num, date, locale } = useLocalized()
const { signedIn, profile, signIn, signOut, save } = useAccount()
const { show } = useToast()
const { orders } = useOrders()
const { collections } = useCollections()
const { registrations } = useRegistrations()
const { bookings } = useBookings()

/* ---------- sign in with a phone number and a one-time code ---------- */
const step = ref<'phone' | 'code'>('phone')
const phone = ref(profile.value.phone)
const code = ref('')
const err = ref('')
const codeInput = ref<HTMLInputElement | null>(null)

async function sendCode() {
  err.value = ''
  const p = phone.value.replace(/[\s-]/g, '')
  if (!p) return (err.value = t('common.required'))
  if (!/^(07[789]\d{7}|\+9627[789]\d{7})$/.test(p)) return (err.value = t('common.badPhone'))
  step.value = 'code'
  await nextTick()
  codeInput.value?.focus()
}
function verify() {
  err.value = ''
  if (!signIn(phone.value.trim(), code.value)) err.value = t('account.wrong')
}

/* ---------- the visitor's own records (this browser; never the admin demo's samples) ---------- */
const myOrders = computed(() => orders.value.filter((o) => !o.seed).sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
const myCollections = computed(() => collections.value.filter((c) => !c.seed).sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
const myRegs = computed(() => [...registrations.value].sort((a, b) => b.at.localeCompare(a.at)))
const myBookings = computed(() => bookings.value.filter((b) => !b.seed).sort((a, b) => b.at.localeCompare(a.at)))

const kgBought = computed(() => myOrders.value.reduce((s, o) => s + o.lines.reduce((x, l) => x + (productById(l.id)?.kgSaved ?? 0) * l.qty, 0), 0))
const co2Bought = computed(() => myOrders.value.reduce((s, o) => s + o.lines.reduce((x, l) => x + (detailsOf(l.id)?.co2Kg ?? 0) * l.qty, 0), 0))
const kgDonated = computed(() => myCollections.value.reduce((s, c) => s + (c.weightKg ?? 0), 0))

const { notes } = useNotifications()
const myNotes = computed(() => [...notes.value].reverse())
const noteText = (n: (typeof notes.value)[number]) => t(`notes.${n.key}`, { ...n.params, ref: n.ref, status: n.params.status ? t(n.params.status) : '' })
const noteLink = (ref: string) =>
  ref.includes('-ORD-') ? `/${locale.value}/order/${ref}` : ref.includes('-COL-') ? `/${locale.value}/donate/${ref}` : `/${locale.value}/account`
const two = (n: number) => String(n).padStart(2, '0')
const stamp = (iso: string) => {
  const d = new Date(iso)
  return `${two(d.getDate())}/${two(d.getMonth() + 1)} · ${two(d.getHours())}:${two(d.getMinutes())}`
}

type Tab = 'overview' | 'orders' | 'collections' | 'activities' | 'notes' | 'profile'
const TABS: { key: Tab; label: string }[] = [
  { key: 'overview', label: 'account.tabOverview' },
  { key: 'orders', label: 'account.tabOrders' },
  { key: 'collections', label: 'account.tabCollections' },
  { key: 'activities', label: 'account.tabActivities' },
  { key: 'notes', label: 'account.tabNotes' },
  { key: 'profile', label: 'account.tabProfile' },
]
const tab = ref<Tab>('overview')

const orderLabel = (s: string, delivery: boolean) => (s === 'ready' ? (delivery ? t('order.outDelivery') : t('order.readyPickup')) : t(`order.${s}`))
const orderTone = (s: string) => (s === 'completed' ? 'done' : s === 'ready' ? 'ready' : s === 'placed' ? 'new' : 'progress')
const colTone = (s: string) => (s === 'processed' ? 'done' : s === 'collected' ? 'ready' : s === 'received' ? 'new' : 'progress')
const short = (iso: string) => date(iso.slice(0, 10), { day: 'numeric', month: 'short', year: 'numeric' })

/* ---------- profile ---------- */
const form = reactive({ ...profile.value })
watch(tab, (x) => x === 'profile' && Object.assign(form, profile.value))
function saveProfile() {
  save({ ...form, name: form.name.trim(), email: form.email.trim() })
  show(t('account.saved'))
}
</script>

<template>
  <PageHero :title="t('nav.account')" :lede="t('account.lede')" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page pt-14 pb-24 lg:pt-16 lg:pb-28">
      <!-- signed out: phone and one-time code -->
      <div v-if="!signedIn" class="panel sign">
        <h2 class="h-sub flex items-center gap-2">
          <ShieldCheck class="size-6 text-lagoon-700" aria-hidden="true" />
          {{ t('account.signInTitle') }}
        </h2>
        <p class="mt-2 text-[15px] leading-7 text-sea-800/80">{{ t('account.signInText') }}</p>

        <form v-if="step === 'phone'" class="f-grid mt-5" novalidate @submit.prevent="sendCode">
          <div class="f-field">
            <label class="f-label" for="ac-phone">{{ t('account.phone') }}</label>
            <input id="ac-phone" v-model="phone" class="f-input" type="tel" dir="ltr" autocomplete="tel" placeholder="07X XXX XXXX" :aria-invalid="!!err" />
            <p v-if="err" class="f-err">{{ err }}</p>
          </div>
          <button type="submit" class="btn-coral">{{ t('account.send') }}</button>
        </form>

        <form v-else class="f-grid mt-5" novalidate @submit.prevent="verify">
          <p class="hint">{{ t('account.codeHint', { code: ACCOUNT_CODE }) }}</p>
          <div class="f-field">
            <label class="f-label" for="ac-code">{{ t('account.codeLabel') }}</label>
            <input
              id="ac-code"
              ref="codeInput"
              v-model="code"
              class="f-input code"
              inputmode="numeric"
              autocomplete="one-time-code"
              maxlength="6"
              dir="ltr"
              :aria-invalid="!!err"
            />
            <p v-if="err" class="f-err">{{ err }}</p>
          </div>
          <button type="submit" class="btn-coral">{{ t('account.verify') }}</button>
          <button type="button" class="link-more justify-self-start" @click="step = 'phone'">{{ t('account.change') }}</button>
        </form>
        <p class="f-hint mt-5">{{ t('account.note') }}</p>
      </div>

      <!-- signed in -->
      <template v-else>
        <div class="who">
          <div>
            <p class="h-sub">{{ profile.name ? t('account.hello', { name: profile.name }) : t('account.helloNoName') }}</p>
            <p class="text-[14px] text-sea-800/75" dir="ltr">{{ profile.phone }}</p>
          </div>
          <button type="button" class="btn-line" @click="signOut">
            <LogOut class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
            {{ t('account.signOut') }}
          </button>
        </div>

        <div class="tabs" role="tablist" :aria-label="t('account.tabsAria')">
          <button
            v-for="x in TABS"
            :key="x.key"
            type="button"
            role="tab"
            class="tab"
            :class="{ 'is-on': tab === x.key }"
            :aria-selected="tab === x.key"
            @click="tab = x.key"
          >
            {{ t(x.label) }}
          </button>
        </div>

        <div class="panel mt-6" role="tabpanel">
          <!-- impact -->
          <div v-if="tab === 'overview'">
            <h2 class="h-sub">{{ t('account.impactTitle') }}</h2>
            <dl class="impact">
              <div><dt>{{ t('account.bought') }}</dt><dd>{{ num(kgBought, 1) }}</dd></div>
              <div><dt>{{ t('account.donated') }}</dt><dd>{{ num(kgDonated, 1) }}</dd></div>
              <div><dt>{{ t('account.co2') }}</dt><dd>{{ num(co2Bought, 1) }}</dd></div>
            </dl>
            <p class="mt-4 text-[15px]">{{ t('account.counts', { orders: myOrders.length, collections: myCollections.length, regs: myRegs.length }) }}</p>
            <p class="f-hint mt-2">{{ t('account.impactNote') }}</p>
            <div class="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <RouterLink :to="`/${locale}/market`" class="link-more">{{ t('account.shop') }}</RouterLink>
              <RouterLink :to="`/${locale}/donate`" class="link-more">{{ t('account.donate') }}</RouterLink>
              <RouterLink :to="`/${locale}/training`" class="link-more">{{ t('account.events') }}</RouterLink>
            </div>
          </div>

          <!-- orders -->
          <div v-else-if="tab === 'orders'">
            <ul v-if="myOrders.length" class="rows">
              <li v-for="o in myOrders" :key="o.ref">
                <RouterLink :to="`/${locale}/order/${o.ref}`" class="row">
                  <span class="thumbs" aria-hidden="true">
                    <img v-for="l in o.lines.slice(0, 3)" :key="l.id + (l.variant ?? '')" :src="productById(l.id)?.image" alt="" />
                  </span>
                  <span class="min-w-0">
                    <b dir="ltr">{{ o.ref }}</b>
                    <small>{{ short(o.createdAt) }} · {{ price(o.total) }} {{ t('currency') }}</small>
                  </span>
                  <StatusChip :tone="orderTone(o.status)" :label="orderLabel(o.status, o.fulfilment === 'delivery')" />
                  <ArrowRight class="size-[18px] shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                </RouterLink>
              </li>
            </ul>
            <p v-else class="empty">{{ t('account.empty') }} <RouterLink :to="`/${locale}/market`">{{ t('account.shop') }}</RouterLink></p>
          </div>

          <!-- collections -->
          <div v-else-if="tab === 'collections'">
            <ul v-if="myCollections.length" class="rows">
              <li v-for="c in myCollections" :key="c.ref">
                <RouterLink :to="`/${locale}/donate/${c.ref}`" class="row is-plain">
                  <span class="min-w-0">
                    <b dir="ltr">{{ c.ref }}</b>
                    <small>{{ c.materials.map((m) => t(`materials.${m}`)).join('، ') }} · {{ tx(AREAS[c.area]) }} · {{ short(c.date) }}</small>
                  </span>
                  <StatusChip :tone="colTone(c.status)" :label="t(`collection.${c.status}`)" />
                  <ArrowRight class="size-[18px] shrink-0 rtl:-scale-x-100" aria-hidden="true" />
                </RouterLink>
              </li>
            </ul>
            <p v-else class="empty">{{ t('account.empty') }} <RouterLink :to="`/${locale}/donate`">{{ t('account.donate') }}</RouterLink></p>
          </div>

          <!-- registrations and bookings -->
          <div v-else-if="tab === 'activities'" class="grid gap-8">
            <div>
              <h2 class="h-sub">{{ t('account.regs') }}</h2>
              <ul v-if="myRegs.length" class="rows mt-3">
                <li v-for="r in myRegs" :key="r.ref" class="row is-plain is-static">
                  <span class="min-w-0">
                    <b>{{ tx(EVENTS.find((e) => e.id === r.eventId)?.title ?? { ar: r.eventId, en: r.eventId }) }}</b>
                    <small><span dir="ltr">{{ r.ref }}</span> · {{ t('trainingPage.people') }}: {{ r.people }}</small>
                  </span>
                </li>
              </ul>
              <p v-else class="empty">{{ t('account.empty') }} <RouterLink :to="`/${locale}/training`">{{ t('account.events') }}</RouterLink></p>
            </div>
            <div>
              <h2 class="h-sub">{{ t('account.bookings') }}</h2>
              <ul v-if="myBookings.length" class="rows mt-3">
                <li v-for="b in myBookings" :key="b.ref" class="row is-plain is-static">
                  <span class="min-w-0">
                    <b>{{ tx(FACILITIES.find((f) => f.key === b.facility)!.name) }}</b>
                    <small><span dir="ltr">{{ b.ref }}</span> · {{ short(b.date) }} · {{ b.purpose }}</small>
                  </span>
                  <StatusChip :tone="b.status === 'confirmed' ? 'ready' : b.status === 'declined' ? 'off' : 'new'" :label="t(`admin.bookings.${b.status ?? 'pending'}`)" />
                </li>
              </ul>
              <p v-else class="empty">{{ t('account.empty') }}</p>
            </div>
          </div>

          <!-- notifications -->
          <div v-else-if="tab === 'notes'">
            <ul v-if="myNotes.length" class="notes">
              <li v-for="(n, i) in myNotes" :key="i">
                <component :is="n.channel === 'email' ? Mail : MessageSquare" class="size-[18px] shrink-0 text-lagoon-700" aria-hidden="true" />
                <RouterLink :to="noteLink(n.ref)" class="min-w-0">{{ noteText(n) }}</RouterLink>
                <time dir="ltr">{{ stamp(n.at) }}</time>
              </li>
            </ul>
            <p v-else class="empty">{{ t('account.empty') }}</p>
            <p class="f-hint mt-4">{{ t('account.notesNote') }}</p>
          </div>

          <!-- profile -->
          <form v-else class="f-grid" @submit.prevent="saveProfile">
            <div class="f-row">
              <div class="f-field">
                <label class="f-label" for="pf-name">{{ t('account.name') }}</label>
                <input id="pf-name" v-model="form.name" class="f-input" type="text" autocomplete="name" />
              </div>
              <div class="f-field">
                <label class="f-label" for="pf-phone">{{ t('account.phone') }}</label>
                <input id="pf-phone" v-model="form.phone" class="f-input" type="tel" dir="ltr" autocomplete="tel" />
              </div>
            </div>
            <div class="f-row">
              <div class="f-field">
                <label class="f-label" for="pf-email">{{ t('account.email') }} <small>({{ t('common.optional') }})</small></label>
                <input id="pf-email" v-model="form.email" class="f-input" type="email" dir="ltr" autocomplete="email" />
              </div>
              <div class="f-field">
                <label class="f-label" for="pf-area">{{ t('account.area') }}</label>
                <select id="pf-area" v-model.number="form.area" class="f-input">
                  <option v-for="(a, i) in AREAS" :key="i" :value="i">{{ tx(a) }}</option>
                </select>
              </div>
            </div>
            <p class="f-hint">{{ t('account.profileNote') }}</p>
            <button type="submit" class="btn-coral justify-self-start">{{ t('account.save') }}</button>
          </form>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.sign {
  max-width: 520px;
  margin-inline: auto;
}
.hint {
  justify-self: start;
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--color-sand-100);
  font-size: 14px;
  font-weight: 700;
}
.code {
  font-size: 22px;
  letter-spacing: 0.3em;
  text-align: center;
}
.who {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
}
.tabs {
  margin-top: 20px;
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  scrollbar-width: none;
}
.tab {
  flex-shrink: 0;
  padding: 10px 18px;
  border-radius: 999px;
  background: var(--color-paper);
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.18);
  font-size: 15px;
  font-weight: 600;
  color: var(--color-sea-800);
}
.tab.is-on {
  background: var(--color-sea-800);
  color: #fff;
  box-shadow: none;
}
.impact {
  margin-top: 18px;
  display: grid;
  gap: 14px;
}
@media (width >= 48rem) {
  .impact {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.impact > div {
  padding: 16px 18px;
  border-radius: 10px;
  background: var(--color-sand-50);
  border-top: 4px solid var(--color-lagoon-600);
}
.impact > div:nth-child(2) {
  border-top-color: var(--color-ochre-500);
}
.impact > div:nth-child(3) {
  border-top-color: var(--color-sea-800);
}
.impact dt {
  font-size: 13.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.78);
}
.impact dd {
  margin-top: 4px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 30px;
}
.rows {
  border-top: 1px solid rgb(15 76 92 / 0.12);
}
.row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  align-items: center;
  gap: 14px;
  padding: 14px 6px;
  border-bottom: 1px solid rgb(15 76 92 / 0.12);
  color: var(--color-sea-800);
  text-decoration: none;
}
.row.is-plain {
  grid-template-columns: minmax(0, 1fr) auto auto;
}
.row.is-static {
  grid-template-columns: minmax(0, 1fr) auto;
}
a.row:hover {
  background: var(--color-sand-50);
}
.row b {
  display: block;
  font-weight: 700;
}
.row small {
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.75);
}
.thumbs {
  display: flex;
}
.thumbs img {
  width: 40px;
  height: 48px;
  object-fit: cover;
  border-radius: 999px 999px 6px 6px;
  box-shadow: 0 0 0 2px var(--color-paper);
}
.thumbs img + img {
  margin-inline-start: -12px;
}
.notes {
  display: grid;
  gap: 0;
  border-top: 1px solid rgb(15 76 92 / 0.12);
}
.notes li {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 12px 4px;
  border-bottom: 1px solid rgb(15 76 92 / 0.12);
  font-size: 14.5px;
}
.notes a {
  color: var(--color-sea-800);
  text-decoration: none;
}
.notes a:hover {
  text-decoration: underline;
}
.notes time {
  font-size: 12.5px;
  color: rgb(15 76 92 / 0.7);
  font-variant-numeric: tabular-nums;
}
.empty {
  color: rgb(15 76 92 / 0.8);
}
.empty a {
  font-weight: 600;
  color: var(--color-lagoon-700);
}
</style>
