<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import CentreHero from '@/components/home/CentreHero.vue'
import AboutSection from '@/components/home/AboutSection.vue'
import WorkshopsSection from '@/components/home/WorkshopsSection.vue'
import FacilitiesSection from '@/components/home/FacilitiesSection.vue'
import CircularSection from '@/components/home/CircularSection.vue'
import ImpactSection from '@/components/home/ImpactSection.vue'
import MediaSection from '@/components/home/MediaSection.vue'
import EventsSection from '@/components/home/EventsSection.vue'
import MarketSection from '@/components/home/MarketSection.vue'
import FeaturedProducts from '@/components/home/FeaturedProducts.vue'
import DonateSection from '@/components/home/DonateSection.vue'
import { spySections } from '@/composables/useSectionLink'

// The official website leads; the market follows lower on the same page.
let stopSpy: (() => void) | undefined
onMounted(() => {
  stopSpy = spySections(['top', 'about', 'workshops', 'facilities', 'circular', 'media', 'market', 'donate'])
})
onUnmounted(() => stopSpy?.())
</script>

<template>
  <CentreHero />
  <AboutSection />
  <WorkshopsSection />
  <FacilitiesSection />
  <CircularSection />
  <ImpactSection />
  <MediaSection />
  <EventsSection />
  <MarketSection />
  <FeaturedProducts />
  <DonateSection />
</template>
