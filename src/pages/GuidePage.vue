<script setup lang="ts">
import { ArrowRight, RotateCcw } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import StatusChip from '@/admin/StatusChip.vue'
import { useLocalized, type L10n } from '@/composables/useLocalized'

/**
 * The evaluator's map: a suggested tour, and every functional requirement in RFP Annex 1-A
 * (F01–F25) with the screen that demonstrates it and how (working, simulated, or delivered
 * in the live implementation).
 */
const { t, tx, locale } = useLocalized()

type Mode = 'shown' | 'simulated' | 'live'
interface Req {
  ref: string
  name: L10n
  where: { label: L10n; to: string }[]
  mode: Mode
}

const R = (ar: string, en: string): L10n => ({ ar, en })
const REQS: Req[] = [
  { ref: 'F01', name: R('موقع ثنائي اللغة (RTL/LTR)', 'Bilingual website (RTL/LTR)'), where: [{ label: R('زر EN / ع في الترويسة', 'EN / ع switch in the header'), to: '' }], mode: 'shown' },
  { ref: 'F02', name: R('واجهات متجاوبة', 'Responsive interfaces'), where: [{ label: R('كل الصفحات: كمبيوتر وتابلت وموبايل', 'Every page: desktop, tablet, mobile'), to: '' }], mode: 'shown' },
  { ref: 'F03', name: R('إدارة المحتوى (CMS)', 'Content management (CMS)'), where: [{ label: R('لوحة الإدارة ← المحتوى', 'Admin ← Content'), to: 'admin/content' }], mode: 'shown' },
  { ref: 'F04', name: R('كتالوج المنتجات', 'Product catalogue'), where: [{ label: R('السوق', 'Market'), to: 'market' }, { label: R('صفحة منتج', 'A product page'), to: 'product/p-tote' }], mode: 'shown' },
  { ref: 'F05', name: R('إدارة المخزون والقطع الفريدة', 'Inventory and unique items'), where: [{ label: R('لوحة الإدارة ← المنتجات', 'Admin ← Products'), to: 'admin/products' }], mode: 'shown' },
  { ref: 'F06', name: R('السلة والشراء كضيف أو بحساب', 'Cart, guest and account checkout'), where: [{ label: R('السلة', 'Cart'), to: 'cart' }, { label: R('حسابي', 'My account'), to: 'account' }], mode: 'shown' },
  { ref: 'F07', name: R('الدفع: بوابة وتحويل ونقداً', 'Payment: gateway, transfer, cash'), where: [{ label: R('إتمام الطلب ← بوابة الدفع', 'Checkout ← payment gateway'), to: 'checkout' }], mode: 'simulated' },
  { ref: 'F08', name: R('إدارة الطلبات والتتبّع والإلغاء والإرجاع', 'Orders, tracking, cancellation, returns'), where: [{ label: R('تتبّع طلب', 'Track a request'), to: 'track' }, { label: R('لوحة الإدارة ← الطلبات', 'Admin ← Orders'), to: 'admin/orders' }], mode: 'shown' },
  { ref: 'F09', name: R('إدارة البائعين المعتمدين', 'Approved vendor management'), where: [{ label: R('قدّم مشروعك', 'Apply'), to: 'innovation' }, { label: R('لوحة الإدارة ← البائعون', 'Admin ← Vendors'), to: 'admin/vendors' }], mode: 'shown' },
  { ref: 'F10', name: R('الاستلام من المركز والتوصيل', 'Pickup and delivery'), where: [{ label: R('إتمام الطلب', 'Checkout'), to: 'checkout' }], mode: 'shown' },
  { ref: 'F11', name: R('التدريب والفعاليات والحجز', 'Training, events and bookings'), where: [{ label: R('التدريب والفعاليات', 'Training & events'), to: 'training' }, { label: R('حجز المرافق', 'Facility booking'), to: 'facilities' }], mode: 'shown' },
  { ref: 'F12', name: R('طلبات التبرّع والجمع وتتبّعها', 'Donation and collection requests'), where: [{ label: R('تبرّع واجمع', 'Donate & collect'), to: 'donate' }], mode: 'shown' },
  { ref: 'F13', name: R('الريادة والاحتضان والملفات', 'Entrepreneurship and profiles'), where: [{ label: R('الابتكار والريادة', 'Innovation'), to: 'innovation' }, { label: R('روّاد الدائرية', 'Entrepreneurs'), to: 'entrepreneurs' }], mode: 'shown' },
  { ref: 'F14', name: R('تتبّع المنتج برمز QR', 'QR product traceability'), where: [{ label: R('صفحة منتج ← رمز QR', 'Product page ← QR code'), to: 'product/p-hat-lamp' }, { label: R('سجلّ التتبّع', 'Trace record'), to: 'trace/CCEC-TR-26-0412' }], mode: 'shown' },
  { ref: 'F15', name: R('المؤشرات البيئية المعتمدة', 'Verified environmental indicators'), where: [{ label: R('أثرنا', 'Our impact'), to: 'impact' }], mode: 'simulated' },
  { ref: 'F16', name: R('التكامل مع تطبيق الجمع', 'Collection App integration'), where: [{ label: R('لوحة الإدارة ← التكاملات', 'Admin ← Integrations'), to: 'admin/integrations' }], mode: 'simulated' },
  { ref: 'F17', name: R('التكامل مع RT-CMS', 'RT-CMS integration'), where: [{ label: R('لوحة الإدارة ← التكاملات', 'Admin ← Integrations'), to: 'admin/integrations' }], mode: 'simulated' },
  { ref: 'F18', name: R('الإدارة حسب الأدوار', 'Role-based administration'), where: [{ label: R('لوحة الإدارة (أربعة أدوار)', 'Admin panel (four roles)'), to: 'admin' }], mode: 'shown' },
  { ref: 'F19', name: R('التقارير والتحليلات', 'Reporting and analytics'), where: [{ label: R('لوحة الإدارة ← التقارير', 'Admin ← Reports'), to: 'admin/reports' }], mode: 'shown' },
  { ref: 'F20', name: R('تحسين الظهور في محركات البحث والتحليلات', 'SEO and analytics'), where: [{ label: R('عناوين ووصف لكل صفحة، وموافقة التحليلات', 'Per-page titles and descriptions, analytics consent'), to: 'privacy' }], mode: 'live' },
  { ref: 'F21', name: R('الإشعارات الآلية', 'Automated notifications'), where: [{ label: R('حسابي ← الإشعارات', 'My account ← Notifications'), to: 'account' }, { label: R('صندوق الرسائل المرسلة', 'Sent messages outbox'), to: 'admin/integrations' }], mode: 'simulated' },
  { ref: 'F22', name: R('الأمن السيبراني', 'Cybersecurity'), where: [{ label: R('تحقق ثنائي وسجل تدقيق', 'Two-step verification and audit log'), to: 'admin/audit' }], mode: 'live' },
  { ref: 'F23', name: R('إدارة البيانات والتصدير', 'Data management and export'), where: [{ label: R('تصدير التقارير CSV', 'CSV report export'), to: 'admin/reports' }], mode: 'live' },
  { ref: 'F24', name: R('استضافة في الأردن ونطاق .jo', 'Hosting in Jordan, .jo domain'), where: [], mode: 'live' },
  { ref: 'F25', name: R('إمكانية الوصول والأداء', 'Accessibility and performance'), where: [{ label: R('لوحة المفاتيح والتباين والحركة المخفّفة في كل الصفحات', 'Keyboard, contrast and reduced motion on every page'), to: '' }], mode: 'live' },
]

const TOUR: { title: L10n; to: string }[] = [
  { title: R('الرئيسية: المركز وورشه السبع', 'Home: the Centre and its seven workshops'), to: '' },
  { title: R('قطعة فريدة ورمز QR يفتح سجلّها', 'A one-of-a-kind piece and its QR record'), to: 'product/p-hat-lamp' },
  { title: R('الشراء والدفع عبر البوابة المحاكاة', 'Checkout with the simulated gateway'), to: 'market' },
  { title: R('طلب جمع موادّ ومتابعة حالته', 'A collection request and its status'), to: 'donate' },
  { title: R('التسجيل في فعالية وحجز قاعة', 'Event registration and room booking'), to: 'training' },
  { title: R('تقديم مشروع لبرنامج الاحتضان', 'Applying to the incubation programme'), to: 'innovation' },
  { title: R('لوحة الإدارة بأدوارها الأربعة', 'The admin panel and its four roles'), to: 'admin' },
  { title: R('التكاملات والتقارير وسجل التدقيق', 'Integrations, reports and the audit log'), to: 'admin/integrations' },
]

const ROLES: { name: L10n; where: L10n }[] = [
  { name: R('المشرف العام (سلطة العقبة)', 'ASEZA super administrator'), where: R('لوحة الإدارة: دور «مشرف عام»', 'Admin: the “super admin” role') },
  { name: R('مشغّل المركز', 'CCEC operator administrator'), where: R('لوحة الإدارة: دور «مشغّل المركز»', 'Admin: the “Centre operator” role') },
  { name: R('موظّف مخوّل', 'Authorized CCEC staff'), where: R('لوحة الإدارة: دور «موظّف مخوّل»', 'Admin: the “authorized staff” role') },
  { name: R('بائع معتمد', 'Approved vendor'), where: R('لوحة الإدارة: دور «بائع معتمد»', 'Admin: the “approved vendor” role') },
  { name: R('عميل مسجّل', 'Registered customer'), where: R('حسابي: الدخول برقم الهاتف', 'My account: phone sign-in') },
  { name: R('زائر', 'Public visitor'), where: R('كل صفحات الموقع العامة', 'Every public page') },
]

const tone = (m: Mode) => (m === 'shown' ? 'ready' : m === 'simulated' ? 'progress' : 'done')
const link = (to: string) => `/${locale.value}${to ? `/${to}` : ''}`

function reset() {
  if (!window.confirm(t('guidePage.resetConfirm'))) return
  Object.keys(localStorage)
    .filter((k) => k.startsWith('ccec-demo:'))
    .forEach((k) => localStorage.removeItem(k))
  window.location.reload()
}
</script>

<template>
  <PageHero :title="t('guidePage.title')" :lede="t('guidePage.lede')" />

  <section class="band bg-sand-100" aria-labelledby="tour-title">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page py-16 lg:py-20">
      <h2 id="tour-title" class="h-section">{{ t('guidePage.tour') }}</h2>
      <ol class="tour">
        <li v-for="(s, i) in TOUR" :key="i">
          <RouterLink :to="link(s.to)" class="step">
            <span class="n" aria-hidden="true">{{ i + 1 }}</span>
            <span>{{ tx(s.title) }}</span>
            <ArrowRight class="ms-auto size-[18px] shrink-0 rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
        </li>
      </ol>
      <p class="mt-5 text-[14px] text-sea-800/80">{{ t('guidePage.codes') }}</p>
    </div>
  </section>

  <section class="band bg-paper" aria-labelledby="matrix-title">
    <WaveEdge :variant="2" class="band-edge text-paper" />
    <div class="container-page py-16 lg:py-20">
      <h2 id="matrix-title" class="h-section">{{ t('guidePage.matrix') }}</h2>
      <p class="mt-3 max-w-[70ch] text-[15.5px] leading-8 text-sea-800/85">{{ t('guidePage.matrixLede') }}</p>
      <p class="legend">
        <StatusChip tone="ready" :label="t('guidePage.shown')" /> {{ t('guidePage.shownText') }}
        <StatusChip tone="progress" :label="t('guidePage.simulated')" /> {{ t('guidePage.simulatedText') }}
        <StatusChip tone="done" :label="t('guidePage.live')" /> {{ t('guidePage.liveText') }}
      </p>
      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">{{ t('guidePage.ref') }}</th>
              <th scope="col">{{ t('guidePage.requirement') }}</th>
              <th scope="col">{{ t('guidePage.where') }}</th>
              <th scope="col">{{ t('guidePage.mode') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in REQS" :key="r.ref">
              <th scope="row" dir="ltr">{{ r.ref }}</th>
              <td class="font-semibold">{{ tx(r.name) }}</td>
              <td>
                <span v-for="(w, i) in r.where" :key="i" class="where">
                  <RouterLink v-if="w.to" :to="link(w.to)">{{ tx(w.label) }}</RouterLink>
                  <template v-else>{{ tx(w.label) }}</template>
                </span>
                <span v-if="!r.where.length" class="text-sea-800/70">{{ t('guidePage.liveOnly') }}</span>
              </td>
              <td><StatusChip :tone="tone(r.mode)" :label="t(`guidePage.${r.mode}`)" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="band bg-sand-200" aria-labelledby="roles-title">
    <WaveEdge :variant="4" class="band-edge text-sand-200" />
    <div class="container-page pt-16 pb-24 lg:pt-20 lg:pb-28">
      <h2 id="roles-title" class="h-section">{{ t('guidePage.roles') }}</h2>
      <ul class="roles">
        <li v-for="r in ROLES" :key="r.name.en">
          <b>{{ tx(r.name) }}</b>
          <span>{{ tx(r.where) }}</span>
        </li>
      </ul>
      <div class="reset panel">
        <div>
          <h3 class="h-sub">{{ t('guidePage.resetTitle') }}</h3>
          <p class="mt-1 text-[14.5px] text-sea-800/80">{{ t('guidePage.resetText') }}</p>
        </div>
        <button type="button" class="btn-line" @click="reset">
          <RotateCcw class="size-[18px]" aria-hidden="true" />
          {{ t('guidePage.reset') }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tour {
  margin-top: 24px;
  display: grid;
  gap: 10px;
}
@media (width >= 64rem) {
  .tour {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px 24px;
  }
}
.step {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 10px;
  background: var(--color-paper);
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.08);
  color: var(--color-sea-800);
  font-weight: 600;
  text-decoration: none;
}
.step:hover {
  box-shadow: 0 0 0 1.5px var(--color-sea-800);
}
.n {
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
.legend {
  margin-top: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  font-size: 13.5px;
  color: rgb(15 76 92 / 0.8);
}
.scroll {
  margin-top: 18px;
  overflow-x: auto;
  border-radius: 12px;
  box-shadow: 0 0 0 1px rgb(15 76 92 / 0.1);
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
  background: var(--color-paper);
}
th,
td {
  padding: 11px 14px;
  text-align: start;
  vertical-align: top;
  border-bottom: 1px solid rgb(15 76 92 / 0.08);
}
thead th {
  font-size: 12.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.72);
  background: var(--color-sand-50);
  white-space: nowrap;
}
tbody th {
  font-weight: 700;
  white-space: nowrap;
}
.where {
  display: block;
}
.where a {
  color: var(--color-lagoon-700);
  font-weight: 600;
}
.roles {
  margin-top: 20px;
  display: grid;
  gap: 10px;
}
@media (width >= 48rem) {
  .roles {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.roles li {
  display: grid;
  gap: 2px;
  padding: 14px 16px;
  border-radius: 10px;
  background: var(--color-paper);
}
.roles span {
  font-size: 14px;
  color: rgb(15 76 92 / 0.8);
}
.reset {
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
}
</style>
