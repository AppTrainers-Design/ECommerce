import { computed } from 'vue'
import { persisted } from './persist'
import { useAudit, type Actor } from './useAudit'
import { NEWS, type NewsItem } from '@/data/news'
import type { L10n } from '@/composables/useLocalized'

export type ContentStatus = 'published' | 'draft' | 'archived'

interface Patch {
  title?: L10n
  excerpt?: L10n
  status?: ContentStatus
}

const patches = persisted<Record<string, Patch>>('content', {})
const created = persisted<NewsItem[]>('content-new', [])

/** The news and articles as the CMS sees them: edits, statuses, and items written in the admin panel. */
const items = computed(() =>
  [...created.value, ...NEWS]
    .map((n) => {
      const p = patches.value[n.id] ?? {}
      return { ...n, title: p.title ?? n.title, excerpt: p.excerpt ?? n.excerpt, status: (p.status ?? 'published') as ContentStatus }
    })
    .sort((a, b) => b.date.localeCompare(a.date)),
)

export function useContent() {
  const { log } = useAudit()
  const published = computed(() => items.value.filter((i) => i.status === 'published'))
  const byId = (id: string) => items.value.find((i) => i.id === id)

  function save(id: string, patch: Patch, by: Actor) {
    patches.value[id] = { ...patches.value[id], ...patch }
    log(by, patch.status === 'archived' ? 'contentArchive' : patch.status === 'published' ? 'contentPublish' : 'contentEdit', id)
  }
  function create(item: Omit<NewsItem, 'id'>, by: Actor) {
    const id = `n-${Date.now().toString(36)}`
    created.value.unshift({ ...item, id })
    patches.value[id] = { status: 'draft' }
    log(by, 'contentCreate', id)
    return id
  }
  return { items, published, byId, save, create }
}
