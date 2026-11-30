<script setup lang="ts">
import CentreHero from '@/components/home/CentreHero.vue'
import QuickServices from '@/components/home/QuickServices.vue'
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

// The official website leads; each header item has its own page, the market follows lower on the page.
</script>

<template>
  <CentreHero />
  <QuickServices />
  <AboutSection />
  <WorkshopsSection />
  <FacilitiesSection compact />
  <CircularSection />
  <ImpactSection />
  <MediaSection />
  <EventsSection />
  <MarketSection />
  <FeaturedProducts />
  <DonateSection />
</template>
