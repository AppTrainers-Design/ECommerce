<script setup lang="ts">
import { ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'

/** A record's detail panel, sliding from the inline end; a native dialog keeps focus inside. */
interface Props {
  open: boolean
  title: string
}
const props = defineProps<Props>()
const emit = defineEmits<{ close: [] }>()
const { t } = useLocalized()

const dialog = ref<HTMLDialogElement | null>(null)
watch(
  () => props.open,
  (v) => {
    if (v && !dialog.value?.open) dialog.value?.showModal()
    if (!v && dialog.value?.open) dialog.value.close()
  },
)
function onClick(e: MouseEvent) {
  if (e.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog ref="dialog" class="drawer" :aria-label="title" @close="emit('close')" @click="onClick">
    <div class="panel-in">
      <header class="d-head">
        <h2 class="d-title">{{ title }}</h2>
        <button type="button" class="d-x" :aria-label="t('media.close')" @click="emit('close')">
          <X class="size-5" aria-hidden="true" />
        </button>
      </header>
      <div class="d-body"><slot /></div>
      <footer v-if="$slots.footer" class="d-foot"><slot name="footer" /></footer>
    </div>
  </dialog>
</template>

<style scoped>
.drawer {
  margin: 0;
  margin-inline-start: auto;
  width: min(520px, 100vw);
  max-width: none;
  height: 100dvh;
  max-height: none;
  padding: 0;
  border: 0;
  background: var(--color-paper);
  color: var(--color-sea-800);
  box-shadow: var(--shadow-depth-4);
}
.drawer::backdrop {
  background: rgb(5 30 37 / 0.45);
}
.drawer[open] {
  animation: slide 0.35s var(--ease-pour);
}
@keyframes slide {
  from {
    transform: translateX(var(--from, 40px));
    opacity: 0;
  }
}
.drawer:dir(rtl) {
  --from: -40px;
}
.panel-in {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.d-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 22px;
  border-bottom: 1px solid rgb(15 76 92 / 0.1);
}
.d-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 19px;
  line-height: 1.4;
}
.d-x {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
}
.d-x:hover {
  background: var(--color-sand-100);
}
.d-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 22px 28px;
}
.d-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 16px 22px;
  border-top: 1px solid rgb(15 76 92 / 0.1);
  background: var(--color-sand-50);
}
</style>
