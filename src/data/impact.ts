import type { MaterialKey } from './materials'

/**
 * Sample RT-CMS indicators (synthetic, labelled as such in the UI).
 * The platform only presents RT-CMS results; it never calculates them.
 */
export const IMPACT = {
  divertedByMaterial: [
    { key: 'wood', tonnes: 6.1 },
    { key: 'glass', tonnes: 2.9 },
    { key: 'plastic', tonnes: 1.9 },
    { key: 'textile', tonnes: 3.8 },
    { key: 'metal', tonnes: 2.2 },
    { key: 'electronic', tonnes: 1.5 },
  ] as { key: MaterialKey; tonnes: number }[],
  co2eAvoidedTonnes: 41.2,
  piecesMade: 1284,
}

/** Monthly diverted tonnes reported by RT-CMS since the Centre opened (sample; sums to the total). */
export const MONTHLY_DIVERTED = [
  { month: '2026-06', tonnes: 2.1 },
  { month: '2026-07', tonnes: 2.6 },
  { month: '2026-08', tonnes: 3.0 },
  { month: '2026-09', tonnes: 3.3 },
  { month: '2026-10', tonnes: 3.6 },
  { month: '2026-11', tonnes: 3.8 },
]

/** Pieces made per workshop (sample; sums to IMPACT.piecesMade). */
export const PIECES_BY_WORKSHOP = [
  { key: 'wood', pieces: 412 },
  { key: 'textiles', pieces: 318 },
  { key: 'ceramics', pieces: 221 },
  { key: 'electronics', pieces: 129 },
  { key: 'metal', pieces: 96 },
  { key: 'plastics', pieces: 61 },
  { key: 'design', pieces: 47 },
] as const

/** Collection requests handled to date (sample baseline). */
export const COLLECTIONS_HANDLED = 412

export const TOTAL_DIVERTED = IMPACT.divertedByMaterial.reduce((s, m) => s + m.tonnes, 0)
