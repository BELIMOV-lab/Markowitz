<script setup lang="ts">
import { scaleLinear } from 'd3-scale'
import { line } from 'd3-shape'
import { C } from '../utils/palette'
const v = [2.30, 2.81, 2.74, 3.10, 3.20, 4.00, 3.74, 3.43]
const W = 1728, H = 200
const x = scaleLinear().domain([0, 7]).range([70, W - 70])
const y = scaleLinear().domain([2, 4.2]).range([H - 40, 30])
const d = line<number>().x((_, i) => x(i)).y(y)(v)!
</script>

<template>
  <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
    <path :d="d" fill="none" :stroke="C.darkAccent" stroke-width="2.5" />
    <circle :cx="x(0)" :cy="y(v[0])" r="5" :fill="C.darkAccent" />
    <circle :cx="x(7)" :cy="y(v[7])" r="5" :fill="C.darkAccent" />
    <text :x="x(0) - 16" :y="y(v[0]) + 7" text-anchor="end" font-size="20" :fill="C.darkInk">2.3%</text>
    <text :x="x(7) + 16" :y="y(v[7]) + 7" font-size="20" :fill="C.darkInk">3.4%</text>
    <text :x="x(0)" :y="H - 4" font-size="17" fill="#A9BFAE">2018</text>
    <text :x="x(7)" :y="H - 4" text-anchor="end" font-size="17" fill="#A9BFAE">2025, average ROA of the nine banks</text>
  </svg>
</template>
