<script setup lang="ts">
import { computed } from 'vue'
import { Link2, Share2 } from 'lucide-vue-next'
import { useLocalized } from '@/composables/useLocalized'
import { useToast } from '@/stores/useToast'

/** Social sharing (RFP 3.5.6 f): the platforms' own share links, plus copy link. */
interface Props {
  title: string
}
const props = defineProps<Props>()
const { t } = useLocalized()
const { show } = useToast()

const url = computed(() => window.location.href)
const enc = encodeURIComponent
const links = computed(() => [
  { key: 'whatsapp', label: t('share.whatsapp'), href: `https://wa.me/?text=${enc(`${props.title} ${url.value}`)}` },
  { key: 'facebook', label: t('share.facebook'), href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url.value)}` },
  { key: 'x', label: 'X', href: `https://twitter.com/intent/tweet?url=${enc(url.value)}&text=${enc(props.title)}` },
])

async function copy() {
  try {
    await navigator.clipboard.writeText(url.value)
    show(t('article.copied'))
  } catch {
    /* clipboard blocked */
  }
}
</script>

<template>
  <div class="share">
    <span class="lbl">
      <Share2 class="size-4" aria-hidden="true" />
      {{ t('share.title') }}
    </span>
    <a v-for="l in links" :key="l.key" :href="l.href" target="_blank" rel="noopener noreferrer" class="chip">{{ l.label }}</a>
    <button type="button" class="chip" @click="copy">
      <Link2 class="size-4" aria-hidden="true" />
      {{ t('article.copy') }}
    </button>
  </div>
</template>

<style scoped>
.share {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.lbl {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.8);
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 36px;
  padding-inline: 12px;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.2);
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-sea-800);
  text-decoration: none;
}
.chip:hover {
  background: var(--color-sand-100);
}
</style>
