<script setup lang="ts">
/** The heading every admin screen opens with: title, one line of purpose, and its actions. */
interface Props {
  title: string
  lede?: string
}
defineProps<Props>()
</script>

<template>
  <div>
    <div class="head">
      <div class="min-w-0">
        <h1 class="title">{{ title }}</h1>
        <p v-if="lede" class="lede">{{ lede }}</p>
      </div>
      <div v-if="$slots.actions" class="actions"><slot name="actions" /></div>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px 32px;
  margin-bottom: 26px;
}
.title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.5rem, 1.25rem + 0.9vw, 2rem);
  line-height: 1.3;
}
.lede {
  margin-top: 6px;
  max-width: 70ch;
  font-size: 15px;
  line-height: 1.75;
  color: rgb(15 76 92 / 0.8);
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
