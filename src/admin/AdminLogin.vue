<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowRight, ShieldCheck } from 'lucide-vue-next'
import BrandMark from '@/components/layout/BrandMark.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { DEMO_CODE, ROLES, useAdmin, type Role } from '@/stores/useAdmin'

const { t, tx, locale } = useLocalized()
const route = useRoute()
const router = useRouter()
const { session, start, verify } = useAdmin()

const ORDER: Role[] = ['operator', 'super', 'staff', 'vendor']
const pick = ref<Role>('operator')
const step = ref<'role' | 'mfa'>(session.value.role && !session.value.verified ? 'mfa' : 'role')
const code = ref('')
const wrong = ref(false)
const codeInput = ref<HTMLInputElement | null>(null)

function enter() {
  const next = typeof route.query.next === 'string' ? route.query.next : `/${locale.value}/admin/dashboard`
  router.replace(next)
}

async function choose() {
  start(pick.value)
  if (ROLES[pick.value].mfa) {
    step.value = 'mfa'
    await nextTick()
    codeInput.value?.focus()
  } else enter()
}

function check() {
  wrong.value = !verify(code.value)
  if (!wrong.value) enter()
}
</script>

<template>
  <section class="login">
    <div class="strata" aria-hidden="true">
      <div class="s" style="--c: var(--color-sand-150)"><WaveEdge :variant="0" class="s-edge" /></div>
      <div class="s" style="--c: var(--color-ochre-500)"><WaveEdge :variant="1" class="s-edge" /></div>
      <div class="s" style="--c: var(--color-sea-800)"><WaveEdge :variant="3" class="s-edge" /></div>
    </div>
    <div class="card">
      <div class="brand">
        <BrandMark class="h-[52px] w-[40px]" />
        <div>
          <p class="font-display text-[17px] font-extrabold">{{ t('brand.name') }}</p>
          <p class="text-[13px] text-lagoon-700">{{ t('admin.title') }}</p>
        </div>
      </div>

      <form v-if="step === 'role'" class="mt-8" @submit.prevent="choose">
        <h1 class="h-sub">{{ t('admin.login.title') }}</h1>
        <p class="mt-2 text-[15px] leading-7 text-sea-800/80">{{ t('admin.login.lede') }}</p>
        <fieldset class="roles">
          <legend class="visually-hidden">{{ t('admin.users.role') }}</legend>
          <label v-for="r in ORDER" :key="r" class="f-option">
            <input v-model="pick" type="radio" name="role" :value="r" />
            <strong>{{ t(`admin.roles.${r}`) }}</strong>
            <em v-if="ROLES[r].mfa" :title="t('admin.users.mfa')"><ShieldCheck class="size-[18px] text-lagoon-700" aria-hidden="true" /></em>
            <span>{{ t(`admin.roleText.${r}`) }} · {{ tx(ROLES[r].account) }}</span>
          </label>
        </fieldset>
        <button type="submit" class="btn-coral mt-6 w-full">
          {{ t('admin.login.continue') }}
          <ArrowRight class="size-5 rtl:-scale-x-100" aria-hidden="true" />
        </button>
      </form>

      <form v-else class="mt-8" @submit.prevent="check">
        <h1 class="h-sub flex items-center gap-2">
          <ShieldCheck class="size-6 text-lagoon-700" aria-hidden="true" />
          {{ t('admin.login.mfaTitle') }}
        </h1>
        <p class="mt-2 text-[15px] leading-7 text-sea-800/80">{{ t('admin.login.mfaText') }}</p>
        <p class="hint">{{ t('admin.login.mfaHint', { code: DEMO_CODE }) }}</p>
        <div class="f-field mt-5">
          <label class="f-label" for="mfa">{{ t('admin.login.mfaLabel') }}</label>
          <input
            id="mfa"
            ref="codeInput"
            v-model="code"
            class="f-input code"
            inputmode="numeric"
            autocomplete="one-time-code"
            maxlength="6"
            dir="ltr"
            :aria-invalid="wrong"
            :aria-describedby="wrong ? 'mfa-err' : undefined"
          />
          <p v-if="wrong" id="mfa-err" class="f-err">{{ t('admin.login.mfaWrong') }}</p>
        </div>
        <button type="submit" class="btn-coral mt-5 w-full">{{ t('admin.login.verify') }}</button>
        <button type="button" class="link-more mt-3" @click="step = 'role'">{{ t('admin.login.back') }}</button>
      </form>

      <p class="note">{{ t('admin.login.note') }}</p>
    </div>
    <RouterLink :to="`/${locale}`" class="site-link">{{ t('admin.viewSite') }}</RouterLink>
  </section>
</template>

<style scoped>
.login {
  min-height: calc(100vh - 32px);
  display: grid;
  place-items: center;
  align-content: center;
  padding: 40px 16px 64px;
  position: relative;
  overflow: hidden;
  background: var(--color-sand-50);
}
.strata {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: 36%;
  display: flex;
  flex-direction: column;
}
.s {
  position: relative;
  flex: 1;
  background: var(--c);
}
.s-edge {
  position: absolute;
  inset-inline: 0;
  top: -15px;
  height: 16px;
  color: var(--c);
}
.card,
.site-link {
  position: relative;
  z-index: 1;
}
.site-link {
  margin-top: 20px;
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--color-paper);
  font-size: 14.5px;
  font-weight: 600;
  color: var(--color-sea-800);
  text-decoration: none;
}
.site-link:hover {
  text-decoration: underline;
}
.card {
  width: min(520px, 100%);
  padding: 30px 28px;
  border-radius: 18px;
  background: var(--color-paper);
  box-shadow:
    0 0 0 1px rgb(15 76 92 / 0.08),
    var(--shadow-depth-4);
}
.brand {
  display: flex;
  align-items: center;
  gap: 14px;
}
.roles {
  margin-top: 18px;
  display: grid;
  gap: 10px;
  border: 0;
  padding: 0;
}
.hint {
  margin-top: 12px;
  display: inline-block;
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--color-sand-100);
  font-size: 14px;
  font-weight: 700;
}
.code {
  font-size: 22px;
  letter-spacing: 0.3em;
  text-align: center;
}
.note {
  margin-top: 22px;
  padding-top: 16px;
  border-top: 1px solid rgb(15 76 92 / 0.1);
  font-size: 12.5px;
  line-height: 1.7;
  color: rgb(15 76 92 / 0.72);
}
</style>
