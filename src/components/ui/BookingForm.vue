<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'
import { CheckCircle2 } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { persisted } from '@/stores/persist'
import { useToast } from '@/stores/useToast'
import { FACILITIES, type FacilityKey } from '@/data/facilities'

interface Booking {
  ref: string
  facility: FacilityKey
  date: string
  slot: 'morning' | 'noon'
  people: number
  purpose: string
  name: string
  phone: string
  at: string
}

const { t, tx } = useLocalized()
const { show } = useToast()

const BOOKABLE = FACILITIES.filter((f) => f.bookable)
const CAPACITY: Partial<Record<FacilityKey, number>> = { training: 30, lab: 12 }

const bookings = persisted<Booking[]>('bookings', [])
const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)

const form = reactive({
  facility: BOOKABLE[0].key as FacilityKey,
  date: '',
  slot: 'morning' as Booking['slot'],
  people: 12,
  purpose: '',
  name: '',
  phone: '',
})
const errors = reactive<Record<string, string>>({})
const sent = ref<string | null>(null)
const cap = computed(() => CAPACITY[form.facility] ?? 30)
const root = ref<HTMLFormElement | null>(null)

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.date) errors.date = t('facilitiesPage.required')
  if (!form.people || form.people < 1) errors.people = t('facilitiesPage.required')
  else if (form.people > cap.value) errors.people = t('facilitiesPage.tooMany', { n: cap.value })
  if (!form.purpose.trim()) errors.purpose = t('facilitiesPage.required')
  if (!form.name.trim()) errors.name = t('facilitiesPage.required')
  const phone = form.phone.replace(/[\s-]/g, '')
  if (!phone) errors.phone = t('facilitiesPage.required')
  else if (!/^(07[789]\d{7}|\+9627[789]\d{7})$/.test(phone)) errors.phone = t('facilitiesPage.badPhone')
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) {
    await nextTick()
    root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  const year = form.date.slice(0, 4)
  const ref = `CCEC-BK-${year}-${String(41 + bookings.value.length).padStart(4, '0')}`
  bookings.value.push({ ref, ...form, at: new Date().toISOString() })
  sent.value = ref
  show(t('facilitiesPage.sentTitle'))
}

function again() {
  sent.value = null
  form.date = ''
  form.purpose = ''
}
</script>

<template>
  <div class="booking">
    <div v-if="sent" class="sent" role="status">
      <CheckCircle2 class="size-9 text-lagoon-600" aria-hidden="true" />
      <h3 class="h-sub mt-3">{{ t('facilitiesPage.sentTitle') }}</h3>
      <p class="mt-2 text-[16px] leading-8">{{ t('facilitiesPage.sentText', { ref: sent }) }}</p>
      <p class="ref" dir="ltr">{{ sent }}</p>
      <button type="button" class="link-more mt-4" @click="again">{{ t('facilitiesPage.another') }}</button>
    </div>

    <form v-else ref="root" novalidate @submit.prevent="submit">
      <div class="field">
        <label for="bk-facility">{{ t('facilitiesPage.fFacility') }}</label>
        <select id="bk-facility" v-model="form.facility">
          <option v-for="f in BOOKABLE" :key="f.key" :value="f.key">{{ tx(f.name) }}</option>
        </select>
      </div>

      <div class="row">
        <div class="field">
          <label for="bk-date">{{ t('facilitiesPage.fDate') }}</label>
          <input
            id="bk-date"
            v-model="form.date"
            type="date"
            :min="tomorrow"
            :aria-invalid="!!errors.date"
            :aria-describedby="errors.date ? 'bk-date-err' : undefined"
          />
          <p v-if="errors.date" id="bk-date-err" class="err">{{ errors.date }}</p>
        </div>
        <div class="field">
          <label for="bk-people">{{ t('facilitiesPage.fPeople') }}</label>
          <input
            id="bk-people"
            v-model.number="form.people"
            type="number"
            min="1"
            :max="cap"
            inputmode="numeric"
            :aria-invalid="!!errors.people"
            :aria-describedby="errors.people ? 'bk-people-err' : undefined"
          />
          <p v-if="errors.people" id="bk-people-err" class="err">{{ errors.people }}</p>
        </div>
      </div>

      <fieldset class="field">
        <legend>{{ t('facilitiesPage.fSlot') }}</legend>
        <div class="slots">
          <label class="slot">
            <input v-model="form.slot" type="radio" name="slot" value="morning" />
            {{ t('facilitiesPage.slotMorning') }}
          </label>
          <label class="slot">
            <input v-model="form.slot" type="radio" name="slot" value="noon" />
            {{ t('facilitiesPage.slotNoon') }}
          </label>
        </div>
      </fieldset>

      <div class="field">
        <label for="bk-purpose">{{ t('facilitiesPage.fPurpose') }}</label>
        <input
          id="bk-purpose"
          v-model="form.purpose"
          type="text"
          :placeholder="t('facilitiesPage.purposeHint')"
          :aria-invalid="!!errors.purpose"
          :aria-describedby="errors.purpose ? 'bk-purpose-err' : undefined"
        />
        <p v-if="errors.purpose" id="bk-purpose-err" class="err">{{ errors.purpose }}</p>
      </div>

      <div class="row">
        <div class="field">
          <label for="bk-name">{{ t('facilitiesPage.fName') }}</label>
          <input
            id="bk-name"
            v-model="form.name"
            type="text"
            autocomplete="name"
            :aria-invalid="!!errors.name"
            :aria-describedby="errors.name ? 'bk-name-err' : undefined"
          />
          <p v-if="errors.name" id="bk-name-err" class="err">{{ errors.name }}</p>
        </div>
        <div class="field">
          <label for="bk-phone">{{ t('facilitiesPage.fPhone') }}</label>
          <input
            id="bk-phone"
            v-model="form.phone"
            type="tel"
            dir="ltr"
            autocomplete="tel"
            placeholder="07X XXX XXXX"
            :aria-invalid="!!errors.phone"
            :aria-describedby="errors.phone ? 'bk-phone-err' : undefined"
          />
          <p v-if="errors.phone" id="bk-phone-err" class="err">{{ errors.phone }}</p>
        </div>
      </div>

      <button type="submit" class="btn-coral mt-2 w-full sm:w-auto">{{ t('facilitiesPage.submit') }}</button>
      <p class="mt-3 text-[13px] text-sea-800/70">{{ t('facilitiesPage.demoNote') }}</p>
    </form>
  </div>
</template>

<style scoped>
.booking {
  padding: 28px;
  border-radius: 14px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-2);
}
@media (width < 40rem) {
  .booking {
    padding: 22px 18px;
  }
}
form {
  display: grid;
  gap: 18px;
}
.row {
  display: grid;
  gap: 18px;
}
@media (width >= 40rem) {
  .row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.field {
  display: grid;
  gap: 6px;
  min-width: 0;
  border: 0;
  margin: 0;
  padding: 0;
}
.field label,
.field legend {
  font-size: 14px;
  font-weight: 600;
}
.field legend {
  margin-bottom: 6px;
}
input[type='text'],
input[type='tel'],
input[type='date'],
input[type='number'],
select {
  width: 100%;
  height: 50px;
  padding-inline: 14px;
  border: 0;
  border-radius: 6px;
  background: #fff;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.22);
  font: inherit;
  font-size: 16px;
  color: var(--color-sea-800);
  transition: box-shadow 0.2s;
}
input:focus,
select:focus {
  outline: none;
  box-shadow: inset 0 0 0 2px var(--color-lagoon-600);
}
input[aria-invalid='true'] {
  box-shadow: inset 0 0 0 2px var(--color-coral-600);
}
input::placeholder {
  color: rgb(15 76 92 / 0.55);
}
.err {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-coral-600);
}
.slots {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.slot {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 11px 16px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.22);
  font-size: 15px;
  cursor: pointer;
}
.slot:has(input:checked) {
  box-shadow: inset 0 0 0 2px var(--color-sea-800);
  background: var(--color-sand-100);
}
.slot input {
  accent-color: var(--color-sea-800);
  width: 18px;
  height: 18px;
}
.sent {
  padding-block: 10px;
}
.ref {
  margin-top: 12px;
  display: inline-block;
  padding: 8px 14px;
  border-radius: 6px;
  background: var(--color-sand-100);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.02em;
}
</style>
