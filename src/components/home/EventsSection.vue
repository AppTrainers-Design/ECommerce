<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { EVENTS } from '@/data/events'

const { t, tx, date, num, locale } = useLocalized()
</script>

<template>
  <section id="events" class="events" aria-labelledby="ev-title">
    <WaveEdge :variant="0" class="section-edge text-paper" />
    <div class="container-page py-20 lg:py-24">
      <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div class="max-w-[56ch]">
          <h2 id="ev-title" class="section-title">{{ t('events.title') }}</h2>
          <p class="mt-3 text-[16.5px] leading-8 text-sea-800/80">{{ t('events.lede') }}</p>
        </div>
        <RouterLink :to="`/${locale}/training`" class="more-link">
          {{ t('events.all') }}
          <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
        </RouterLink>
      </div>

      <ol class="ev-list">
        <li v-for="e in EVENTS" :key="e.id" class="ev">
          <p class="ev-date">
            <span class="ev-day">{{ num(Number(e.date.slice(8))) }}</span>
            <span class="ev-month">{{ date(e.date, { month: 'long' }) }}</span>
            <span class="ev-weekday">{{ date(e.date, { weekday: 'long' }) }}</span>
          </p>
          <div class="min-w-0">
            <h3 class="ev-title">{{ tx(e.title) }}</h3>
            <p class="ev-meta">
              <span class="ev-type">{{ t(`events.${e.type}`) }}</span>
              <span aria-hidden="true">·</span>
              <span>{{ tx(e.place) }}</span>
              <span aria-hidden="true">·</span>
              <span dir="ltr">{{ tx(e.time) }}</span>
            </p>
          </div>
          <p class="ev-seats" :class="{ 'is-low': e.seatsLeft !== null && e.seatsLeft <= 3 }">
            {{ e.seatsLeft === null ? t('events.open') : t('events.seats', { n: e.seatsLeft }) }}
          </p>
          <RouterLink :to="{ path: `/${locale}/training`, query: { event: e.id } }" class="ev-register">{{ t('events.register') }}</RouterLink>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.events {
  position: relative;
  background: var(--color-paper);
}
.section-edge {
  position: absolute;
  inset-inline: 0;
  top: -21px;
  height: 22px;
}
.section-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.75rem, 1.3rem + 1.6vw, 2.6rem);
  line-height: 1.25;
}
.more-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding-block: 8px;
  font-weight: 600;
  font-size: 15.5px;
  color: var(--color-lagoon-700);
  text-decoration: underline;
  text-decoration-color: rgb(23 107 107 / 0.35);
}
.ev-list {
  margin-top: 40px;
  border-top: 2px solid var(--color-sea-800);
}
.ev {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
  grid-template-areas:
    'date body'
    'date foot';
  column-gap: 18px;
  row-gap: 10px;
  padding-block: 22px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
}
.ev > div {
  grid-area: body;
}
@media (width >= 48rem) {
  .ev {
    grid-template-columns: 110px minmax(0, 1fr) 150px auto;
    grid-template-areas: 'date body seats action';
    align-items: center;
    column-gap: 28px;
  }
}
.ev-date {
  grid-area: date;
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}
.ev-day {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 40px;
  line-height: 1;
}
.ev-month {
  margin-top: 4px;
  font-size: 14px;
  font-weight: 600;
}
.ev-weekday {
  font-size: 13px;
  color: rgb(15 76 92 / 0.72);
}
.ev-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.1rem, 1rem + 0.4vw, 1.3rem);
  line-height: 1.45;
}
.ev-meta {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  gap: 4px 8px;
  font-size: 14px;
  color: rgb(15 76 92 / 0.8);
}
.ev-type {
  font-weight: 600;
  color: var(--color-sea-800);
}
.ev-seats {
  font-size: 14px;
  font-weight: 600;
}
.ev-seats.is-low {
  color: var(--color-ochre-700);
}
.ev-register {
  justify-self: start;
  padding: 10px 22px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1.5px var(--color-sea-800);
  font-weight: 700;
  font-size: 15px;
  color: var(--color-sea-800);
  text-decoration: none;
  transition:
    background 0.2s,
    color 0.2s;
}
.ev-register:hover {
  background: var(--color-sea-800);
  color: #fff;
}
@media (width < 48rem) {
  .ev-seats,
  .ev-register {
    grid-column: 2;
  }
  .ev-seats {
    grid-row: 2;
  }
  .ev-register {
    grid-row: 3;
  }
}
</style>
