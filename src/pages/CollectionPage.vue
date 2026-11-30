<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { RefreshCw } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import StatusSteps from '@/components/ui/StatusSteps.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useCollections, COLLECTION_FLOW } from '@/stores/useRequests'
import { AREAS } from '@/data/details'

const { t, tx, date, locale } = useLocalized()
const route = useRoute()
const { find, advance } = useCollections()

const req = computed(() => find(String(route.params.ref)))
const steps = computed(() =>
  COLLECTION_FLOW.map((s) => ({ label: t(`collection.${s}`), at: req.value?.history.find((h) => h.status === s)?.at })),
)
const current = computed(() => (req.value ? COLLECTION_FLOW.indexOf(req.value.status) : 0))
const two = (n: number) => String(n).padStart(2, '0')
const clock = (iso: string) => {
  const d = new Date(iso)
  return `${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}`
}
</script>

<template>
  <section class="container-page wrap">
    <div v-if="!req" class="panel text-center">
      <p class="h-sub">{{ t('collection.notFound') }}</p>
      <RouterLink :to="`/${locale}/donate`" class="btn-line mt-6">{{ t('collection.another') }}</RouterLink>
    </div>
    <template v-else>
      <h1 class="h-section">{{ t('collection.title', { ref: '' }) }}<span class="ref-code ms-2 align-middle">{{ req.ref }}</span></h1>
      <p class="mt-3 text-[16.5px] leading-8 text-sea-800/85">{{ t('collection.lede') }}</p>
    </template>
  </section>

  <section v-if="req" class="band bg-sand-100">
    <WaveEdge :variant="2" class="band-edge text-sand-100" />
    <div class="container-page wrap-wide pt-14 pb-24 lg:pt-16 lg:pb-28">
      <div class="panel">
        <StatusSteps :steps="steps" :current="current" />
        <p v-if="req.status !== 'received'" class="mt-5 text-[15px] font-semibold text-lagoon-700">
          {{ t('collection.scheduledFor', { date: date(req.date, { weekday: 'long', day: 'numeric', month: 'long' }), window: t(`donatePage.${req.window}`) }) }}
        </p>
        <div v-if="req.status !== 'processed'" class="demo">
          <button type="button" class="btn-line" @click="advance(req.ref)">{{ t('common.demoAdvance') }}</button>
          <p class="f-hint">{{ t('common.demoAdvanceHint') }}</p>
        </div>
      </div>

      <div class="grid-2">
        <div class="panel">
          <h2 class="h-sub">{{ t('collection.details') }}</h2>
          <dl class="facts">
            <div><dt>{{ t('donatePage.who') }}</dt><dd>{{ t(`donatePage.${req.kind}`) }}</dd></div>
            <div><dt>{{ t('donatePage.materials') }}</dt><dd>{{ req.materials.map((m) => t(`materials.${m}`)).join('، ') }}</dd></div>
            <div><dt>{{ t('donatePage.describe') }}</dt><dd>{{ req.description }}</dd></div>
            <div><dt>{{ t('donatePage.area') }}</dt><dd>{{ tx(AREAS[req.area]) }}</dd></div>
            <div>
              <dt>{{ t('donatePage.date') }}</dt>
              <dd>{{ date(req.date, { weekday: 'long', day: 'numeric', month: 'long' }) }} · {{ t(`donatePage.${req.window}`) }}</dd>
            </div>
          </dl>
        </div>

        <div class="panel">
          <h2 class="h-sub">{{ t('collection.syncTitle') }}</h2>
          <ul class="log">
            <li v-for="h in [...req.history].reverse()" :key="h.status">
              <RefreshCw class="size-4 shrink-0 text-lagoon-600" aria-hidden="true" />
              <span>
                <b>{{ t('collection.sync') }}</b>
                <small>{{ t('collection.syncStatus', { status: t(`collection.${h.status}`) }) }}</small>
              </span>
              <time dir="ltr" :datetime="h.at">{{ clock(h.at) }}</time>
            </li>
          </ul>
          <pre class="payload" dir="ltr">{{ JSON.stringify({ ref: req.ref, status: req.status, materials: req.materials, area: tx(AREAS[req.area]), window: req.window }, null, 2) }}</pre>
          <p class="f-hint mt-3">{{ t('common.demoSaved') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.wrap {
  max-width: 980px;
  padding-block: 34px 64px;
}
.wrap-wide {
  max-width: 980px;
}
@media (width >= 80rem) {
  .wrap,
  .wrap-wide {
    padding-inline: 0;
  }
}
.demo {
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px dashed rgb(15 76 92 / 0.25);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 18px;
}
.grid-2 {
  margin-top: 24px;
  display: grid;
  gap: 24px;
}
@media (width >= 48rem) {
  .grid-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.facts {
  margin-top: 10px;
}
.facts > div {
  padding-block: 10px;
  border-bottom: 1px solid rgb(15 76 92 / 0.12);
}
.facts dt {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.facts dd {
  margin-top: 2px;
  font-size: 15px;
  line-height: 1.7;
}
.log {
  margin-top: 12px;
  display: grid;
  gap: 10px;
}
.log li {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr) auto;
  gap: 10px;
  align-items: start;
  font-size: 14px;
}
.log b {
  display: block;
  font-weight: 600;
}
.log small {
  font-size: 13px;
  color: rgb(15 76 92 / 0.75);
}
.log time {
  font-size: 13px;
  font-variant-numeric: tabular-nums;
  color: rgb(15 76 92 / 0.7);
}
.payload {
  margin-top: 14px;
  padding: 12px 14px;
  border-radius: 8px;
  background: var(--color-sea-950);
  color: var(--color-sand-150);
  font-size: 12.5px;
  line-height: 1.6;
  overflow-x: auto;
  text-align: left;
}
</style>
