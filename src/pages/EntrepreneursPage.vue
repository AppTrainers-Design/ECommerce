<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue'
import { ArrowRight, CheckCircle2 } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useEntrepreneurs } from '@/composables/useEntrepreneurs'
import { useVendors, type VendorApp } from '@/stores/useAdmin'
import { workshopByKey } from '@/data/workshops'
import { CATEGORIES, type CategoryKey } from '@/data/categories'
import { MATERIAL_ORDER, type MaterialKey } from '@/data/materials'

const { t, tx, locale } = useLocalized()
const { approved } = useEntrepreneurs()
const { apply } = useVendors()

const POINTS = [1, 2, 3, 4]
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
  <PageHero :title="t('nav.entrepreneurs')" :lede="t('entrepreneursPage.lede')" image="images/ws-sewing.webp">
    <p class="mt-4"><span class="tag-sample">{{ t('entrepreneursPage.sample') }}</span></p>
  </PageHero>

  <section class="band bg-sand-100" :aria-label="t('nav.entrepreneurs')">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page py-16 lg:py-20">
      <ul class="cards">
        <li v-for="e in approved" :key="e.key" class="card">
          <RouterLink :to="`/${locale}/entrepreneurs/${e.key}`" class="card-media" tabindex="-1" aria-hidden="true">
            <img :src="e.image" alt="" loading="lazy" />
          </RouterLink>
          <div class="card-body">
            <h2 class="card-name">
              <RouterLink :to="`/${locale}/entrepreneurs/${e.key}`">{{ tx(e.name) }}</RouterLink>
            </h2>
            <p class="card-tag">{{ tx(e.tagline) }}</p>
            <p class="card-meta">{{ t('entrepreneursPage.from', { workshop: tx(workshopByKey(e.workshop).name) }) }}</p>
            <p class="chips">
              <span v-for="m in e.materials" :key="m">{{ t(`materials.${m}`) }}</span>
            </p>
            <RouterLink :to="`/${locale}/entrepreneurs/${e.key}`" class="link-more mt-auto">
              {{ t('entrepreneursPage.view') }}
              <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
            </RouterLink>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <section class="band bg-paper" aria-labelledby="prog-title">
    <WaveEdge :variant="2" class="band-edge text-paper" />
    <div class="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center lg:gap-20 lg:py-24">
      <div>
        <h2 id="prog-title" class="h-section">{{ t('entrepreneursPage.programTitle') }}</h2>
        <p class="mt-4 max-w-[56ch] text-[17px] leading-8 text-sea-800/85">{{ t('entrepreneursPage.programText') }}</p>
        <ol class="points">
          <li v-for="n in POINTS" :key="n">
            <span aria-hidden="true">{{ n }}</span>
            {{ t(`entrepreneursPage.p${n}`) }}
          </li>
        </ol>
      </div>
      <img :src="'images/fac-lab.webp'" alt="" class="prog-img" loading="lazy" />
    </div>
  </section>

  <section id="apply" class="band bg-sand-200" aria-labelledby="apply-title">
    <WaveEdge :variant="4" class="band-edge text-sand-200" />
    <div class="container-page grid gap-12 pt-20 pb-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 lg:pt-24 lg:pb-28">
      <div>
        <h2 id="apply-title" class="h-section">{{ t('entrepreneursPage.applyTitle') }}</h2>
        <p class="mt-4 max-w-[48ch] text-[17px] leading-8 text-sea-800/85">{{ t('entrepreneursPage.applyLede') }}</p>
      </div>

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
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  gap: 24px;
}
@media (width >= 48rem) {
  .cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (width >= 80rem) {
  .cards {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
.card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 14px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-2);
}
.card-media img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}
.card-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 18px 20px 20px;
}
.card-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
  line-height: 1.4;
}
.card-name a {
  color: var(--color-sea-800);
  text-decoration: none;
}
.card-name a:hover {
  text-decoration: underline;
  text-decoration-color: var(--color-sand-400);
}
.card-tag {
  font-size: 15px;
  line-height: 1.7;
  color: rgb(15 76 92 / 0.86);
}
.card-meta {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}
.chips span {
  padding: 2px 9px;
  border-radius: 4px;
  background: var(--color-sand-200);
  font-size: 12.5px;
  font-weight: 600;
}
.points {
  margin-top: 24px;
  display: grid;
  gap: 12px;
}
@media (width >= 48rem) {
  .points {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px 32px;
  }
}
.points li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 15.5px;
  font-weight: 500;
}
.points span {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-sea-800);
  color: #fff;
  font-weight: 700;
}
.prog-img {
  width: 100%;
  max-width: 380px;
  aspect-ratio: 380 / 440;
  object-fit: cover;
  border-radius: 999px 999px 18px 18px;
  box-shadow: var(--shadow-depth-3);
}
@media (width < 64rem) {
  .prog-img {
    aspect-ratio: 4 / 3;
  }
}
</style>
