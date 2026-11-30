<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Table2 } from 'lucide-vue-next'
import WaveEdge from '@/components/ui/WaveEdge.vue'
import { useLocalized } from '@/composables/useLocalized'
import { IMPACT, TOTAL_DIVERTED } from '@/data/impact'
import { strataSteps, type MaterialKey } from '@/data/materials'

const props = withDefaults(defineProps<{ more?: boolean }>(), { more: true })
const { t, num, pct, locale } = useLocalized()

const layers = IMPACT.divertedByMaterial // fixed order; poured bottom-up
const steps = strataSteps(layers.length)
const blockOrder = [...layers].reverse() // top to bottom, as the vessel reads (table view)

const share = (tonnes: number) => Math.round((tonnes / TOTAL_DIVERTED) * 100)
const label = (key: MaterialKey, tonnes: number) =>
  `${t(`materials.${key}`)}: ${num(tonnes, 1)} ${t('units.t')}، ${pct(share(tonnes))}`

const hovered = ref<MaterialKey | null>(null)
const readout = computed(() => {
  const layer = layers.find((l) => l.key === hovered.value)
  return layer ? label(layer.key, layer.tonnes) : t('impact.hint')
})
const showTable = ref(false)
</script>

<template>
  <section id="impact" class="impact" aria-labelledby="impact-title">
    <WaveEdge :variant="2" class="section-edge text-paper" />
    <div class="container-page grid gap-14 py-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-24 lg:py-24">
      <div>
        <h2 id="impact-title" class="section-title">{{ t('impact.title') }}</h2>
        <i18n-t keypath="impact.statement" tag="p" class="statement" scope="global">
          <template #total><strong>{{ num(TOTAL_DIVERTED, 1) }} {{ t('units.t') }}</strong></template>
          <template #co2><strong>{{ num(IMPACT.co2eAvoidedTonnes, 1) }} {{ t('units.t') }}</strong></template>
          <template #pieces><strong>{{ num(IMPACT.piecesMade) }}</strong></template>
        </i18n-t>

        <div class="mt-9 space-y-2 text-[13.5px] leading-6 text-sea-800/80">
          <p>
            {{ t('impact.source') }}
            <span class="synthetic">{{ t('impact.synthetic') }}</span>
          </p>
          <p>{{ t('impact.honest') }}</p>
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
          <button type="button" class="table-toggle" :aria-expanded="showTable" aria-controls="impact-table" @click="showTable = !showTable">
            <Table2 class="size-[18px]" aria-hidden="true" />
            {{ showTable ? t('impact.hideTable') : t('impact.showTable') }}
          </button>
          <RouterLink v-if="props.more" :to="`/${locale}/impact`" class="more-link">
            {{ t('impact.more') }}
            <ArrowRight class="size-[18px] rtl:-scale-x-100" aria-hidden="true" />
          </RouterLink>
        </div>

        <table v-show="showTable" id="impact-table" class="data-table">
          <thead>
            <tr>
              <th scope="col">{{ t('impact.colMaterial') }}</th>
              <th scope="col">{{ t('impact.colTonnes') }}</th>
              <th scope="col">{{ t('impact.colShare') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in blockOrder" :key="m.key">
              <th scope="row">{{ t(`materials.${m.key}`) }}</th>
              <td>{{ num(m.tonnes, 1) }}</td>
              <td>{{ pct(share(m.tonnes)) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <figure class="column-figure">
        <div class="column">
          <!-- the vessel carries its own total, like a label on the bottle's shoulder -->
          <div class="headspace">
            <p class="total">{{ num(TOTAL_DIVERTED, 1) }} <small>{{ t('units.t') }}</small></p>
            <p class="total-cap">{{ t('impact.totalCaption') }}</p>
          </div>
          <div class="fill" role="list" :aria-label="t('impact.chartAria', { total: num(TOTAL_DIVERTED, 1) })">
            <div
              v-for="(m, i) in layers"
              :key="m.key"
              class="c-layer"
              role="listitem"
              tabindex="0"
              :aria-label="label(m.key, m.tonnes)"
              :style="{ flexGrow: m.tonnes, zIndex: layers.length - i, '--c': steps[i].bg, '--ink': steps[i].ink }"
              @mouseenter="hovered = m.key"
              @mouseleave="hovered = null"
              @focus="hovered = m.key"
              @blur="hovered = null"
            >
              <WaveEdge :variant="i + 1" class="c-edge" />
              <span class="c-value" aria-hidden="true">
                {{ t(`materials.${m.key}`) }} <b>{{ num(m.tonnes, 1) }}</b>
              </span>
            </div>
          </div>
        </div>
        <figcaption class="readout" aria-hidden="true">{{ readout }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.impact {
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
.statement {
  margin-top: 22px;
  max-width: 44ch;
  font-size: clamp(1.15rem, 1.05rem + 0.45vw, 1.4rem);
  line-height: 1.85;
  color: rgb(15 76 92 / 0.9);
}
.statement strong {
  font-weight: 700;
  color: var(--color-sea-800);
  white-space: nowrap;
}
.synthetic {
  display: inline-block;
  margin-inline-start: 8px;
  padding: 1px 8px;
  border-radius: 4px;
  background: var(--color-sand-200);
  color: var(--color-sea-800);
  font-weight: 600;
  font-size: 12.5px;
}
.table-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border-radius: 6px;
  box-shadow: inset 0 0 0 1.5px rgb(15 76 92 / 0.22);
  font-weight: 600;
  font-size: 14.5px;
  color: var(--color-sea-800);
}
.table-toggle:hover {
  background: var(--color-sand-100);
}
.more-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  font-size: 15px;
  color: var(--color-lagoon-700);
  text-decoration: underline;
  text-decoration-color: rgb(23 107 107 / 0.35);
}
.data-table {
  margin-top: 18px;
  width: 100%;
  max-width: 460px;
  border-collapse: collapse;
  font-size: 14.5px;
  font-variant-numeric: tabular-nums;
}
.data-table th,
.data-table td {
  padding: 9px 12px;
  text-align: start;
  border-bottom: 1px solid rgb(15 76 92 / 0.12);
}
.data-table thead th {
  font-size: 13px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.75);
}
.data-table tbody th {
  font-weight: 600;
}

.column-figure {
  justify-self: center;
  width: 100%;
  max-width: 280px;
}
.column {
  position: relative;
  aspect-ratio: 260 / 560;
  width: 100%;
  border-radius: 999px 999px 20px 20px;
  overflow: hidden;
  background: var(--color-sand-100);
  display: flex;
  flex-direction: column;
  box-shadow:
    0 0 0 1.5px rgb(15 76 92 / 0.16),
    inset 0 0 0 6px rgb(255 255 255 / 0.4),
    var(--shadow-depth-2);
}
.headspace {
  flex: 0 0 24%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: 22px;
  text-align: center;
}
.total {
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: clamp(2.2rem, 1.9rem + 1vw, 2.75rem);
  line-height: 1;
  color: var(--color-sea-800);
}
.total small {
  font-size: 0.45em;
  font-weight: 600;
}
.total-cap {
  margin-top: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: rgb(15 76 92 / 0.75);
}
.fill {
  flex: 1;
  display: flex;
  flex-direction: column-reverse;
}
.c-layer {
  position: relative;
  flex-basis: 0;
  min-height: 0;
  background: var(--c);
  display: flex;
  align-items: center;
  padding-inline: 18px;
  cursor: default;
  transition: filter 0.25s;
}
.c-layer:hover,
.c-layer:focus-visible {
  filter: brightness(1.07);
  outline: none;
}
.c-layer:focus-visible .c-value {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.c-edge {
  position: absolute;
  inset-inline: 0;
  top: -9px;
  height: 10px;
  color: var(--c);
  filter: drop-shadow(0 -2px 0 var(--color-paper));
}
.c-value {
  position: relative;
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--ink);
  font-weight: 700;
  font-size: 19px;
}
.c-value b {
  font-size: 20px;
  font-weight: 800;
}
.readout {
  margin-top: 16px;
  min-height: 3.2em;
  text-align: center;
  font-size: 14px;
  line-height: 1.6;
  color: rgb(15 76 92 / 0.82);
}
</style>
