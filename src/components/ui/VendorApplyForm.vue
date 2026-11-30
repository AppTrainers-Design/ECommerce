<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue'
import { CheckCircle2 } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useVendors, type VendorApp } from '@/stores/useAdmin'
import { CATEGORIES, type CategoryKey } from '@/data/categories'
import { MATERIAL_ORDER, type MaterialKey } from '@/data/materials'

/** An enterprise applies to the incubation programme; the application waits in the admin vendor queue. */
const { t, tx } = useLocalized()
const { apply } = useVendors()
const STAGES: NonNullable<VendorApp['stage']>[] = ['idea', 'started', 'selling']

const form = reactive({
  business: '',
  founder: '',
  phone: '',
  category: 'textiles' as CategoryKey,
  materials: [] as MaterialKey[],
  stage: 'started' as NonNullable<VendorApp['stage']>,
  about: '',
})
const errors = reactive<Record<string, string>>({})
const sent = ref<string | null>(null)
const root = ref<HTMLFormElement | null>(null)

async function submit() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.business.trim()) errors.business = t('common.required')
  if (!form.founder.trim()) errors.founder = t('common.required')
  const phone = form.phone.replace(/[\s-]/g, '')
  if (!phone) errors.phone = t('common.required')
  else if (!/^(07[789]\d{7}|\+9627[789]\d{7})$/.test(phone)) errors.phone = t('common.badPhone')
  if (!form.materials.length) errors.materials = t('donatePage.pickOne')
  if (!form.about.trim()) errors.about = t('common.required')
  if (Object.keys(errors).length) {
    await nextTick()
    root.value?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] input')?.focus()
    return
  }
  const cat = CATEGORIES.find((c) => c.key === form.category)!
  sent.value = apply({
    name: { ar: form.business.trim(), en: form.business.trim() },
    craft: cat.name,
    founder: form.founder.trim(),
    phone: form.phone.trim(),
    category: form.category,
    materials: [...form.materials],
    stage: form.stage,
    about: form.about.trim(),
  })
}
</script>

<template>
  <div class="panel">
    <div v-if="sent" role="status">
      <CheckCircle2 class="size-9 text-lagoon-600" aria-hidden="true" />
      <h3 class="h-sub mt-3">{{ t('entrepreneursPage.sent') }}</h3>
      <p class="mt-2 text-[16px] leading-8">{{ t('entrepreneursPage.sentText', { ref: sent }) }}</p>
      <p class="mt-3"><span class="ref-code">{{ sent }}</span></p>
    </div>

    <form v-else ref="root" class="f-grid" novalidate @submit.prevent="submit">
      <div class="f-row">
        <div class="f-field">
          <label class="f-label" for="en-biz">{{ t('entrepreneursPage.fBusiness') }}</label>
          <input id="en-biz" v-model="form.business" class="f-input" type="text" :aria-invalid="!!errors.business" />
          <p v-if="errors.business" class="f-err">{{ errors.business }}</p>
        </div>
        <div class="f-field">
          <label class="f-label" for="en-founder">{{ t('entrepreneursPage.fFounder') }}</label>
          <input id="en-founder" v-model="form.founder" class="f-input" type="text" autocomplete="name" :aria-invalid="!!errors.founder" />
          <p v-if="errors.founder" class="f-err">{{ errors.founder }}</p>
        </div>
      </div>
      <div class="f-row">
        <div class="f-field">
          <label class="f-label" for="en-phone">{{ t('entrepreneursPage.fPhone') }}</label>
          <input id="en-phone" v-model="form.phone" class="f-input" type="tel" dir="ltr" autocomplete="tel" placeholder="07X XXX XXXX" :aria-invalid="!!errors.phone" />
          <p v-if="errors.phone" class="f-err">{{ errors.phone }}</p>
        </div>
        <div class="f-field">
          <label class="f-label" for="en-cat">{{ t('entrepreneursPage.fCategory') }}</label>
          <select id="en-cat" v-model="form.category" class="f-input">
            <option v-for="c in CATEGORIES" :key="c.key" :value="c.key">{{ tx(c.name) }}</option>
          </select>
        </div>
      </div>
      <fieldset class="f-field" :data-invalid="!!errors.materials">
        <legend class="f-label mb-2">{{ t('entrepreneursPage.fMaterials') }}</legend>
        <div class="f-chips">
          <label v-for="m in MATERIAL_ORDER" :key="m" class="f-chip">
            <input v-model="form.materials" type="checkbox" :value="m" />
            {{ t(`materials.${m}`) }}
          </label>
        </div>
        <p v-if="errors.materials" class="f-err">{{ errors.materials }}</p>
      </fieldset>
      <fieldset class="f-field">
        <legend class="f-label mb-2">{{ t('entrepreneursPage.fStage') }}</legend>
        <div class="f-chips">
          <label v-for="s in STAGES" :key="s" class="f-chip">
            <input v-model="form.stage" type="radio" name="stage" :value="s" />
            {{ t(`entrepreneursPage.${s}`) }}
          </label>
        </div>
      </fieldset>
      <div class="f-field">
        <label class="f-label" for="en-about">{{ t('entrepreneursPage.fAbout') }}</label>
        <textarea id="en-about" v-model="form.about" class="f-input" rows="3" :aria-invalid="!!errors.about" />
        <p v-if="errors.about" class="f-err">{{ errors.about }}</p>
      </div>
      <button type="submit" class="btn-coral justify-self-start">{{ t('entrepreneursPage.submit') }}</button>
      <p class="f-hint">{{ t('common.demoSaved') }}</p>
    </form>
  </div>
</template>
