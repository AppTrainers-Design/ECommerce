import { computed, ref } from 'vue'
import { HERO_PIECES, productById } from '@/data/products'

/** The piece standing in the home vessel; shared with the 9R line so its marker follows. */
const index = ref(0)
/** First paint shows the settled vessel; once the visitor switches pieces, strata re-pour. */
const poured = ref(false)

export function useHeroPiece() {
  const piece = computed(() => productById(HERO_PIECES[index.value])!)
  const total = HERO_PIECES.length
  const next = () => {
    poured.value = true
    index.value = (index.value + 1) % total
  }
  const prev = () => {
    poured.value = true
    index.value = (index.value - 1 + total) % total
  }
  return { index, piece, total, poured, next, prev }
}
