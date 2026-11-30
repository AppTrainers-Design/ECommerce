<script setup lang="ts">
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import BookingForm from '@/components/ui/BookingForm.vue'
import FacilitiesSection from '@/components/home/FacilitiesSection.vue'
import { useLocalized } from '@/composables/useLocalized'

const { t } = useLocalized()
const POINTS = [1, 2, 3]
</script>

<template>
  <PageHero :title="t('facilities.title')" :lede="t('facilities.lede')" image="images/fac-showroom.webp" />

  <FacilitiesSection :show-head="false" />

  <section id="booking" class="band bg-sand-100" aria-labelledby="book-title">
    <WaveEdge :variant="4" class="band-edge text-sand-100" />
    <div class="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:py-24">
      <div>
        <h2 id="book-title" class="h-section">{{ t('facilitiesPage.bookTitle') }}</h2>
        <p class="mt-4 max-w-[52ch] text-[17px] leading-8 text-sea-800/85">{{ t('facilitiesPage.bookLede') }}</p>
        <img :src="'images/ev-craft-table.webp'" alt="" class="book-img" loading="lazy" />
      </div>
      <BookingForm />
    </div>
  </section>

  <section id="sccp" class="band sccp" aria-labelledby="sccp-title">
    <WaveEdge :variant="2" class="band-edge text-sea-900" />
    <div class="container-page grid gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center lg:gap-20 lg:py-24">
      <div>
        <h2 id="sccp-title" class="h-section text-white">{{ t('facilitiesPage.sccpTitle') }}</h2>
        <p class="mt-4 max-w-[60ch] text-[16.5px] leading-8 text-sand-200">{{ t('facilitiesPage.sccpLede') }}</p>
        <p class="mt-3 max-w-[60ch] text-[15px] leading-7 text-sand-200"><b class="text-white">{{ t('facilitiesPage.futureTitle') }}</b> {{ t('facilitiesPage.future') }}</p>
        <ol class="points">
          <li v-for="n in POINTS" :key="n">
            <span class="pt-n" aria-hidden="true">{{ n }}</span>
            <div>
              <strong>{{ t('facilitiesPage.point', { n }) }} · {{ t(`facilitiesPage.area${n}`) }}</strong>
              <span class="pt-meta">{{ t('facilitiesPage.accepts') }}</span>
            </div>
            <span class="pt-status">{{ t('facilities.planned') }}</span>
          </li>
        </ol>
      </div>
      <img :src="'images/fac-collection-point.webp'" alt="" class="sccp-img" loading="lazy" />
    </div>
  </section>
</template>

<style scoped>
.book-img {
  margin-top: 32px;
  width: 100%;
  max-width: 420px;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 999px 999px 16px 16px;
  box-shadow: var(--shadow-depth-2);
}
@media (width < 64rem) {
  .book-img {
    display: none;
  }
}
.sccp {
  background: var(--color-sea-900);
  color: var(--color-sand-100);
}
.points {
  margin-top: 30px;
  border-top: 1px solid rgb(255 255 255 / 0.16);
}
.points li {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding-block: 16px;
  border-bottom: 1px solid rgb(255 255 255 / 0.16);
}
.pt-n {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-sand-150);
  color: var(--color-sea-900);
  font-weight: 700;
}
.points strong {
  display: block;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 17px;
  color: #fff;
}
.pt-meta {
  font-size: 14px;
  color: var(--color-sand-200);
}
.pt-status {
  padding: 3px 10px;
  border-radius: 4px;
  background: var(--color-ochre-500);
  color: var(--color-sea-900);
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
}
.sccp-img {
  width: 100%;
  max-width: 340px;
  aspect-ratio: 340 / 400;
  object-fit: cover;
  border-radius: 999px 999px 18px 18px;
  box-shadow: 0 0 0 6px rgb(255 255 255 / 0.06), var(--shadow-depth-4);
}
@media (width < 64rem) {
  .sccp-img {
    aspect-ratio: 4 / 3;
  }
}
</style>
