import { persisted } from './persist'

/**
 * Messages the platform sends (SMS or email) about a visitor's requests. In the demo they are
 * kept in this browser; the account shows them and the admin integrations screen lists the outbox.
 */
export interface Note {
  at: string
  channel: 'sms' | 'email'
  ref: string
  /** an i18n key under notes.* */
  key: string
  /** values for the message; `status` holds an i18n key translated when shown */
  params: Record<string, string>
}

const notes = persisted<Note[]>('notifications', [])

export function useNotifications() {
  function notify(ref: string, key: string, params: Record<string, string> = {}, channel: Note['channel'] = 'sms') {
    notes.value.push({ at: new Date().toISOString(), channel, ref, key, params })
  }
  return { notes, notify }
}
