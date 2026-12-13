<script setup lang="ts">
import { C } from '../utils/palette'
// each dot = one study (counts from the literature table)
const rows = [
  { k: 'Capital', pos: 5, neg: 4, ns: 1 },
  { k: 'Bad loans', pos: 0, neg: 6, ns: 2 },
  { k: 'Size', pos: 3, neg: 2, ns: 2 },
]
const cols = [
  { key: 'pos', t: 'raises profit', c: C.petrol },
  { key: 'neg', t: 'lowers profit', c: C.terra },
  { key: 'ns', t: 'no clear effect', c: C.grey },
] as const
const W = 1720, L = 230, cw = (W - L) / 3, rh = 104, top = 60, r = 20
</script>
<template>
  <svg :viewBox="`0 0 ${W} ${top + rh * 3}`" width="100%">
    <text v-for="(c, j) in cols" :key="c.key" :x="L + cw * j" y="30" font-size="24" font-weight="600" :fill="c.c">{{ c.t }}</text>
    <g v-for="(row, i) in rows" :key="row.k">
      <line x1="0" :x2="W" :y1="top + rh * i" :y2="top + rh * i" :stroke="C.rule" stroke-width="1.5" />
      <text x="0" :y="top + rh * i + rh / 2 + 10" font-size="30" font-weight="600" :fill="C.ink">{{ row.k }}</text>
      <g v-for="(c, j) in cols" :key="c.key">
        <circle v-for="n in (row as any)[c.key]" :key="n" :cx="L + cw * j + r + (n - 1) * (2 * r + 12)" :cy="top + rh * i + rh / 2" :r="r" :fill="c.c" />
        <text v-if="(row as any)[c.key] === 0" :x="L + cw * j" :y="top + rh * i + rh / 2 + 9" font-size="24" :fill="C.muted">none</text>
      </g>
    </g>
  </svg>
</template>
