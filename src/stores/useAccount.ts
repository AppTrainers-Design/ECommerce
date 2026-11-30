import { computed } from 'vue'
import { persisted } from './persist'
import { useAudit } from './useAudit'

/** The code shown on the demo's sign-in step. */
export const ACCOUNT_CODE = '270419'

export interface Profile {
  name: string
  phone: string
  email: string
  area: number
}

interface AccountState {
  signedIn: boolean
  profile: Profile
}

const state = persisted<AccountState>('account', { signedIn: false, profile: { name: '', phone: '', email: '', area: 0 } })

/** A customer account kept in this browser: phone sign-in, a profile that pre-fills the forms. */
export function useAccount() {
  const signedIn = computed(() => state.value.signedIn)
  const profile = computed(() => state.value.profile)

  function signIn(phone: string, code: string) {
    if (code.replace(/\s/g, '') !== ACCOUNT_CODE) return false
    state.value.signedIn = true
    state.value.profile.phone = phone
    useAudit().log('public', 'customerLogin', phone.slice(0, 3) + '••••' + phone.slice(-2))
    return true
  }
  function signOut() {
    state.value.signedIn = false
  }
  function save(p: Profile) {
    state.value.profile = { ...p }
  }
  return { signedIn, profile, signIn, signOut, save }
}
