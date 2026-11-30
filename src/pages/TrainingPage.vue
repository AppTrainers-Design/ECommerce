<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, Calendar, CheckCircle2, List } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import QtyStepper from '@/components/ui/QtyStepper.vue'
import { useLocalized } from '@/composables/useLocalized'
import { scrollToSection } from '@/composables/useSectionLink'
import { useRegistrations } from '@/stores/useRequests'
import { EVENTS, type CcecEvent, type EventType } from '@/data/events'

const { t, tx, date, num, locale } = useLocalized()
const route = useRoute()
const { taken, register } = useRegistrations()

const TYPES: (EventType | 'all')[] = ['all', 'training', 'exhibition', 'community']
const type = ref<EventType | 'all'>('all')
const list = computed(() => EVENTS.filter((e) => type.value === 'all' || e.type === type.value))

const seats = (e: CcecEvent) => (e.seatsLeft === null ? null : Math.max(0, e.seatsLeft - taken(e.id)))

// One registration form open at a time, under its event.
const open = ref<string | null>(null)
const done = ref<Record<string, string>>({})
const form = reactive({ name: '', phone: '', people: 1 })
const errors = reactive<Record<string, string>>({})

function toggle(id: string) {
  open.value = open.value === id ? null : id
  form.people = 1
  for (const k of Object.keys(errors)) delete errors[k]
}

async function submit(e: CcecEvent) {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.name.trim()) errors.name = t('common.required')
  const phone = form.phone.replace(/[\s-]/g, '')
  if (!phone) errors.phone = t('common.required')
  else if (!/^(07[789]\d{7}|\+9627[789]\d{7})$/.test(phone)) errors.phone = t('common.badPhone')
  const left = seats(e)
  if (left !== null && form.people > left) errors.people = t('trainingPage.tooMany', { n: left })
  if (Object.keys(errors).length) {
    await nextTick()
    document.querySelector<HTMLElement>(`#ev-${e.id} [aria-invalid="true"]`)?.focus()
    return
  }
  done.value[e.id] = register({ eventId: e.id, name: form.name.trim(), phone: form.phone.trim(), people: form.people })
  open.value = null
}

// the calendar view: one month grid per month that has events, weeks starting on Sunday
const view = ref<'list' | 'calendar'>('list')
const months = computed(() => [...new Set(EVENTS.map((e) => e.date.slice(0, 7)))].sort())
function cells(ym: string) {
  const [y, m] = ym.split('-').map(Number)
  const lead = new Date(y, m - 1, 1).getDay()
  const days = new Date(y, m, 0).getDate()
  const out: ({ day: number; iso: string } | null)[] = Array.from({ length: lead }, () => null)
  for (let d = 1; d <= days; d++) out.push({ day: d, iso: `${ym}-${String(d).padStart(2, '0')}` })
  return out
}
// 3 January 2027 is a Sunday
const weekdays = computed(() => Array.from({ length: 7 }, (_, i) => date(`2027-01-0${3 + i}`, { weekday: 'short' })))
async function pick(id: string) {
  view.value = 'list'
  type.value = 'all'
  open.value = id
  await nextTick()
  scrollToSection(`ev-${id}`)
}

onMounted(async () => {
  const id = String(route.query.event ?? '')
  if (EVENTS.some((e) => e.id === id)) {
    open.value = id
    await nextTick()
    scrollToSection(`ev-${id}`)
  }
})
</script>

<template>
  <PageHero :title="t('nav.training')" :lede="t('trainingPage.lede')" image="images/ev-craft-table.webp" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="0" class="band-edge text-sand-100" />
    <div class="container-page pt-14 pb-24 lg:pt-16 lg:pb-28">
      <div class="bar">
      <div class="f-chips" role="group" :aria-label="t('mediaPage.filterAria')">
        <label v-for="x in TYPES" :key="x" class="f-chip">
          <input v-model="type" type="radio" name="etype" :value="x" />
          {{ x === 'all' ? t('trainingPage.all') : t(`events.${x}`) }}
        </label>
      </div>

      <div class="views" role="group" :aria-label="t('trainingPage.view')">
        <button type="button" :aria-pressed="view === 'list'" :class="{ 'is-on': view === 'list' }" @click="view = 'list'">
          <List class="size-4" aria-hidden="true" /> {{ t('trainingPage.list') }}
        </button>
        <button type="button" :aria-pressed="view === 'calendar'" :class="{ 'is-on': view === 'calendar' }" @click="view = 'calendar'">
          <Calendar class="size-4" aria-hidden="true" /> {{ t('trainingPage.calendar') }}
        </button>
      </div>
      </div>

      <div v-if="view === 'calendar'" class="months">
        <section v-for="ym in months" :key="ym" class="month" :aria-label="date(`${ym}-15`, { month: 'long', year: 'numeric' })">
          <h2 class="h-sub">{{ date(`${ym}-15`, { month: 'long', year: 'numeric' }) }}</h2>
          <div class="grid7">
            <span v-for="w in weekdays" :key="w" class="wd">{{ w }}</span>
            <div v-for="(c, i) in cells(ym)" :key="i" class="cell" :class="{ 'is-empty': !c }">
              <template v-if="c">
                <span class="dnum">{{ num(c.day) }}</span>
                <button v-for="e in list.filter((x) => x.date === c.iso)" :key="e.id" type="button" class="ev-pill" :class="`is-${e.type}`" @click="pick(e.id)">
                  {{ tx(e.title) }}
                </button>
              </template>
            </div>
          </div>
        </section>
      </div>

      <ol v-else class="list">
        <li v-for="e in list" :id="`ev-${e.id}`" :key="e.id" class="ev">
          <div class="ev-row">
            <p class="ev-date">
              <span class="ev-day">{{ num(Number(e.date.slice(8))) }}</span>
              <span class="ev-month">{{ date(e.date, { month: 'long' }) }}</span>
              <span class="ev-weekday">{{ date(e.date, { weekday: 'long' }) }}</span>
            </p>
            <div class="min-w-0">
              <h2 class="ev-title">{{ tx(e.title) }}</h2>
              <p class="ev-meta">
                <span class="font-semibold">{{ t(`events.${e.type}`) }}</span> · {{ tx(e.place) }} · <span dir="ltr">{{ tx(e.time) }}</span>
              </p>
              <p class="ev-seats" :class="{ 'is-low': seats(e) !== null && seats(e)! <= 3 }">
                {{ seats(e) === null ? t('events.open') : seats(e) === 0 ? t('trainingPage.full') : t('events.seats', { n: seats(e) }) }}
              </p>
            </div>
            <div class="ev-action">
              <p v-if="done[e.id]" class="ev-done">
                <CheckCircle2 class="size-5" aria-hidden="true" />
                {{ t('trainingPage.done') }}
              </p>
              <button
                v-else-if="seats(e) !== 0"
                type="button"
                class="btn-line"
                :aria-expanded="open === e.id"
                :aria-controls="`ev-form-${e.id}`"
                @click="toggle(e.id)"
              >
                {{ open === e.id ? t('trainingPage.close') : t('trainingPage.register') }}
              </button>
            </div>
          </div>

          <p v-if="done[e.id]" class="ev-confirm">{{ t('trainingPage.doneText', { ref: done[e.id] }) }}</p>

          <form v-if="open === e.id" :id="`ev-form-${e.id}`" class="ev-form panel f-grid" novalidate @submit.prevent="submit(e)">
            <h3 class="h-sub">{{ t('trainingPage.formTitle', { title: tx(e.title) }) }}</h3>
            <div class="f-row">
              <div class="f-field">
                <label class="f-label" :for="`rg-name-${e.id}`">{{ t('trainingPage.name') }}</label>
                <input :id="`rg-name-${e.id}`" v-model="form.name" class="f-input" type="text" autocomplete="name" :aria-invalid="!!errors.name" />
                <p v-if="errors.name" class="f-err">{{ errors.name }}</p>
              </div>
              <div class="f-field">
                <label class="f-label" :for="`rg-phone-${e.id}`">{{ t('trainingPage.phone') }}</label>
                <input :id="`rg-phone-${e.id}`" v-model="form.phone" class="f-input" type="tel" dir="ltr" autocomplete="tel" placeholder="07X XXX XXXX" :aria-invalid="!!errors.phone" />
                <p v-if="errors.phone" class="f-err">{{ errors.phone }}</p>
              </div>
            </div>
            <div class="f-field">
              <span class="f-label">{{ t('trainingPage.people') }}</span>
              <QtyStepper v-model="form.people" :max="Math.max(1, seats(e) ?? 10)" />
              <p v-if="errors.people" class="f-err">{{ errors.people }}</p>
            </div>
            <button type="submit" class="btn-coral justify-self-start">{{ t('trainingPage.submit') }}</button>
            <p class="f-hint">{{ t('common.demoSaved') }}</p>
          </form>
        </li>
      </ol>

      <RouterLink :to="{ path: `/${locale}/facilities`, hash: '#booking' }" class="link-more mt-10">
        {{ t('trainingPage.bookSpace') }}
        <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
}
.views {
  display: inline-flex;
  padding: 4px;
  border-radius: 8px;
  background: var(--color-paper);
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.12);
}
.views button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
}
.views button.is-on {
  background: var(--color-sea-800);
  color: #fff;
}
.months {
  margin-top: 28px;
  display: grid;
  gap: 32px;
}
@media (width >= 80rem) {
  .months {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.grid7 {
  margin-top: 12px;
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 4px;
}
.wd {
  padding: 4px;
  text-align: center;
  font-size: 12.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.72);
}
.cell {
  min-height: 84px;
  padding: 6px;
  border-radius: 8px;
  background: var(--color-paper);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.cell.is-empty {
  background: transparent;
}
.dnum {
  font-size: 13px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.75);
}
.ev-pill {
  padding: 3px 6px;
  border-radius: 4px;
  background: var(--color-lagoon-200);
  color: var(--color-sea-900);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.35;
  text-align: start;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.ev-pill.is-exhibition {
  background: var(--color-sand-400);
}
.ev-pill.is-community {
  background: var(--color-ochre-500);
}
@media (width < 40rem) {
  .cell {
    min-height: 56px;
    padding: 3px;
  }
  .ev-pill {
    font-size: 0;
    padding: 0;
    height: 8px;
    border-radius: 4px;
  }
}
.list {
  margin-top: 30px;
  border-top: 2px solid var(--color-sea-800);
}
.ev {
  padding-block: 22px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
  scroll-margin-top: 100px;
}
.ev-row {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  gap: 10px 18px;
  align-items: center;
}
@media (width >= 48rem) {
  .ev-row {
    grid-template-columns: 110px minmax(0, 1fr) auto;
    gap: 28px;
  }
}
.ev-date {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}
.ev-day {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 40px;
  line-height: 1;
}
.ev-month {
  margin-top: 4px;
  font-size: 14px;
  font-weight: 600;
}
.ev-weekday {
  font-size: 13px;
  color: rgb(15 76 92 / 0.72);
}
.ev-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.1rem, 1rem + 0.4vw, 1.3rem);
  line-height: 1.45;
}
.ev-meta {
  margin-top: 6px;
  font-size: 14px;
  color: rgb(15 76 92 / 0.82);
}
.ev-seats {
  margin-top: 6px;
  font-size: 14px;
  font-weight: 600;
}
.ev-seats.is-low {
  color: var(--color-ochre-700);
}
.ev-action {
  grid-column: 2;
}
@media (width >= 48rem) {
  .ev-action {
    grid-column: auto;
  }
}
.ev-done {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  color: var(--color-lagoon-700);
}
.ev-confirm {
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  background: var(--color-paper);
  font-size: 14.5px;
}
.ev-form {
  margin-top: 18px;
}
</style>
