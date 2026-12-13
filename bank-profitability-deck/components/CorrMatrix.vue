<script setup lang="ts">
import { C, div, onFill } from '../utils/palette'

const vars = ['ROA', 'EQTA', 'NPL', 'SIZE', 'GDP', 'RATE']
// lower triangle, [row][col], with star strings
const r: [number, string][][] = [
  [],
  [[0.23, '*']],
  [[-0.11, ''], [0.31, '***']],
  [[0.48, '***'], [0.15, ''], [-0.31, '***']],
  [[0.10, ''], [0.12, ''], [-0.24, '**'], [0.24, '**']],
  [[0.17, ''], [0.11, ''], [-0.28, '**'], [0.49, '***'], [0.51, '***']],
]
const L = 92, cs = 112, top = 8
const f = (v: number) => div(v * 1.35)
const lab = (v: number) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2)
</script>

<template>
  <svg :viewBox="`0 0 ${L + cs * 5 + 4} ${top + cs * 5 + 44}`" width="100%">
    <g v-for="i in 5" :key="i">
      <text :x="L - 14" :y="top + cs * (i - 1) + cs / 2 + 7" text-anchor="end" font-size="20"
        :font-weight="i === 3 ? 600 : 400" :fill="C.ink">{{ vars[i] }}</text>
      <g v-for="(cell, j) in r[i]" :key="j">
        <rect :x="L + cs * j + 2" :y="top + cs * (i - 1) + 2" :width="cs - 4" :height="cs - 4" :fill="f(cell[0])" />
        <text :x="L + cs * j + cs / 2" :y="top + cs * (i - 1) + cs / 2 + 8" text-anchor="middle" font-size="22"
          :font-weight="i === 3 && j === 0 ? 600 : 400" :fill="onFill(f(cell[0]))">{{ lab(cell[0]) }}</text>
        <text v-if="cell[1]" :x="L + cs * j + cs / 2" :y="top + cs * (i - 1) + cs / 2 + 32" text-anchor="middle" font-size="18"
          :fill="onFill(f(cell[0]))">{{ cell[1] }}</text>
      </g>
    </g>
    <text v-for="j in 5" :key="'c' + j" :x="L + cs * (j - 1) + cs / 2" :y="top + cs * 5 + 32" text-anchor="middle" font-size="20"
      :font-weight="j === 1 ? 600 : 400" :fill="C.ink">{{ vars[j - 1] }}</text>
    <!-- outline the ROA-SIZE cell -->
    <rect :x="L + 1" :y="top + cs * 2 + 1" :width="cs - 2" :height="cs - 2" fill="none" :stroke="C.ink" stroke-width="2.5" />
  </svg>
</template>
