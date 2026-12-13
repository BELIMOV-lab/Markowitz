<script setup lang="ts">
import { scaleLinear } from 'd3-scale'
import { C } from '../utils/palette'
import SvgBadge from './SvgBadge.vue'

const d: [string, number, string][] = [
  ['Kaspi Bank', 4.98, '<0.001'], ['Bank RBK', 1.19, '0.14'], ['Eurasian Bank', 0.53, '0.27'], ['ForteBank', 0.47, '0.05'],
  ['Bank CenterCredit', 0, 'base'],
  ['Bereke Bank', -0.22, '0.36'], ['Otbasy Bank', -0.30, '0.35'], ['Jusan Bank', -0.65, '0.47'], ['Halyk Bank', -1.37, '0.38'],
]
const W = 860, L = 250, R = 160, rh = 56, top = 40
const x = scaleLinear().domain([-2.8, 5.4]).range([L, W - R])
const lab = (v: number) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2)
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${top + rh * 9 + 34}`" width="100%">
    <text :x="W" y="22" text-anchor="end" font-size="17" :fill="C.muted">p-value</text>
    <line v-for="t in [-2, 0, 2, 4]" :key="t" :x1="x(t)" :x2="x(t)" :y1="top - 6" :y2="top + rh * 9" :stroke="t === 0 ? C.muted : C.rule" :stroke-width="t === 0 ? 2 : 1.5" />
    <g v-for="([n, v, p], i) in d" :key="n">
      <SvgBadge :bank="n" :x="16" :y="top + rh * i + rh / 2" :r="15" />
      <text :x="40" :y="top + rh * i + rh / 2 + 7" font-size="20"
        :fill="v === 0 ? C.muted : C.ink" :font-weight="i === 0 ? 700 : 400">{{ n }}</text>
      <rect v-if="v !== 0" :x="Math.min(x(0), x(v))" :y="top + rh * i + 12" :width="Math.abs(x(v) - x(0))" :height="rh - 24" rx="4"
        :fill="i === 0 ? C.petrol : C.grey" />
      <text v-if="v !== 0" :x="v > 0 ? x(v) + 10 : x(v) - 10" :y="top + rh * i + rh / 2 + 7" :text-anchor="v > 0 ? 'start' : 'end'" font-size="19"
        :fill="i === 0 ? C.petrol : C.ink" :font-weight="i === 0 ? 700 : 400">{{ lab(v) }}</text>
      <text :x="W" :y="top + rh * i + rh / 2 + 7" text-anchor="end" font-size="19" :fill="i === 0 ? C.petrol : C.muted" :font-weight="i === 0 ? 700 : 400">{{ p }}</text>
    </g>
    <text v-for="t in [-2, 0, 2, 4]" :key="'x' + t" :x="x(t)" :y="top + rh * 9 + 28" text-anchor="middle" font-size="17" :fill="C.muted">{{ t > 0 ? '+' + t : t < 0 ? '−' + -t : 0 }}</text>
  </svg>
</template>
