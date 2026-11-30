<script setup lang="ts">
/** Status as a label on a tint; the word carries the meaning, the tint only groups it. */
interface Props {
  tone: 'new' | 'progress' | 'ready' | 'done' | 'warn' | 'off'
  label: string
}
defineProps<Props>()
</script>

<template>
  <span class="chip" :class="`is-${tone}`">{{ label }}</span>
</template>

<style scoped>
.chip {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 4px;
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
}
.is-new {
  background: var(--color-sea-800);
  color: #fff;
}
.is-progress {
  background: var(--color-lagoon-200);
  color: var(--color-sea-900);
}
.is-ready {
  background: var(--color-lagoon-600);
  color: #fff;
}
.is-done {
  background: var(--color-sand-200);
  color: var(--color-sea-900);
}
.is-warn {
  background: var(--color-ochre-500);
  color: var(--color-sea-900);
}
.is-off {
  background: transparent;
  color: rgb(15 76 92 / 0.75);
  box-shadow: inset 0 0 0 1px rgb(15 76 92 / 0.25);
}
</style>
