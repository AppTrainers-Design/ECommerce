<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Eye, Plus } from 'lucide-vue-next'
import AdminPage from '../AdminPage.vue'
import DataTable from '../DataTable.vue'
import SideDrawer from '../SideDrawer.vue'
import StatusChip from '../StatusChip.vue'
import type { Column } from '../types'
import { useLocalized } from '@/composables/useLocalized'
import { useAdmin } from '@/stores/useAdmin'
import { useContent, type ContentStatus } from '@/stores/useContent'
import { useToast } from '@/stores/useToast'
import type { NewsItem } from '@/data/news'

/** The CMS (F03): news and articles with bilingual editing, preview, publishing and archiving, and the media library. */
const { t, tx, date, locale } = useLocalized()
const { role, can } = useAdmin()
const { items, byId, save, create } = useContent()
const { show } = useToast()
const manage = computed(() => can('content.manage'))

const tab = ref<'posts' | 'media'>('posts')
type Row = NewsItem & { status: ContentStatus }
const tone = (s: ContentStatus) => (s === 'published' ? 'ready' : s === 'draft' ? 'new' : 'off')
const columns = computed<Column<Row>[]>(() => [
  { key: 'title', label: t('admin.content.titleCol'), sort: (r) => tx(r.title) },
  { key: 'kind', label: t('admin.content.kind') },
  { key: 'date', label: t('admin.orders.date'), sort: (r) => r.date },
  { key: 'status', label: t('admin.orders.status') },
])

/* editor: one drawer for editing an item or writing a new one */
const editing = ref<string | 'new' | null>(null)
const lang = ref<'ar' | 'en'>('ar')
const form = reactive({ kind: 'news' as NewsItem['kind'], image: 'images/ws-wood.webp', titleAr: '', titleEn: '', excerptAr: '', excerptEn: '', bodyAr: '', bodyEn: '', status: 'draft' as ContentStatus })
const errors = reactive<Record<string, string>>({})

function open(r: Row | null) {
  lang.value = 'ar'
  for (const k of Object.keys(errors)) delete errors[k]
  if (r) {
    editing.value = r.id
    Object.assign(form, { kind: r.kind, image: r.image, titleAr: r.title.ar, titleEn: r.title.en, excerptAr: r.excerpt.ar, excerptEn: r.excerpt.en, bodyAr: '', bodyEn: '', status: r.status })
  } else {
    editing.value = 'new'
    Object.assign(form, { kind: 'news', image: 'images/ws-wood.webp', titleAr: '', titleEn: '', excerptAr: '', excerptEn: '', bodyAr: '', bodyEn: '', status: 'draft' })
  }
}
function commit() {
  if (!role.value) return
  for (const k of Object.keys(errors)) delete errors[k]
  if (!form.titleAr.trim()) errors.titleAr = t('common.required')
  if (!form.excerptAr.trim()) errors.excerptAr = t('common.required')
  if (Object.keys(errors).length) {
    lang.value = 'ar'
    return
  }
  const title = { ar: form.titleAr.trim(), en: form.titleEn.trim() || form.titleAr.trim() }
  const excerpt = { ar: form.excerptAr.trim(), en: form.excerptEn.trim() || form.excerptAr.trim() }
  if (editing.value === 'new') {
    const split = (s: string) => s.split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)
    const ar = split(form.bodyAr.trim() || form.excerptAr)
    const en = split(form.bodyEn.trim() || form.excerptEn || form.excerptAr)
    const body = ar.map((p, i) => ({ ar: p, en: en[i] ?? p }))
    const id = create({ kind: form.kind, date: new Date().toISOString().slice(0, 10), title, excerpt, body, image: form.image }, role.value)
    if (form.status !== 'draft') save(id, { status: form.status }, role.value)
  } else if (editing.value) {
    save(editing.value, { title, excerpt, status: form.status }, role.value)
  }
  editing.value = null
  show(t('admin.content.saved'))
}
const current = computed(() => (editing.value && editing.value !== 'new' ? byId(editing.value) : undefined))

/** The media library: every image the site ships. */
const LIBRARY = [
  'coast-boat-dusk', 'coast-dock', 'coast-resort', 'ev-craft-table', 'fac-collection-point', 'fac-lab', 'fac-materials-bank', 'fac-showroom',
  'mat-pallets', 'prod-bowls', 'prod-canvas-tote', 'prod-ceramic-set', 'prod-denim-crochet', 'prod-hat-lamp', 'prod-painted-tins', 'prod-pallet-bench',
  'prod-pallet-sofa', 'prod-stool', 'ws-carving', 'ws-clay', 'ws-electronics', 'ws-metal', 'ws-plastics', 'ws-pottery-wheel', 'ws-sewing-machine',
  'ws-sewing', 'ws-threads', 'ws-wood',
].map((n) => `images/${n}.webp`)
</script>

<template>
  <AdminPage :title="t('admin.nav.content')" :lede="t('admin.content.lede')">
    <template #actions>
      <button v-if="manage && tab === 'posts'" type="button" class="btn-coral h-11 text-[16px]" @click="open(null)">
        <Plus class="size-5" aria-hidden="true" />
        {{ t('admin.content.new') }}
      </button>
    </template>

    <div class="f-chips mb-4">
      <label class="f-chip"><input v-model="tab" type="radio" value="posts" />{{ t('admin.content.posts') }}</label>
      <label class="f-chip"><input v-model="tab" type="radio" value="media" />{{ t('admin.content.library') }}</label>
    </div>

    <DataTable v-if="tab === 'posts'" :columns="columns" :rows="items" :row-key="(r) => r.id" :text="(r) => `${r.title.ar} ${r.title.en}`" clickable @open="open">
      <template #cell-title="{ row }">
        <span class="t-cell"><img :src="row.image" alt="" /><b>{{ tx(row.title) }}</b></span>
      </template>
      <template #cell-kind="{ row }">{{ t(`media.${row.kind}`) }}</template>
      <template #cell-date="{ row }">{{ date(row.date, { day: 'numeric', month: 'short', year: 'numeric' }) }}</template>
      <template #cell-status="{ row }"><StatusChip :tone="tone(row.status)" :label="t(`admin.content.${row.status}`)" /></template>
    </DataTable>

    <ul v-else class="library">
      <li v-for="src in LIBRARY" :key="src">
        <img :src="src" alt="" loading="lazy" />
        <span dir="ltr">{{ src.replace('images/', '') }}</span>
      </li>
    </ul>

    <SideDrawer :open="!!editing" :title="editing === 'new' ? t('admin.content.new') : current ? tx(current.title) : ''" @close="editing = null">
      <form id="content-form" class="f-grid" @submit.prevent="commit">
        <div v-if="editing === 'new'" class="f-row">
          <div class="f-field">
            <label class="f-label" for="c-kind">{{ t('admin.content.kind') }}</label>
            <select id="c-kind" v-model="form.kind" class="f-input">
              <option value="news">{{ t('media.news') }}</option>
              <option value="article">{{ t('media.article') }}</option>
            </select>
          </div>
          <div class="f-field">
            <label class="f-label" for="c-img">{{ t('admin.content.image') }}</label>
            <select id="c-img" v-model="form.image" class="f-input" dir="ltr">
              <option v-for="src in LIBRARY" :key="src" :value="src">{{ src.replace('images/', '') }}</option>
            </select>
          </div>
        </div>
        <img :src="form.image" alt="" class="preview-img" />

        <div class="tabs" role="tablist">
          <button type="button" role="tab" :aria-selected="lang === 'ar'" :class="{ 'is-on': lang === 'ar' }" @click="lang = 'ar'">العربية</button>
          <button type="button" role="tab" :aria-selected="lang === 'en'" :class="{ 'is-on': lang === 'en' }" @click="lang = 'en'">English</button>
        </div>
        <template v-if="lang === 'ar'">
          <div class="f-field">
            <label class="f-label" for="c-tar">{{ t('admin.content.titleCol') }}</label>
            <input id="c-tar" v-model="form.titleAr" class="f-input" dir="rtl" :disabled="!manage" :aria-invalid="!!errors.titleAr" />
            <p v-if="errors.titleAr" class="f-err">{{ errors.titleAr }}</p>
          </div>
          <div class="f-field">
            <label class="f-label" for="c-ear">{{ t('admin.content.excerpt') }}</label>
            <textarea id="c-ear" v-model="form.excerptAr" class="f-input" rows="3" dir="rtl" :disabled="!manage" :aria-invalid="!!errors.excerptAr" />
            <p v-if="errors.excerptAr" class="f-err">{{ errors.excerptAr }}</p>
          </div>
          <div v-if="editing === 'new'" class="f-field">
            <label class="f-label" for="c-bar">{{ t('admin.content.body') }}</label>
            <textarea id="c-bar" v-model="form.bodyAr" class="f-input" rows="6" dir="rtl" />
          </div>
        </template>
        <template v-else>
          <div class="f-field">
            <label class="f-label" for="c-ten">{{ t('admin.content.titleCol') }}</label>
            <input id="c-ten" v-model="form.titleEn" class="f-input" dir="ltr" :disabled="!manage" />
          </div>
          <div class="f-field">
            <label class="f-label" for="c-een">{{ t('admin.content.excerpt') }}</label>
            <textarea id="c-een" v-model="form.excerptEn" class="f-input" rows="3" dir="ltr" :disabled="!manage" />
          </div>
          <div v-if="editing === 'new'" class="f-field">
            <label class="f-label" for="c-ben">{{ t('admin.content.body') }}</label>
            <textarea id="c-ben" v-model="form.bodyEn" class="f-input" rows="6" dir="ltr" />
          </div>
        </template>

        <fieldset class="f-field">
          <legend class="f-label mb-2">{{ t('admin.orders.status') }}</legend>
          <div class="f-chips">
            <label v-for="s in ['draft', 'published', 'archived']" :key="s" class="f-chip">
              <input v-model="form.status" type="radio" :value="s" :disabled="!manage" />
              {{ t(`admin.content.${s}`) }}
            </label>
          </div>
        </fieldset>
        <RouterLink v-if="current" :to="{ path: `/${locale}/media/${current.id}`, query: { preview: '1' } }" target="_blank" class="link-more">
          <Eye class="size-4" aria-hidden="true" />
          {{ t('admin.content.preview') }}
        </RouterLink>
      </form>
      <template #footer>
        <template v-if="manage">
          <button type="submit" form="content-form" class="btn-coral">{{ t('admin.products.save') }}</button>
          <button type="button" class="btn-line" @click="editing = null">{{ t('admin.products.cancel') }}</button>
        </template>
        <span v-else class="text-[14px] text-sea-800/75">{{ t('admin.orders.readOnly') }}</span>
      </template>
    </SideDrawer>
  </AdminPage>
</template>

<style scoped>
.t-cell {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  white-space: normal;
  min-width: 260px;
}
.t-cell img {
  width: 48px;
  height: 36px;
  object-fit: cover;
  border-radius: 4px;
  flex-shrink: 0;
}
.library {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 12px;
}
.library li {
  border-radius: 10px;
  overflow: hidden;
  background: var(--color-paper);
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.08);
}
.library img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}
.library span {
  display: block;
  padding: 6px 8px;
  font-size: 12px;
  color: rgb(15 76 92 / 0.78);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.preview-img {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 10px;
}
.tabs {
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 8px;
  background: var(--color-sand-100);
  justify-self: start;
}
.tabs button {
  padding: 7px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
}
.tabs button.is-on {
  background: var(--color-paper);
  box-shadow: var(--shadow-depth-1);
}
</style>
