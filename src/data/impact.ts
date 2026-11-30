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

export const TOTAL_DIVERTED = IMPACT.divertedByMaterial.reduce((s, m) => s + m.tonnes, 0)
