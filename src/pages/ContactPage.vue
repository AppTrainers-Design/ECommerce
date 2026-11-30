<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue'
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useMessages } from '@/stores/useRequests'
import { CONTACT_SUBJECTS } from '@/data/details'

const { t, tx, locale } = useLocalized()
const { send } = useMessages()

const form = reactive({ name: '', contact: '', subject: 0, message: '' })
const errors = reactive<Record<string, string>>({})
const sent = ref<string | null>(null)
const root = ref<HTMLFormElement | null>(null)

async function submit() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.name.trim()) errors.name = t('common.required')
  const c = form.contact.trim()
  if (!c) errors.contact = t('common.required')
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) && !/^(07[789]\d{7}|\+9627[789]\d{7})$/.test(c.replace(/[\s-]/g, '')))
    errors.contact = t('common.badEmail')
  if (!form.message.trim()) errors.message = t('common.required')
  if (Object.keys(errors).length) {
    await nextTick()
    root.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  sent.value = send()
}
function again() {
  sent.value = null
  form.message = ''
}
</script>

<template>
  <PageHero :title="t('nav.contact')" :lede="t('contactPage.lede')" image="images/coast-dock.webp" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="4" class="band-edge text-sand-100" />
    <div class="container-page grid gap-12 pt-14 pb-24 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:pt-16 lg:pb-28">
      <div class="panel">
        <div v-if="sent" role="status">
          <CheckCircle2 class="size-9 text-lagoon-600" aria-hidden="true" />
          <h2 class="h-sub mt-3">{{ t('contactPage.sent') }}</h2>
          <p class="mt-2 text-[16px] leading-8">{{ t('contactPage.sentText', { ref: sent }) }}</p>
          <button type="button" class="link-more mt-4" @click="again">{{ t('facilitiesPage.another') }}</button>
        </div>
        <form v-else ref="root" class="f-grid" novalidate @submit.prevent="submit">
          <h2 class="h-sub">{{ t('contactPage.formTitle') }}</h2>
          <div class="f-row">
            <div class="f-field">
              <label class="f-label" for="ct-name">{{ t('contactPage.name') }}</label>
              <input id="ct-name" v-model="form.name" class="f-input" type="text" autocomplete="name" :aria-invalid="!!errors.name" />
              <p v-if="errors.name" class="f-err">{{ errors.name }}</p>
            </div>
            <div class="f-field">
              <label class="f-label" for="ct-contact">{{ t('contactPage.contact') }}</label>
              <input id="ct-contact" v-model="form.contact" class="f-input" type="text" dir="ltr" autocomplete="email" :aria-invalid="!!errors.contact" />
              <p v-if="errors.contact" class="f-err">{{ errors.contact }}</p>
            </div>
          </div>
          <div class="f-field">
            <label class="f-label" for="ct-subject">{{ t('contactPage.subject') }}</label>
            <select id="ct-subject" v-model.number="form.subject" class="f-input">
              <option v-for="(s, i) in CONTACT_SUBJECTS" :key="i" :value="i">{{ tx(s) }}</option>
            </select>
          </div>
          <div class="f-field">
            <label class="f-label" for="ct-msg">{{ t('contactPage.message') }}</label>
            <textarea id="ct-msg" v-model="form.message" class="f-input" rows="5" :aria-invalid="!!errors.message" />
            <p v-if="errors.message" class="f-err">{{ errors.message }}</p>
          </div>
          <button type="submit" class="btn-coral justify-self-start">{{ t('contactPage.submit') }}</button>
          <p class="f-hint">{{ t('common.demoSaved') }}</p>
        </form>
      </div>

      <div>
        <h2 class="h-sub">{{ t('contactPage.visitTitle') }}</h2>
        <dl class="visit">
          <div><dt>{{ t('aboutPage.addressLabel') }}</dt><dd>{{ t('footer.address') }}</dd></div>
          <div><dt>{{ t('aboutPage.hoursLabel') }}</dt><dd>{{ t('footer.hours') }}</dd></div>
          <div>
            <dt>{{ t('aboutPage.contactLabel') }}</dt>
            <dd>
              <span dir="ltr">+962 3 000 0000 · info@ccec.example</span>
              <span class="block text-[13px] text-sea-800/70">{{ t('footer.contactNote') }}</span>
            </dd>
          </div>
        </dl>
        <figure class="map">
          <iframe
            :title="t('contactPage.mapTitle')"
            src="https://www.openstreetmap.org/export/embed.html?bbox=34.985%2C29.505%2C35.035%2C29.545&amp;layer=mapnik&amp;marker=29.5267%2C35.0078"
            loading="lazy"
            referrerpolicy="no-referrer"
          />
          <figcaption>{{ t('contactPage.mapNote') }}</figcaption>
        </figure>
        <RouterLink :to="{ path: `/${locale}/facilities`, hash: '#sccp' }" class="link-more mt-4">
          {{ t('contactPage.pointsLink') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.map {
  margin-top: 20px;
}
.map iframe {
  display: block;
  width: 100%;
  height: 260px;
  border: 0;
  border-radius: 12px;
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.12);
}
.map figcaption {
  margin-top: 6px;
  font-size: 12.5px;
  color: rgb(15 76 92 / 0.7);
}
.visit {
  margin-top: 14px;
  border-top: 2px solid var(--color-sea-800);
}
.visit > div {
  display: grid;
  gap: 4px;
  padding-block: 14px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
}
.visit dt {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.visit dd {
  font-size: 16px;
  line-height: 1.7;
}
</style>
