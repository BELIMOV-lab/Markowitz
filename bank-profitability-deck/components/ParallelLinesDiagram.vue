<script setup lang="ts">
import { C } from '../utils/palette'
// Schematic, not data: 4 banks with different baselines and a common slope.
const W = 520, H = 440, m = 40
const slope = 0.3
const banks = [
  { a: 175, hi: true }, { a: 110 }, { a: 62 }, { a: 18 },
]
const xs = [0.12, 0.3, 0.48, 0.66, 0.84]
const jitter = [8, -10, 5, -6, 9]
const pts = banks.flatMap((b, k) => xs.map((t, i) => ({ k, x: m + t * (W - 2 * m), y: H - m - (b.a + slope * t * (W - 2 * m) + jitter[(i + k) % 5]), hi: !!b.hi })))
// pooled line: fit through everything roughly (flatter and in the middle)
const pooled = { y1: H - m - 70, y2: H - m - 170 }
</script>

<template>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:48px">
    <div>
      <div style="font-size:22px;font-weight:600;margin-bottom:4px">Pooled OLS</div>
      <div class="cap" style="margin-bottom:8px">one intercept for everybody</div>
      <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
        <line :x1="m" :x2="m" :y1="m - 10" :y2="H - m" :stroke="C.rule" stroke-width="2" />
        <line :x1="m" :x2="W - m" :y1="H - m" :y2="H - m" :stroke="C.rule" stroke-width="2" />
        <circle v-for="(p, i) in pts" :key="i" :cx="p.x" :cy="p.y" r="7" :fill="C.grey" />
        <line :x1="m" :x2="W - m" :y1="pooled.y1" :y2="pooled.y2" :stroke="C.ink" stroke-width="4" />
        <text :x="W - m" :y="H - 10" text-anchor="end" font-size="17" :fill="C.muted">EQTA</text>
        <text :x="m + 8" :y="m" font-size="17" :fill="C.muted">ROA</text>
      </svg>
    </div>
    <div>
      <div style="font-size:22px;font-weight:600;margin-bottom:4px">Fixed effects</div>
      <div class="cap" style="margin-bottom:8px">own intercept α<sub>i</sub> per bank, one common slope</div>
      <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
        <line :x1="m" :x2="m" :y1="m - 10" :y2="H - m" :stroke="C.rule" stroke-width="2" />
        <line :x1="m" :x2="W - m" :y1="H - m" :y2="H - m" :stroke="C.rule" stroke-width="2" />
        <g v-for="(b, k) in banks" :key="k">
          <line :x1="m" :x2="W - m" :y1="H - m - b.a" :y2="H - m - b.a - slope * (W - 2 * m)"
            :stroke="b.hi ? C.petrol : C.muted" :stroke-width="b.hi ? 4 : 2.5" />
        </g>
        <circle v-for="(p, i) in pts" :key="i" :cx="p.x" :cy="p.y" r="7" :fill="p.hi ? C.petrol : C.grey" />
        <text :x="W - m" :y="H - m - 175 - slope * (W - 2 * m) - 16" text-anchor="end" font-size="18" font-weight="600" :fill="C.petrol">Kaspi</text>
        <text :x="W - m" :y="H - 10" text-anchor="end" font-size="17" :fill="C.muted">EQTA</text>
        <text :x="m + 8" :y="m" font-size="17" :fill="C.muted">ROA</text>
      </svg>
    </div>
  </div>
</template>
