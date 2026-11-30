import { computed } from 'vue'
import { useVendors } from '@/stores/useAdmin'
import { ENTREPRENEURS, type Entrepreneur } from '@/data/entrepreneurs'
import { CATEGORIES, type CategoryKey } from '@/data/categories'
import type { WorkshopKey } from '@/data/workshops'

/** Where a newly approved project works from, and the photo it shows until it sends its own. */
const BY_CATEGORY: Record<CategoryKey, { workshop: WorkshopKey; image: string }> = {
  furniture: { workshop: 'wood', image: 'images/ws-wood.webp' },
  lighting: { workshop: 'wood', image: 'images/prod-hat-lamp.webp' },
  textiles: { workshop: 'textiles', image: 'images/ws-threads.webp' },
  ceramics: { workshop: 'ceramics', image: 'images/ws-clay.webp' },
  electronics: { workshop: 'electronics', image: 'images/ws-electronics.webp' },
  crafts: { workshop: 'design', image: 'images/prod-painted-tins.webp' },
}

/**
 * The public list of circular entrepreneurs: the profiled projects plus anything that applied
 * from the site, shown only once the operator has approved it in the admin panel.
 */
export function useEntrepreneurs() {
  const { statusOf, allApps } = useVendors()

  const all = computed<Entrepreneur[]>(() => {
    const profiled = ENTREPRENEURS.map((e) => e.key)
    const fromSite = allApps.value
      .filter((a) => !profiled.includes(a.key) && a.category)
      .map((a) => {
        const cat = CATEGORIES.find((c) => c.key === a.category)!
        return {
          key: a.key,
          name: a.name,
          tagline: cat.name,
          story: a.about ? [{ ar: a.about, en: a.about }] : [],
          materials: a.materials ?? [],
          workshop: BY_CATEGORY[a.category!].workshop,
          image: BY_CATEGORY[a.category!].image,
          products: [],
        }
      })
    return [...ENTREPRENEURS, ...fromSite]
  })

  const approved = computed(() => all.value.filter((e) => statusOf(e.key) === 'approved'))
  const byKey = (key: string) => approved.value.find((e) => e.key === key)
  const ofProduct = (productId: string) => approved.value.find((e) => e.products.includes(productId))

  return { approved, byKey, ofProduct }
}
