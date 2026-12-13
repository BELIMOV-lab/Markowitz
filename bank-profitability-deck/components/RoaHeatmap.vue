<script setup lang="ts">
import { C, seq, onFill } from '../utils/palette'
import SvgBadge from './SvgBadge.vue'

const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
const rows: [string, number[]][] = [
  ['Kaspi Bank', [6.4, 9.0, 9.3, 10.0, 8.3, 8.1, 7.1, 6.5]],
  ['Halyk Bank', [3.3, 3.6, 3.4, 4.4, 4.2, 4.7, 5.1, 5.1]],
  ['ForteBank', [1.5, 1.9, 2.4, 2.6, 3.4, 4.0, 4.2, 3.9]],
  ['Jusan Bank', [0.3, 2.3, 2.8, 1.2, 3.0, 4.9, 5.1, 4.3]],
  ['Otbasy Bank', [3.0, 2.4, 2.1, 2.9, 3.1, 4.0, 2.9, 2.7]],
  ['Bank RBK', [2.0, 1.5, 1.5, 1.3, 2.3, 2.4, 2.5, 2.5]],
  ['Bank CenterCredit', [0.7, 0.1, 0.5, 1.0, 4.5, 2.7, 3.2, 3.1]],
  ['Eurasian Bank', [1.1, 1.2, 0.4, 1.0, 4.4, 3.8, 3.1, 0.5]],
  ['Bereke Bank', [2.4, 3.3, 2.3, 3.5, -4.4, 1.4, 0.5, 2.3]],
]
const L = 270, cw = 92, ch = 62, top = 36
const fill = (v: number) => (v < 0 ? C.terra : seq(Math.min(v, 10) / 10))
const ink = (v: number) => (v < 0 ? '#fff' : onFill(fill(v)))
</script>

<template>
  <svg :viewBox="`0 0 ${L + cw * 8} ${top + ch * 9 + 4}`" width="100%">
    <text v-for="(y, j) in years" :key="y" :x="L + cw * j + cw / 2" y="22" text-anchor="middle" font-size="18" :fill="C.muted">{{ y }}</text>
    <g v-for="([name, vals], i) in rows" :key="name">
      <SvgBadge :bank="name" :x="18" :y="top + ch * i + ch / 2" :r="16" />
      <text :x="44" :y="top + ch * i + ch / 2 + 7" font-size="20" :fill="C.ink">{{ name }}</text>
      <g v-for="(v, j) in vals" :key="j">
        <rect :x="L + cw * j + 2" :y="top + ch * i + 2" :width="cw - 4" :height="ch - 4" rx="6" :fill="fill(v)" />
        <text :x="L + cw * j + cw / 2" :y="top + ch * i + ch / 2 + 7" text-anchor="middle" font-size="20"
          :font-weight="v < 0 || v >= 9 ? 700 : 400" :fill="ink(v)">{{ v < 0 ? '−' + Math.abs(v).toFixed(1) : v.toFixed(1) }}</text>
      </g>
    </g>
  </svg>
</template>
