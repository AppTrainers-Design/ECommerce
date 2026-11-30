/**
 * Material families, in a fixed stacking order (bottom-up). Stacks skip absent
 * materials but never reorder them.
 */
export type MaterialKey = 'wood' | 'glass' | 'plastic' | 'textile' | 'metal' | 'electronic'

export const MATERIAL_ORDER: MaterialKey[] = ['wood', 'glass', 'plastic', 'textile', 'metal', 'electronic']

export interface StrataStep {
  bg: string
  ink: string
}

/**
 * Strata are coloured by depth, never by material: one ramp drawn from the pinned
 * "Red Sea & Desert" palette, deepest at the bottom, the same ramp the market
 * departments pour in. Every layer prints its own name, so identity never rests
 * on colour, and coral stays reserved for the one live action.
 */
export const STRATA_RAMP: StrataStep[] = [
  { bg: 'var(--color-sea-950)', ink: '#FFFFFF' },
  { bg: 'var(--color-sea-800)', ink: '#FFFFFF' },
  { bg: 'var(--color-lagoon-500)', ink: '#FFFFFF' },
  { bg: 'var(--color-ochre-600)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-sand-150)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-lagoon-200)', ink: 'var(--color-sea-900)' },
]
/* Layer labels are set at >= 19px bold (large text), so every ink above clears 3:1.
   The two lightest steps alternate warm/cool, so the topmost layer never melts into
   a sand vessel head; adjacent pairs pass the CVD and normal-vision checks. */

const PICKS: Record<number, number[]> = {
  1: [1],
  2: [1, 3],
  3: [1, 2, 3],
  4: [1, 2, 3, 4],
  5: [0, 1, 2, 3, 4],
  6: [0, 1, 2, 3, 4, 5],
}

/** Ramp steps for a stack of n layers, listed bottom-up. */
export function strataSteps(n: number): StrataStep[] {
  return (PICKS[n] ?? PICKS[6]).map((i) => STRATA_RAMP[i])
}
