import { persisted } from './persist'

/** Who did it: an admin role, a customer on the public site, or a connected system. */
export type Actor = 'super' | 'operator' | 'staff' | 'vendor' | 'public' | 'system'

export interface AuditEntry {
  at: string
  actor: Actor
  /** an i18n key under admin.audit.actions */
  action: string
  target: string
  detail?: string
}

/** A few earlier entries, so the log reads like a running system on first open (synthetic). */
const SEED: AuditEntry[] = [
  { at: '2026-11-24T08:12:00', actor: 'operator', action: 'login', target: '' },
  { at: '2026-11-24T08:20:00', actor: 'operator', action: 'stock', target: 'CCEC-TR-26-0471', detail: '12' },
  { at: '2026-11-25T10:02:00', actor: 'system', action: 'rtcmsSync', target: 'RT-CMS' },
  { at: '2026-11-26T09:41:00', actor: 'super', action: 'vendorApprove', target: 'استوديو مرسى للخياطة' },
  { at: '2026-11-27T13:15:00', actor: 'system', action: 'appSync', target: 'CCEC-COL-2026-0405' },
  { at: '2026-11-28T11:30:00', actor: 'operator', action: 'orderStatus', target: 'CCEC-ORD-2026-1193', detail: 'preparing' },
]

const entries = persisted<AuditEntry[]>('audit', SEED)

export function useAudit() {
  function log(actor: Actor, action: string, target = '', detail?: string) {
    entries.value.push({ at: new Date().toISOString(), actor, action, target, detail })
  }
  return { entries, log }
}
