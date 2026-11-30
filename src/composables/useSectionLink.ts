import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLocalized } from './useLocalized'

/** Sticky header height plus breathing room, used for every in-page jump. */
export const SECTION_OFFSET = 84

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const top = el.getBoundingClientRect().top + window.scrollY - SECTION_OFFSET
  window.scrollTo({ top, behavior: reduceMotion() ? 'auto' : 'smooth' })
}

/**
 * Links to the sections of the home page (`#/ar#about`). Plain anchors rather than
 * RouterLink, so every link on the home page is not marked as the current page.
 */
export function useSectionLink() {
  const router = useRouter()
  const route = useRoute()
  const { locale } = useLocalized()

  const target = (id: string) => ({ path: `/${locale.value}`, hash: `#${id}` })
  const href = (id: string) => router.resolve(target(id)).href

  function go(event: MouseEvent, id: string) {
    // let the browser handle new-tab and new-window clicks
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    if (route.name === 'home' && route.hash === `#${id}`) scrollToSection(id)
    else router.push(target(id))
  }

  return { href, go }
}

/** Which home section sits under the reading line; the header highlights its nav item. */
const current = ref<string | null>(null)

export function useCurrentSection() {
  return current
}

/** Watches the given section ids while the home page is mounted; returns a stop function. */
export function spySections(ids: string[]) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) current.value = e.target.id
    },
    { rootMargin: '-35% 0px -60% 0px' },
  )
  for (const id of ids) {
    const el = document.getElementById(id)
    if (el) io.observe(el)
  }
  return () => {
    io.disconnect()
    current.value = null
  }
}
