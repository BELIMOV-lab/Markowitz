<script setup lang="ts">
import { C } from '../utils/palette'
import { BANKS } from '../utils/banks'
// Schematic, not data: 4 banks with different baselines and one common slope.
const W = 520, H = 560, m = 40
const slope = 0.3
const banks = [
  { a: 175, n: 'Kaspi Bank' }, { a: 110, n: 'Halyk Bank' }, { a: 62, n: 'ForteBank' }, { a: 18, n: 'Bank CenterCredit' },
]
const xs = [0.12, 0.3, 0.48, 0.66, 0.84]
const jitter = [8, -10, 5, -6, 9]
const pts = banks.flatMap((b, k) => xs.map((t, i) => ({ x: m + t * (W - 2 * m), y: H - m - (b.a + slope * t * (W - 2 * m) + jitter[(i + k) % 5]), c: BANKS[b.n].color })))
const pooled = { y1: H - m - 70, y2: H - m - 170 }
const end = (a: number) => H - m - a - slope * (W - 2 * m)
</script>

<template>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:48px">
    <div>
      <div style="font-size:24px;font-weight:600;margin-bottom:4px">Pooled OLS</div>
      <div class="cap" style="margin-bottom:8px">one line for all banks</div>
      <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
        <line :x1="m" :x2="m" :y1="m - 10" :y2="H - m" :stroke="C.rule" stroke-width="2" />
        <line :x1="m" :x2="W - m" :y1="H - m" :y2="H - m" :stroke="C.rule" stroke-width="2" />
        <circle v-for="(p, i) in pts" :key="i" :cx="p.x" :cy="p.y" r="8" :fill="C.grey" />
        <line :x1="m" :x2="W - m" :y1="pooled.y1" :y2="pooled.y2" :stroke="C.ink" stroke-width="5" />
        <text :x="W - m" :y="H - 10" text-anchor="end" font-size="18" :fill="C.muted">equity ratio</text>
        <text :x="m + 8" :y="m" font-size="18" :fill="C.muted">ROA</text>
      </svg>
    </div>
    <div>
      <div style="font-size:24px;font-weight:600;margin-bottom:4px">Fixed effects</div>
      <div class="cap" style="margin-bottom:8px">own starting level per bank, same slope</div>
      <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
        <line :x1="m" :x2="m" :y1="m - 10" :y2="H - m" :stroke="C.rule" stroke-width="2" />
        <line :x1="m" :x2="W - m" :y1="H - m" :y2="H - m" :stroke="C.rule" stroke-width="2" />
        <line v-for="b in banks" :key="b.n" :x1="m" :x2="W - m" :y1="H - m - b.a" :y2="end(b.a)" :stroke="BANKS[b.n].color" stroke-width="4" />
        <circle v-for="(p, i) in pts" :key="i" :cx="p.x" :cy="p.y" r="8" :fill="p.c" fill-opacity="0.85" />
        <text v-for="b in banks" :key="'t' + b.n" :x="W - m + 6" :y="end(b.a) + 6" font-size="18" font-weight="700" :fill="BANKS[b.n].color">{{ BANKS[b.n].mark }}</text>
        <text :x="W - m" :y="H - 10" text-anchor="end" font-size="18" :fill="C.muted">equity ratio</text>
        <text :x="m + 8" :y="m" font-size="18" :fill="C.muted">ROA</text>
      </svg>
    </div>
  </div>
</template>
