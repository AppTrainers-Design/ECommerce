<script setup lang="ts">
import { computed, reactive } from 'vue'
import { CheckCircle2, PlugZap } from 'lucide-vue-next'
import AdminPage from '../AdminPage.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useAdmin, useIntegrations, type IntegrationKey } from '@/stores/useAdmin'
import { useCollections } from '@/stores/useRequests'
import { useNotifications } from '@/stores/useNotifications'
import { IMPACT, TOTAL_DIVERTED } from '@/data/impact'

const { t } = useLocalized()
const { role, can } = useAdmin()
const { integrationSync, touch } = useIntegrations()
const { collections } = useCollections()
const manage = computed(() => can('integrations.manage'))
const { notes } = useNotifications()
const outbox = computed(() => [...notes.value].reverse().slice(0, 6))
const noteText = (n: (typeof notes.value)[number]) => t(`notes.${n.key}`, { ...n.params, ref: n.ref, status: n.params.status ? t(n.params.status) : '' })

const LIST: { key: IntegrationKey; title: string; text: string; endpoint: string }[] = [
  { key: 'collectionApp', title: 'admin.integrations.collectionApp', text: 'admin.integrations.collectionAppText', endpoint: 'POST /api/v1/collection-requests/sync' },
  { key: 'rtcms', title: 'admin.integrations.rtcms', text: 'admin.integrations.rtcmsText', endpoint: 'GET /api/v1/indicators?period=current' },
  { key: 'payment', title: 'admin.integrations.payment', text: 'admin.integrations.paymentText', endpoint: 'POST /v1/payment-sessions' },
  { key: 'notify', title: 'admin.integrations.notify', text: 'admin.integrations.notifyText', endpoint: 'POST /v1/messages' },
]

/** Sample request and response for each sandbox call (illustrative payloads). */
function sample(key: IntegrationKey) {
  const now = new Date().toISOString()
  const refs = collections.value.slice(-3).map((c) => c.ref)
  switch (key) {
    case 'collectionApp':
      return {
        request: { source: 'ccec-web', since: '2026-11-29T00:00:00Z', requests: refs },
        response: { status: 200, accepted: refs.length, updated: refs.map((ref) => ({ ref, status: 'acknowledged' })), server_time: now },
      }
    case 'rtcms':
      return {
        request: { period: 'current', unit: 't' },
        response: { status: 200, verified: true, diverted_t: Number(TOTAL_DIVERTED.toFixed(1)), co2e_avoided_t: IMPACT.co2eAvoidedTonnes, pieces_made: IMPACT.piecesMade, issued_by: 'RT-CMS (sandbox)', at: now },
      }
    case 'payment':
      return {
        request: { amount: '22.000', currency: 'JOD', order_ref: 'CCEC-ORD-TEST', return_url: '/order/CCEC-ORD-TEST' },
        response: { status: 201, session_id: 'ps_test_7Q2k', redirect_url: 'https://gateway.example/pay/ps_test_7Q2k', card_data_on_platform: false },
      }
    case 'notify':
      return {
        request: { channel: 'sms', to: '+9627••••••21', template: 'order_ready', lang: 'ar' },
        response: { status: 202, message_id: 'msg_test_51c', queued: true },
      }
  }
}

const results = reactive<Partial<Record<IntegrationKey, ReturnType<typeof sample>>>>({})
function test(key: IntegrationKey) {
  if (!role.value) return
  results[key] = sample(key)
  touch(key, role.value)
}
const two = (n: number) => String(n).padStart(2, '0')
const clock = (iso: string) => {
  const d = new Date(iso)
  return `${two(d.getDate())}/${two(d.getMonth() + 1)} ${two(d.getHours())}:${two(d.getMinutes())}`
}
</script>

<template>
  <AdminPage :title="t('admin.nav.integrations')" :lede="t('admin.integrations.lede')">
    <div class="grid">
      <section v-for="i in LIST" :key="i.key" class="card" :aria-labelledby="`int-${i.key}`">
        <div class="c-head">
          <PlugZap class="size-6 shrink-0 text-lagoon-700" aria-hidden="true" />
          <div class="min-w-0">
            <h2 :id="`int-${i.key}`" class="c-title">{{ t(i.title) }}</h2>
            <p class="c-text">{{ t(i.text) }}</p>
          </div>
          <span class="mode">{{ t('admin.integrations.mode') }}</span>
        </div>
        <p class="c-meta">
          <span>{{ t('admin.integrations.endpoint') }}: <code dir="ltr">{{ i.endpoint }}</code></span>
          <span dir="auto">{{ t('admin.integrations.lastSync', { time: clock(integrationSync[i.key]) }) }}</span>
        </p>
        <button v-if="manage" type="button" class="btn-line mt-3" @click="test(i.key)">{{ t('admin.integrations.test') }}</button>

        <div v-if="i.key === 'notify'" class="outbox">
          <p class="lbl">{{ t('admin.integrations.outbox') }}</p>
          <ul v-if="outbox.length">
            <li v-for="(n, j) in outbox" :key="j">
              <span class="ch" dir="ltr">{{ n.channel.toUpperCase() }}</span>
              <span class="min-w-0">{{ noteText(n) }}</span>
              <time dir="ltr">{{ clock(n.at) }}</time>
            </li>
          </ul>
          <p v-else class="text-[13px] text-sea-800/70">{{ t('admin.integrations.outboxEmpty') }}</p>
        </div>
        <div v-if="results[i.key]" class="result" role="status">
          <p class="ok"><CheckCircle2 class="size-[18px]" aria-hidden="true" /> {{ t('admin.integrations.ok') }}</p>
          <p class="lbl">{{ t('admin.integrations.request') }}</p>
          <pre dir="ltr">{{ JSON.stringify(results[i.key]!.request, null, 2) }}</pre>
          <p class="lbl">{{ t('admin.integrations.response') }}</p>
          <pre dir="ltr">{{ JSON.stringify(results[i.key]!.response, null, 2) }}</pre>
        </div>
      </section>
    </div>
  </AdminPage>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 16px;
}
@media (width >= 80rem) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
}
.card {
  padding: 18px 20px 20px;
  border-radius: 12px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-1);
}
.c-head {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: start;
}
.c-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16.5px;
  line-height: 1.4;
}
.c-text {
  margin-top: 4px;
  font-size: 14px;
  line-height: 1.65;
  color: rgb(15 76 92 / 0.8);
}
.mode {
  padding: 2px 9px;
  border-radius: 4px;
  background: var(--color-ochre-500);
  color: var(--color-sea-900);
  font-size: 12px;
  font-weight: 700;
}
.c-meta {
  margin-top: 14px;
  display: grid;
  gap: 4px;
  font-size: 13px;
  color: rgb(15 76 92 / 0.78);
}
code {
  font-size: 12.5px;
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--color-sand-100);
}
.outbox {
  margin-top: 14px;
}
.outbox ul {
  margin-top: 6px;
  display: grid;
  gap: 6px;
}
.outbox li {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 10px;
  align-items: center;
  font-size: 13.5px;
}
.ch {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--color-sand-150);
  font-size: 11px;
  font-weight: 700;
}
.outbox time {
  font-size: 12px;
  color: rgb(15 76 92 / 0.7);
}
.result {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px dashed rgb(15 76 92 / 0.25);
}
.ok {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 14px;
  color: var(--color-lagoon-700);
}
.lbl {
  margin-top: 10px;
  font-size: 12.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.75);
}
pre {
  margin-top: 4px;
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
