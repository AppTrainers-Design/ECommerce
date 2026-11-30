<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCollections, useOrders } from '@/stores/useRequests'

const { t, locale } = useLocalized()
const router = useRouter()
const { orders, find: findOrder } = useOrders()
const { collections, find: findCollection } = useCollections()

const ref_ = ref('')
const error = ref('')

function go() {
  const code = ref_.value.trim().toUpperCase()
  error.value = ''
  if (!code) return (error.value = t('common.required'))
  if (findOrder(code)) return router.push(`/${locale.value}/order/${code}`)
  if (findCollection(code)) return router.push(`/${locale.value}/donate/${code}`)
  error.value = t('track.notFound')
}

const mine = computed(() =>
  [
    ...orders.value.filter((o) => !o.seed).map((o) => ({ ref: o.ref, kind: t('track.orderKind'), to: `/${locale.value}/order/${o.ref}`, at: o.createdAt })),
    ...collections.value.filter((c) => !c.seed).map((c) => ({ ref: c.ref, kind: t('track.colKind'), to: `/${locale.value}/donate/${c.ref}`, at: c.createdAt })),
  ].sort((a, b) => b.at.localeCompare(a.at)),
)
</script>

<template>
  <PageHero :title="t('track.title')" :lede="t('track.lede')" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="4" class="band-edge text-sand-100" />
    <div class="container-page grid gap-10 pt-14 pb-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:pb-28">
      <form class="panel f-grid self-start" novalidate @submit.prevent="go">
        <div class="f-field">
          <label class="f-label" for="tr-ref">{{ t('track.label') }}</label>
          <input
            id="tr-ref"
            v-model="ref_"
            class="f-input"
            dir="ltr"
            autocomplete="off"
            :placeholder="t('track.hint')"
            :aria-invalid="!!error"
            :aria-describedby="error ? 'tr-err' : undefined"
          />
          <p v-if="error" id="tr-err" class="f-err">{{ error }}</p>
        </div>
        <button type="submit" class="btn-coral">{{ t('track.go') }}</button>
      </form>

      <div>
        <h2 class="h-sub">{{ t('track.mine') }}</h2>
        <ul v-if="mine.length" class="mine">
          <li v-for="m in mine" :key="m.ref">
            <RouterLink :to="m.to" class="mine-row">
              <span class="kind">{{ m.kind }}</span>
              <span dir="ltr" class="font-bold">{{ m.ref }}</span>
              <ArrowRight class="ms-auto size-[18px] rtl:-scale-x-100" aria-hidden="true" />
            </RouterLink>
          </li>
        </ul>
        <p v-else class="mt-3 text-sea-800/75">{{ t('track.none') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mine {
  margin-top: 14px;
  border-top: 2px solid var(--color-sea-800);
}
.mine-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 6px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
  color: var(--color-sea-800);
  text-decoration: none;
}
.mine-row:hover {
  background: rgb(251 248 243 / 0.6);
}
.kind {
  padding: 2px 9px;
  border-radius: 4px;
  background: var(--color-sand-200);
  font-size: 12.5px;
  font-weight: 600;
}
</style>
