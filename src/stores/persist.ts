import { ref, watch, type Ref } from 'vue'

const PREFIX = 'ccec-demo:v1:'

/** A ref mirrored to localStorage, so the demo keeps its state across reloads (and resets cleanly). */
export function persisted<T>(key: string, initial: T): Ref<T> {
  let start = initial
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw) start = JSON.parse(raw) as T
  } catch {
    /* storage unavailable: keep the in-memory default */
  }
  const state = ref(start) as Ref<T>
  watch(
    state,
    (value) => {
      try {
        localStorage.setItem(PREFIX + key, JSON.stringify(value))
      } catch {
        /* ignore */
      }
    },
    { deep: true },
  )
  return state
}
