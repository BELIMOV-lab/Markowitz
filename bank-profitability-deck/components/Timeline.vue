<script setup lang="ts">
import { C } from '../utils/palette'
const ev: [number, string, string][] = [
  [2015, '2015', 'Tenge floated'],
  [2017.5, '2017-18', 'Bank exits, bailouts'],
  [2019, '2019', 'Asset Quality Review'],
  [2020, '2020', 'COVID'],
  [2022, '2022', 'Base rate to 16.75%'],
  [2025, '2025', 'Higher reserve requirements'],
]
const W = 1728, H = 120
const step = (W - 40) / ev.length
const xi = (i: number) => 4 + i * step
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
    <line x1="0" :x2="W" y1="30" y2="30" :stroke="C.rule" stroke-width="2" />
    <rect :x="xi(1) + 60" y="27" :width="W - xi(1) - 60" height="6" :fill="C.petrol" opacity="0.3" />
    <text :x="W" y="16" text-anchor="end" font-size="16" :fill="C.petrol">our sample, 2018-2025</text>
    <g v-for="([t, yr, lab], i) in ev" :key="i">
      <line :x1="xi(i)" :x2="xi(i)" y1="22" y2="38" :stroke="C.ink" stroke-width="2" />
      <text :x="xi(i)" y="70" font-size="20" font-weight="600" :fill="C.ink">{{ yr }}</text>
      <text :x="xi(i)" y="98" font-size="19" :fill="C.muted">{{ lab }}</text>
    </g>
  </svg>
</template>
