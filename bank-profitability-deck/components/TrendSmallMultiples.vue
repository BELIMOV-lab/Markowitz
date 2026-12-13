<script setup lang="ts">
import { scaleLinear, scalePoint } from 'd3-scale'
import { line, area } from 'd3-shape'
import { C } from '../utils/palette'

// Stacked, compact: one row per indicator.
const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
const panels = [
  { key: 'A', title: 'Total assets, trn KZT', v: [20.0, 21.3, 25.5, 31.5, 38.1, 44.1, 52.9, 60.6], max: 64, color: C.gold, fmt: (v: number) => v.toFixed(1), note: '×3' },
  { key: 'ROA', title: 'Mean ROA, %', v: [2.30, 2.81, 2.74, 3.10, 3.20, 4.00, 3.74, 3.43], max: 4.6, color: C.petrol, fmt: (v: number) => v.toFixed(1), note: '' },
  { key: 'NPL', title: 'Mean bad loans (NPL90+), %', v: [7.32, 9.89, 10.01, 4.23, 4.77, 3.98, 3.77, 4.03], max: 11.5, color: C.terra, fmt: (v: number) => v.toFixed(1), note: 'AQR clean-up' },
  { key: 'EQTA', title: 'Mean equity / assets, %', v: [11.68, 13.56, 11.80, 11.25, 11.68, 12.17, 13.69, 14.51], max: 16, color: C.green, fmt: (v: number) => v.toFixed(1), note: '' },
]
const W = 560, h = 150, gap = 22, m = { l: 8, r: 58, t: 34, b: 8 }
const x = scalePoint<number>().domain(years).range([m.l + 10, W - m.r])
const built = panels.map(p => {
  const y = scaleLinear().domain([0, p.max]).range([h - m.b, m.t])
  return { ...p, y, d: line<number>().x((_, i) => x(years[i])!).y(v => y(v))(p.v)!, a: area<number>().x((_, i) => x(years[i])!).y0(h - m.b).y1(v => y(v))(p.v)! }
})
const H = built.length * (h + gap) + 26
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
    <g v-for="(p, k) in built" :key="p.key" :transform="`translate(0,${k * (h + gap)})`">
      <text x="0" y="20" font-size="20" font-weight="600" :fill="C.ink">{{ p.title }}</text>
      <text v-if="p.note" :x="W" y="20" text-anchor="end" font-size="18" font-weight="600" :fill="p.color">{{ p.note }}</text>
      <line :x1="m.l" :x2="W - m.r + 10" :y1="h - m.b" :y2="h - m.b" :stroke="C.rule" stroke-width="1.5" />
      <path :d="p.a" :fill="p.color" opacity="0.14" />
      <path :d="p.d" fill="none" :stroke="p.color" stroke-width="3.5" stroke-linejoin="round" />
      <circle v-for="(v, i) in p.v" :key="i" :cx="x(years[i])" :cy="p.y(v)" r="4.5" :fill="p.color" />
      <text :x="x(2018)! - 2" :y="p.y(p.v[0]) - 12" font-size="17" :fill="C.ink">{{ p.fmt(p.v[0]) }}</text>
      <text :x="x(2025)! + 12" :y="p.y(p.v[7]) + 6" font-size="19" font-weight="700" :fill="p.color">{{ p.fmt(p.v[7]) }}</text>
    </g>
    <text v-for="yr in years" :key="yr" :x="x(yr)" :y="H - 4" text-anchor="middle" font-size="16" :fill="C.muted">{{ String(yr).slice(2) }}</text>
  </svg>
</template>
