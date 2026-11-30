<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import NewsCard from '@/components/ui/NewsCard.vue'
import { useLocalized } from '@/composables/useLocalized'
import { useContent } from '@/stores/useContent'
import { EVENTS } from '@/data/events'

/** Latest activities on the home page: the newest story, two more, and the next three events. */
const { t, tx, date, num, locale } = useLocalized()
const { published } = useContent()
const lead = computed(() => published.value[0])
const more = computed(() => published.value.slice(1, 3))
const upcoming = EVENTS.slice(0, 3)
</script>

<template>
  <section id="media" class="ne" aria-labelledby="ne-title">
    <WaveEdge :variant="0" class="band-edge text-sand-100" />
    <div class="container-page py-20 lg:py-24">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 id="ne-title" class="h-section">{{ t('home.newsTitle') }}</h2>
        <div class="flex flex-wrap gap-x-6 gap-y-2">
          <RouterLink :to="`/${locale}/media`" class="link-more">{{ t('media.allNews') }}</RouterLink>
          <RouterLink :to="`/${locale}/training`" class="link-more">{{ t('events.all') }}</RouterLink>
        </div>
      </div>

      <div class="grid3">
        <NewsCard v-if="lead" :item="lead" />

        <ul class="more">
          <li v-for="n in more" :key="n.id">
            <RouterLink :to="`/${locale}/media/${n.id}`" class="item">
              <img :src="n.image" alt="" :style="{ objectPosition: n.imagePosition }" loading="lazy" />
              <span class="min-w-0">
                <small>{{ t(`media.${n.kind}`) }} · {{ date(n.date, { day: 'numeric', month: 'long' }) }}</small>
                <b>{{ tx(n.title) }}</b>
              </span>
            </RouterLink>
          </li>
        </ul>

        <div>
          <h3 class="h-sub">{{ t('home.upcoming') }}</h3>
          <ol class="events">
            <li v-for="e in upcoming" :key="e.id">
              <span class="day">{{ num(Number(e.date.slice(8))) }}<small>{{ date(e.date, { month: 'short' }) }}</small></span>
              <span class="min-w-0">
                <b>{{ tx(e.title) }}</b>
                <small>{{ t(`events.${e.type}`) }} · <span dir="ltr">{{ tx(e.time) }}</span></small>
              </span>
              <RouterLink :to="{ path: `/${locale}/training`, query: { event: e.id } }" class="reg" :aria-label="`${t('events.register')}: ${tx(e.title)}`">
                <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
              </RouterLink>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ne {
  position: relative;
  background: var(--color-sand-100);
}
.grid3 {
  margin-top: 36px;
  display: grid;
  gap: 32px;
}
@media (width >= 64rem) {
  .grid3 {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1fr);
    gap: 40px;
    align-items: start;
  }
}
.more {
  border-top: 2px solid var(--color-sea-800);
}
.item {
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 14px;
  align-items: start;
  padding-block: 16px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
  color: var(--color-sea-800);
  text-decoration: none;
}
.item img {
  width: 88px;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
}
.item small {
  display: block;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.item b {
  display: block;
  margin-top: 4px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16px;
  line-height: 1.5;
}
.item:hover b {
  text-decoration: underline;
  text-decoration-color: var(--color-sand-400);
}
.events {
  margin-top: 12px;
  border-top: 2px solid var(--color-sea-800);
}
.events li {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding-block: 14px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
}
.day {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 26px;
  line-height: 1.05;
}
.day small {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 600;
}
.events b {
  display: block;
  font-weight: 700;
  font-size: 15px;
  line-height: 1.5;
}
.events small {
  font-size: 13px;
  color: rgb(15 76 92 / 0.78);
}
.reg {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.25);
  color: var(--color-sea-800);
}
.reg:hover {
  background: var(--color-sea-800);
  color: #fff;
}
</style>
