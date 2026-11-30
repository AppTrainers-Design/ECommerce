import { ref } from 'vue'
import type { WorkshopKey } from '@/data/workshops'

/** The workshop highlighted in the Workshops section; the hero vessel can hand one over. */
const active = ref<WorkshopKey>('wood')

export function useActiveWorkshop() {
  return { active }
}
