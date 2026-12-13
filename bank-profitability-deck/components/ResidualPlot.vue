<script setup lang="ts">
import { scaleLinear } from 'd3-scale'
import { C } from '../utils/palette'
import data from '../data/residuals.json'

const W = 900, H = 760, m = { t: 20, r: 24, b: 60, l: 64 }
const x = scaleLinear().domain([0.5, 6.5]).range([m.l, W - m.r])
const y = scaleLinear().domain([-7, 7]).range([H - m.b, m.t])
type P = { bank: string; year: number; fitted: number; resid: number }
const pts = data as P[]
const isK = (p: P) => p.bank === 'Kaspi Bank'
const isB = (p: P) => p.bank === 'Bereke Bank' && p.year === 2022
const others = pts.filter(p => !isK(p) && !isB(p))
const kaspi = pts.filter(isK)
const bereke = pts.find(isB)!
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
    <g v-for="t in [-6, -4, -2, 0, 2, 4, 6]" :key="t">
      <line :x1="m.l" :x2="W - m.r" :y1="y(t)" :y2="y(t)" :stroke="t === 0 ? C.muted : C.rule" :stroke-width="t === 0 ? 2 : 1.5" />
      <text :x="m.l - 12" :y="y(t) + 6" text-anchor="end" font-size="17" :fill="C.muted">{{ t > 0 ? '+' + t : t < 0 ? '−' + -t : 0 }}</text>
    </g>
    <text v-for="t in [1, 2, 3, 4, 5, 6]" :key="'x' + t" :x="x(t)" :y="H - m.b + 28" text-anchor="middle" font-size="17" :fill="C.muted">{{ t }}</text>
    <text :x="W - m.r" :y="H - 6" text-anchor="end" font-size="18" :fill="C.muted">Fitted ROA, %</text>
    <text :x="m.l - 52" :y="m.t + 4" font-size="18" :fill="C.muted" :transform="`rotate(-90 ${m.l - 52} ${m.t + 4})`" text-anchor="end">Residual, p.p.</text>
    <circle v-for="(p, i) in others" :key="i" :cx="x(p.fitted)" :cy="y(p.resid)" r="7" :fill="C.grey" fill-opacity="0.75" />
    <circle v-for="p in kaspi" :key="p.year" :cx="x(p.fitted)" :cy="y(p.resid)" r="9" :fill="C.petrol" />
    <circle :cx="x(bereke.fitted)" :cy="y(bereke.resid)" r="9" :fill="C.terra" />
    <text :x="x(4.75) + 18" :y="y(6.1)" font-size="20" font-weight="600" :fill="C.petrol">Kaspi Bank</text>
    <text :x="x(4.75) + 18" :y="y(6.1) + 26" font-size="18" :fill="C.petrol">all 8 years above the line</text>
    <text :x="x(bereke.fitted) + 18" :y="y(bereke.resid) + 7" font-size="20" font-weight="600" :fill="C.terra">Bereke Bank 2022</text>
  </svg>
</template>
