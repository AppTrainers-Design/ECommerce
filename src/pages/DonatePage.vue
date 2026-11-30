<script setup lang="ts">
import { nextTick, onUnmounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ImagePlus, X } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCollections, type CollectionRequest } from '@/stores/useRequests'
import { AREAS } from '@/data/details'
import { useAccount } from '@/stores/useAccount'
import { MATERIAL_ORDER, type MaterialKey } from '@/data/materials'

const { t, tx, locale } = useLocalized()
const router = useRouter()
const { submit: send } = useCollections()

const KINDS: CollectionRequest['kind'][] = ['household', 'hotel', 'business', 'institution']
const QTY: { key: CollectionRequest['quantity']; label: string }[] = [
  { key: 'small', label: 'donatePage.qSmall' },
  { key: 'medium', label: 'donatePage.qMedium' },
  { key: 'large', label: 'donatePage.qLarge' },
]
const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10)

const { signedIn, profile } = useAccount()
const me = signedIn.value ? profile.value : undefined
const form = reactive({
  kind: 'household' as CollectionRequest['kind'],
  materials: [] as MaterialKey[],
  quantity: 'small' as CollectionRequest['quantity'],
  description: '',
  area: me?.area ?? 0,
  date: '',
  window: 'morning' as CollectionRequest['window'],
  name: me?.name ?? '',
  phone: me?.phone ?? '',
})
const errors = reactive<Record<string, string>>({})
const root = ref<HTMLFormElement | null>(null)

// Photos stay in the browser as previews; the live platform uploads them with the request.
const photos = ref<{ url: string; name: string }[]>([])
function addPhotos(e: Event) {
  const input = e.target as HTMLInputElement
  for (const file of Array.from(input.files ?? [])) {
    if (photos.value.length >= 4 || !file.type.startsWith('image/')) continue
    photos.value.push({ url: URL.createObjectURL(file), name: file.name })
  }
  input.value = ''
}
function dropPhoto(i: number) {
  URL.revokeObjectURL(photos.value[i].url)
  photos.value.splice(i, 1)
}
onUnmounted(() => photos.value.forEach((p) => URL.revokeObjectURL(p.url)))

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.materials.length) errors.materials = t('donatePage.pickOne')
  if (!form.description.trim()) errors.description = t('common.required')
  if (!form.date) errors.date = t('common.required')
  if (!form.name.trim()) errors.name = t('common.required')
  const phone = form.phone.replace(/[\s-]/g, '')
  if (!phone) errors.phone = t('common.required')
  else if (!/^(07[789]\d{7}|\+9627[789]\d{7})$/.test(phone)) errors.phone = t('common.badPhone')
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) {
    await nextTick()
    root.value?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"] input')?.focus()
    return
  }
  const ref_ = send({ ...form, materials: [...form.materials], description: form.description.trim(), name: form.name.trim(), phone: form.phone.trim(), photos: photos.value.length })
  router.push(`/${locale.value}/donate/${ref_}`)
}
const err = (k: string) => (errors[k] ? `dn-${k}-err` : undefined)
</script>

<template>
  <PageHero :title="t('nav.donate')" :lede="t('donatePage.lede')" image="images/mat-pallets.webp" />

  <section id="accept" class="band bg-sand-100" aria-labelledby="accept-title">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page py-20 lg:py-24">
      <h2 id="accept-title" class="h-section">{{ t('donatePage.acceptTitle') }}</h2>
      <ul class="accept">
        <li v-for="m in MATERIAL_ORDER" :key="m">
          <h3>{{ t(`materials.${m}`) }}</h3>
          <p><b class="yes">{{ t('donatePage.yes') }}:</b> {{ t(`donatePage.${m}Yes`) }}</p>
          <p><b class="no">{{ t('donatePage.no') }}:</b> {{ t(`donatePage.${m}No`) }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="band bg-paper" aria-labelledby="req-title">
    <WaveEdge :variant="3" class="band-edge text-paper" />
    <div class="container-page grid gap-12 pt-20 pb-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:pt-24 lg:pb-28">
      <div>
        <h2 id="req-title" class="h-section">{{ t('donatePage.formTitle') }}</h2>
        <ol class="how">
          <li><span>1</span>{{ t('donate.step1') }}</li>
          <li><span>2</span>{{ t('donate.step2') }}</li>
          <li><span>3</span>{{ t('donate.step3') }}</li>
        </ol>
        <p class="mt-8 text-[15px] leading-7 text-sea-800/80">{{ t('donatePage.sccp') }}</p>
        <RouterLink :to="{ path: `/${locale}/facilities`, hash: '#sccp' }" class="link-more mt-1">{{ t('donatePage.sccpLink') }}</RouterLink>
      </div>

      <form ref="root" class="panel f-grid" novalidate @submit.prevent="submit">
        <fieldset class="f-field">
          <legend class="f-label mb-2">{{ t('donatePage.who') }}</legend>
          <div class="f-chips">
            <label v-for="k in KINDS" :key="k" class="f-chip">
              <input v-model="form.kind" type="radio" name="kind" :value="k" />
              {{ t(`donatePage.${k}`) }}
            </label>
          </div>
        </fieldset>

        <fieldset class="f-field" :data-invalid="!!errors.materials" :aria-describedby="err('materials')">
          <legend class="f-label mb-2">{{ t('donatePage.materials') }}</legend>
          <div class="f-chips">
            <label v-for="m in MATERIAL_ORDER" :key="m" class="f-chip">
              <input v-model="form.materials" type="checkbox" :value="m" />
              {{ t(`materials.${m}`) }}
            </label>
          </div>
          <p v-if="errors.materials" id="dn-materials-err" class="f-err">{{ errors.materials }}</p>
        </fieldset>

        <fieldset class="f-field">
          <legend class="f-label mb-2">{{ t('donatePage.quantity') }}</legend>
          <div class="f-chips">
            <label v-for="q in QTY" :key="q.key" class="f-chip">
              <input v-model="form.quantity" type="radio" name="qty" :value="q.key" />
              {{ t(q.label) }}
            </label>
          </div>
        </fieldset>

        <div class="f-field">
          <label class="f-label" for="dn-desc">{{ t('donatePage.describe') }}</label>
          <textarea id="dn-desc" v-model="form.description" class="f-input" rows="3" :placeholder="t('donatePage.describeHint')" :aria-invalid="!!errors.description" :aria-describedby="err('description')" />
          <p v-if="errors.description" id="dn-description-err" class="f-err">{{ errors.description }}</p>
        </div>

        <div class="f-field">
          <span class="f-label">{{ t('donatePage.photos') }} <small>({{ t('common.optional') }})</small></span>
          <div class="photos">
            <figure v-for="(p, i) in photos" :key="p.url" class="ph">
              <img :src="p.url" :alt="p.name" />
              <button type="button" class="ph-x" :aria-label="t('donatePage.photoRemove')" @click="dropPhoto(i)">
                <X class="size-4" aria-hidden="true" />
              </button>
            </figure>
            <label v-if="photos.length < 4" class="ph-add">
              <ImagePlus class="size-6" aria-hidden="true" />
              <span>{{ t('donatePage.photosAdd') }}</span>
              <input type="file" accept="image/*" multiple class="visually-hidden" @change="addPhotos" />
            </label>
          </div>
          <p class="f-hint">{{ t('donatePage.photosHint') }}</p>
        </div>

        <div class="f-row">
          <div class="f-field">
            <label class="f-label" for="dn-area">{{ t('donatePage.area') }}</label>
            <select id="dn-area" v-model.number="form.area" class="f-input">
              <option v-for="(a, i) in AREAS" :key="i" :value="i">{{ tx(a) }}</option>
            </select>
          </div>
          <div class="f-field">
            <label class="f-label" for="dn-date">{{ t('donatePage.date') }}</label>
            <input id="dn-date" v-model="form.date" class="f-input" type="date" :min="tomorrow" :aria-invalid="!!errors.date" :aria-describedby="err('date')" />
            <p v-if="errors.date" id="dn-date-err" class="f-err">{{ errors.date }}</p>
          </div>
        </div>

        <fieldset class="f-field">
          <legend class="f-label mb-2">{{ t('donatePage.window') }}</legend>
          <div class="f-chips">
            <label class="f-chip"><input v-model="form.window" type="radio" name="win" value="morning" />{{ t('donatePage.morning') }}</label>
            <label class="f-chip"><input v-model="form.window" type="radio" name="win" value="afternoon" />{{ t('donatePage.afternoon') }}</label>
          </div>
        </fieldset>

        <div class="f-row">
          <div class="f-field">
            <label class="f-label" for="dn-name">{{ t('donatePage.name') }}</label>
            <input id="dn-name" v-model="form.name" class="f-input" type="text" autocomplete="name" :aria-invalid="!!errors.name" :aria-describedby="err('name')" />
            <p v-if="errors.name" id="dn-name-err" class="f-err">{{ errors.name }}</p>
          </div>
          <div class="f-field">
            <label class="f-label" for="dn-phone">{{ t('donatePage.phone') }}</label>
            <input id="dn-phone" v-model="form.phone" class="f-input" type="tel" dir="ltr" autocomplete="tel" placeholder="07X XXX XXXX" :aria-invalid="!!errors.phone" :aria-describedby="err('phone')" />
            <p v-if="errors.phone" id="dn-phone-err" class="f-err">{{ errors.phone }}</p>
          </div>
        </div>

        <button type="submit" class="btn-coral">{{ t('donatePage.submit') }}</button>
        <p class="f-hint">{{ t('common.demoSaved') }}</p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.accept {
  margin-top: 30px;
  display: grid;
  gap: 24px;
}
@media (width >= 48rem) {
  .accept {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 48px;
  }
}
@media (width >= 80rem) {
  .accept {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.accept li {
  padding-top: 14px;
  border-top: 2px solid var(--color-sea-800);
}
.accept h3 {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
}
.accept p {
  margin-top: 6px;
  font-size: 14.5px;
  line-height: 1.7;
}
.yes {
  color: var(--color-lagoon-700);
}
.no {
  color: var(--color-coral-600);
}
.how {
  margin-top: 24px;
  display: grid;
  gap: 14px;
}
.how li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  font-weight: 500;
}
.how span {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--color-sea-800);
  color: #fff;
  font-weight: 700;
}
.photos {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.ph {
  position: relative;
  width: 92px;
  height: 92px;
}
.ph img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}
.ph-x {
  position: absolute;
  top: -8px;
  inset-inline-end: -8px;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-sea-900);
  color: #fff;
}
.ph-add {
  display: grid;
  place-items: center;
  align-content: center;
  gap: 4px;
  width: 92px;
  height: 92px;
  border-radius: 8px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.3);
  background: var(--color-sand-50);
  font-size: 12px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
}
.ph-add:focus-within {
  outline: 2.5px solid var(--color-lagoon-600);
  outline-offset: 2px;
}
</style>
