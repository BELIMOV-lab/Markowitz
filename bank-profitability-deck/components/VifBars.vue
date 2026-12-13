<script setup lang="ts">
import { scaleLinear } from 'd3-scale'
import { C } from '../utils/palette'

const d: [string, number][] = [['EQTA', 1.23], ['NPL', 1.38], ['SIZE', 1.44], ['GDP', 1.39], ['RATE', 1.68]]
const W = 640, L = 90, R = 40, rh = 56, top = 46
const x = scaleLinear().domain([0, 10]).range([L, W - R])
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${top + rh * 5 + 40}`" width="100%">
    <line v-for="t in [0, 2, 4, 6, 8]" :key="t" :x1="x(t)" :x2="x(t)" :y1="top - 8" :y2="top + rh * 5" :stroke="C.rule" stroke-width="1.5" />
    <line :x1="x(10)" :x2="x(10)" :y1="top - 8" :y2="top + rh * 5" :stroke="C.ink" stroke-width="2" stroke-dasharray="6 6" />
    <text :x="x(10)" y="24" text-anchor="end" font-size="18" :fill="C.ink">rule-of-thumb limit 10</text>
    <g v-for="([n, v], i) in d" :key="n">
      <text :x="L - 14" :y="top + rh * i + rh / 2 + 7" text-anchor="end" font-size="20" :fill="C.ink">{{ n }}</text>
      <rect :x="x(0)" :y="top + rh * i + 14" :width="x(v) - x(0)" :height="rh - 28" :fill="C.petrol" />
      <text :x="x(v) + 10" :y="top + rh * i + rh / 2 + 7" font-size="20" :fill="C.ink">{{ v.toFixed(2) }}</text>
    </g>
    <text v-for="t in [0, 2, 4, 6, 8, 10]" :key="'x' + t" :x="x(t)" :y="top + rh * 5 + 30" text-anchor="middle" font-size="17" :fill="C.muted">{{ t }}</text>
  </svg>
</template>
