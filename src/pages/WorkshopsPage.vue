<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import PageHero from '@/components/ui/PageHero.vue'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { scrollToSection, spySections, useCurrentSection } from '@/composables/useSectionLink'
import { WORKSHOPS, WORKSHOP_STRATA } from '@/data/workshops'
import { rByKey } from '@/data/rs'

const { t, tx, locale } = useLocalized()

// The index follows the reader down the page.
const current = useCurrentSection()
let stop: (() => void) | undefined
onMounted(() => (stop = spySections(WORKSHOPS.map((w) => `ws-${w.key}`))))
onUnmounted(() => stop?.())
</script>

<template>
  <PageHero :title="t('workshopsPage.indexTitle')" :lede="t('workshopsPage.lede')" image="images/ws-carving.webp" />

  <section class="band bg-sand-100">
    <WaveEdge :variant="1" class="band-edge text-sand-100" />
    <div class="container-page layout py-20 lg:py-24">
      <nav class="index" :aria-label="t('workshopsPage.indexTitle')">
        <ol>
          <li v-for="(w, i) in WORKSHOPS" :key="w.key">
            <a
              :href="`#ws-${w.key}`"
              class="index-link"
              :class="{ 'is-on': current === `ws-${w.key}` }"
              @click.prevent="scrollToSection(`ws-${w.key}`)"
            >
              <span class="swatch" :style="{ background: WORKSHOP_STRATA[i].bg }" aria-hidden="true" />
              {{ tx(w.name) }}
            </a>
          </li>
        </ol>
      </nav>

      <div class="articles">
        <article v-for="(w, i) in WORKSHOPS" :id="`ws-${w.key}`" :key="w.key" class="ws" :aria-labelledby="`ws-${w.key}-name`">
          <div class="ws-media">
            <img :src="w.image" alt="" loading="lazy" />
            <span class="ws-strata" :style="{ background: WORKSHOP_STRATA[i].bg }" aria-hidden="true" />
          </div>
          <div class="min-w-0">
            <h2 :id="`ws-${w.key}-name`" class="ws-name">{{ tx(w.name) }}</h2>
            <p class="ws-desc">{{ tx(w.desc) }}</p>

            <dl class="ws-dl">
              <div>
                <dt>{{ t('workshopsPage.takes') }}</dt>
                <dd>{{ tx(w.takes) }}</dd>
              </div>
              <div>
                <dt>{{ t('workshopsPage.makes') }}</dt>
                <dd>{{ tx(w.makes) }}</dd>
              </div>
              <div>
                <dt>{{ t('workshopsPage.equipment') }}</dt>
                <dd>
                  <ul class="ws-equip">
                    <li v-for="e in w.equipment" :key="e.en">{{ tx(e) }}</li>
                  </ul>
                </dd>
              </div>
              <div>
                <dt>{{ t('workshopsPage.strategies') }}</dt>
                <dd class="ws-rs">
                  <span v-for="r in w.rs" :key="r" class="r-chip">
                    <span lang="en">{{ rByKey(r).code }}</span>
                    {{ tx(rByKey(r).name) }}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{{ t('workshopsPage.course') }}</dt>
                <dd>
                  {{ tx(w.course) }}
                  <RouterLink :to="`/${locale}/training`" class="ms-2 font-semibold text-lagoon-700 underline">
                    {{ t('workshopsPage.register') }}
                  </RouterLink>
                </dd>
              </div>
            </dl>

            <RouterLink :to="`/${locale}/workshops/${w.key}`" class="btn-line mt-5 me-4">{{ t('workshopPage.open') }}</RouterLink>
            <RouterLink :to="{ path: `/${locale}/market`, query: { ws: w.key } }" class="link-more mt-5">
              {{ t('workshopsPage.shop') }} · {{ t('workshops.products', { n: w.products }) }}
              <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
            </RouterLink>
          </div>
        </article>
        <p class="text-[13px] text-sea-800/75">{{ t('workshops.indicative') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout {
  display: grid;
  gap: 32px;
}
@media (width >= 64rem) {
  .layout {
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 72px;
  }
}
.index ol {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 6px;
  scrollbar-width: none;
}
@media (width >= 64rem) {
  .index {
    position: sticky;
    top: 104px;
    align-self: start;
  }
  .index ol {
    flex-direction: column;
    gap: 2px;
    overflow: visible;
    border-inline-start: 2px solid rgb(15 76 92 / 0.14);
  }
}
.index-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border-radius: 999px;
  white-space: nowrap;
  font-size: 15px;
  font-weight: 600;
  color: var(--color-sea-800);
  text-decoration: none;
  background: var(--color-paper);
  box-shadow: inset 0 0 0 1px rgb(15 76 92 / 0.14);
  transition:
    background 0.2s,
    color 0.2s;
}
@media (width >= 64rem) {
  .index-link {
    margin-inline-start: -2px;
    padding: 10px 16px;
    border-radius: 0;
    background: none;
    box-shadow: none;
    border-inline-start: 2px solid transparent;
    white-space: normal;
  }
  .index-link.is-on {
    border-inline-start-color: var(--color-sea-800);
    background: rgb(251 248 243 / 0.7);
  }
}
.index-link:hover {
  color: var(--color-lagoon-700);
}
.swatch {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  border-radius: 4px;
  box-shadow: inset 0 0 0 1px rgb(15 76 92 / 0.2);
}

.articles {
  display: grid;
  gap: 56px;
}
.ws {
  display: grid;
  gap: 24px;
  padding-bottom: 56px;
  border-bottom: 1px solid rgb(15 76 92 / 0.16);
  scroll-margin-top: 100px;
}
@media (width >= 48rem) {
  .ws {
    grid-template-columns: 260px minmax(0, 1fr);
    gap: 40px;
    align-items: start;
  }
}
.ws-media {
  position: relative;
}
.ws-media img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 999px 999px 14px 14px;
  box-shadow: var(--shadow-depth-2);
}
@media (width >= 48rem) {
  .ws-media img {
    aspect-ratio: 5 / 6;
  }
}
.ws-strata {
  position: absolute;
  inset-inline: 18%;
  bottom: -7px;
  height: 14px;
  border-radius: 7px;
  box-shadow: 0 0 0 3px var(--color-sand-100);
}
.ws-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.45rem, 1.2rem + 0.9vw, 2rem);
  line-height: 1.3;
}
.ws-desc {
  margin-top: 10px;
  max-width: 62ch;
  font-size: 16.5px;
  line-height: 1.85;
  color: rgb(15 76 92 / 0.88);
}
.ws-dl {
  margin-top: 20px;
  display: grid;
  gap: 0;
  border-top: 1px solid rgb(15 76 92 / 0.14);
}
.ws-dl > div {
  display: grid;
  gap: 4px;
  padding-block: 12px;
  border-bottom: 1px solid rgb(15 76 92 / 0.14);
}
@media (width >= 40rem) {
  .ws-dl > div {
    grid-template-columns: 170px minmax(0, 1fr);
    gap: 16px;
  }
}
.ws-dl dt {
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-700);
}
.ws-dl dd {
  font-size: 15.5px;
  line-height: 1.7;
}
.ws-equip {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 18px;
}
.ws-equip li {
  position: relative;
  padding-inline-start: 12px;
}
.ws-equip li::before {
  content: '';
  position: absolute;
  inset-inline-start: 0;
  top: 0.7em;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--color-ochre-500);
}
.ws-rs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.r-chip {
  display: inline-flex;
  gap: 6px;
  padding: 2px 10px;
  border-radius: 4px;
  background: var(--color-sea-800);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
}
</style>
