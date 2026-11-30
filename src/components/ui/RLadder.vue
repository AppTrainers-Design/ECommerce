<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowDown, ArrowUp } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import RDetail from '@/components/home/RDetail.vue'
import { useLocalized } from '@/composables/useLocalized'
import { RS, R_GROUPS, type RGroup, type RKey } from '@/data/rs'

/** The 9R ladder on a deep-sea band: rungs poured in three bands, the chosen one steps out to its detail. */
interface Props {
  titleTag?: 'h2' | 'h3'
}
withDefaults(defineProps<Props>(), { titleTag: 'h3' })

const { t, tx, isAr } = useLocalized()

const BAND: Record<RGroup, string> = {
  smarter: 'var(--color-sand-150)',
  extend: 'var(--color-lagoon-200)',
  materials: 'var(--color-ochre-500)',
}

const selected = ref<RKey>('repurpose')
const active = computed(() => RS.find((r) => r.key === selected.value)!)
const groups = R_GROUPS.map((g) => ({ ...g, rungs: RS.filter((r) => r.group === g.key) }))
</script>

<template>
  <div class="ladder-grid">
    <div>
      <component :is="titleTag" class="ladder-title">{{ t('circular.ladderTitle') }}</component>
      <p class="ladder-lede">{{ t('circular.ladderLede') }}</p>

      <p class="axis mt-7">
        <ArrowUp class="size-4" aria-hidden="true" />
        {{ t('circular.more') }}
      </p>
      <div :aria-label="t('circular.ladderAria')" role="group">
        <div v-for="g in groups" :key="g.key" class="band-g">
          <p class="band-name">{{ tx(g.name) }}</p>
          <ol class="rungs">
            <li v-for="(r, i) in g.rungs" :id="`r-${r.key}`" :key="r.key" :style="{ zIndex: i + 1 }">
              <button
                type="button"
                class="rung"
                :class="{ 'is-on': r.key === selected }"
                :style="{ '--c': r.key === selected ? '#FFFFFF' : BAND[g.key] }"
                :aria-pressed="r.key === selected"
                @click="selected = r.key"
              >
                <WaveEdge :variant="i + 1" class="rung-edge" />
                <span class="rung-code" lang="en">{{ r.code }}</span>
                <span class="rung-name">{{ tx(r.name) }}</span>
                <span v-if="isAr" class="rung-latin" lang="en">{{ r.latin }}</span>
              </button>
              <!-- phones: the chosen rung opens in place -->
              <RDetail v-if="r.key === selected" :r="r" class="rung-detail" />
            </li>
          </ol>
        </div>
      </div>
      <p class="axis mt-4">
        <ArrowDown class="size-4" aria-hidden="true" />
        {{ t('circular.less') }}
      </p>
    </div>

    <div class="detail" aria-live="polite">
      <RDetail :r="active" />
      <slot />
    </div>
  </div>
</template>

<style scoped>
.ladder-grid {
  display: grid;
  gap: 40px;
}
@media (width >= 64rem) {
  .ladder-grid {
    grid-template-columns: minmax(0, 500px) minmax(0, 1fr);
    gap: 80px;
    align-items: start;
  }
}
.ladder-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.4rem, 1.2rem + 0.8vw, 1.9rem);
  color: #fff;
}
.ladder-lede {
  margin-top: 8px;
  max-width: 52ch;
  font-size: 15.5px;
  line-height: 1.85;
  color: var(--color-sand-200);
}
.axis {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-lagoon-200);
}
.band-g {
  margin-top: 16px;
}
.band-name {
  margin-bottom: 16px;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--color-sand-200);
}
.rungs {
  margin: 0;
  padding: 0;
  list-style: none;
}
.rungs > li {
  position: relative;
}
.rung {
  position: relative;
  width: 100%;
  min-height: 50px;
  display: grid;
  grid-template-columns: 34px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding: 8px 18px;
  background: var(--c);
  color: var(--color-sea-900);
  text-align: start;
  transition:
    transform 0.45s var(--ease-pour),
    filter 0.25s;
}
.rungs > li:last-child > .rung {
  border-end-start-radius: 10px;
  border-end-end-radius: 10px;
}
.rung:hover {
  filter: brightness(1.06);
}
.rung:focus-visible {
  outline: 2.5px solid var(--color-sea-900);
  outline-offset: -5px;
  border-radius: 6px;
}
/* the chosen rung steps out toward its detail */
.rung.is-on {
  transform: translateX(14px);
  box-shadow: var(--shadow-depth-3);
}
.rung.is-on:dir(rtl) {
  transform: translateX(-14px);
}
.rung-edge {
  position: absolute;
  inset-inline: 0;
  top: -9px;
  height: 10px;
  color: var(--c);
  /* the 2px gap between poured rungs shows the ground */
  filter: drop-shadow(0 -2px 0 var(--color-sea-900));
}
.rung-code {
  position: relative;
  font-size: 13px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.rung-name {
  position: relative;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16.5px;
  line-height: 1.3;
}
.rung-latin {
  position: relative;
  font-size: 12.5px;
  font-weight: 500;
}
.rung-detail {
  padding: 22px 4px 26px;
}
.detail {
  display: none;
}
@media (width >= 64rem) {
  .rung-detail {
    display: none;
  }
  .rung.is-on {
    box-shadow: none;
  }
  .detail {
    display: block;
    position: sticky;
    top: 110px;
    padding-top: 92px;
  }
}
</style>
