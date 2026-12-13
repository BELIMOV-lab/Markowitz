<script setup lang="ts">
import { scaleLinear, scalePoint } from 'd3-scale'
import { line } from 'd3-shape'
import { C } from '../utils/palette'

const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
const panels = [
  { key: 'ROA', title: 'Mean ROA, %', v: [2.30, 2.81, 2.74, 3.10, 3.20, 4.00, 3.74, 3.43], max: 5, ticks: [0, 1, 2, 3, 4, 5], hi: false },
  { key: 'NPL', title: 'Mean NPL90+, %', v: [7.32, 9.89, 10.01, 4.23, 4.77, 3.98, 3.77, 4.03], max: 12, ticks: [0, 4, 8, 12], hi: true },
  { key: 'EQTA', title: 'Mean equity / assets, %', v: [11.68, 13.56, 11.80, 11.25, 11.68, 12.17, 13.69, 14.51], max: 16, ticks: [0, 4, 8, 12, 16], hi: false },
]
const W = 380, H = 620, m = { t: 64, r: 30, b: 44, l: 44 }, gap = 34
const x = scalePoint<number>().domain(years).range([m.l, W - m.r])
const fmt = (v: number) => v.toFixed(1)
function build(p: typeof panels[number]) {
  const y = scaleLinear().domain([0, p.max]).range([H - m.b, m.t])
  const d = line<number>().x((_, i) => x(years[i])!).y(v => y(v))(p.v)!
  return { ...p, y, d }
}
const built = panels.map(build)
</script>

<template>
  <svg :viewBox="`0 0 ${W * 3 + gap * 2} ${H}`" width="100%">
    <g v-for="(p, k) in built" :key="p.key" :transform="`translate(${k * (W + gap)},0)`">
      <text :x="0" y="26" font-size="22" font-weight="500" :fill="C.ink">{{ p.title }}</text>
      <g v-for="t in p.ticks" :key="t">
        <line :x1="m.l" :x2="W - m.r" :y1="p.y(t)" :y2="p.y(t)" :stroke="C.rule" stroke-width="1.5" />
        <text :x="m.l - 10" :y="p.y(t) + 6" text-anchor="end" font-size="17" :fill="C.muted">{{ t }}</text>
      </g>
      <text v-for="yr in years" :key="yr" :x="x(yr)" :y="H - 12" text-anchor="middle" font-size="17" :fill="C.muted">{{ String(yr).slice(2) }}</text>
      <!-- AQR shading on NPL panel -->
      <template v-if="p.hi">
        <line :x1="x(2020)" :x2="x(2021)" :y1="p.y(p.v[2])" :y2="p.y(p.v[3])" :stroke="C.petrol" stroke-width="7" stroke-linecap="round" opacity="0.18" />
        <text :x="x(2021)! + 14" :y="p.y(10.6)" font-size="18" :fill="C.petrol" font-weight="500">10.0 to 4.2 in one year:</text>
        <text :x="x(2021)! + 14" :y="p.y(9.5)" font-size="18" :fill="C.petrol">AQR and write-offs</text>
      </template>
      <path :d="p.d" fill="none" :stroke="p.hi ? C.petrol : C.muted" stroke-width="3" stroke-linejoin="round" />
      <circle v-for="(v, i) in p.v" :key="i" :cx="x(years[i])" :cy="p.y(v)" r="4.5" :fill="p.hi ? C.petrol : C.muted" />
      <text :x="x(2018)! + 8" :y="p.y(p.v[0]) + 32" text-anchor="start" font-size="18" :fill="C.ink">{{ fmt(p.v[0]) }}</text>
      <text :x="x(2025)" :y="p.y(p.v[7]) - 14" text-anchor="middle" font-size="18" :fill="C.ink" font-weight="600">{{ fmt(p.v[7]) }}</text>
    </g>
  </svg>
</template>
