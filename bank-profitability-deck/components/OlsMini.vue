<script setup lang="ts">
import { C } from '../utils/palette'
// Schematic: points, the fitted line, and the errors OLS squares and sums.
const W = 760, H = 250
const a = 190, b = -0.16
const px = [60, 140, 210, 290, 360, 440, 520, 600, 680]
const py = [205, 150, 185, 120, 160, 95, 135, 70, 105]
const fy = (x: number) => a + b * x + 20
</script>
<template>
  <svg :viewBox="`0 0 ${W} ${H}`" width="100%">
    <line x1="30" :x2="W - 10" :y1="H - 10" :y2="H - 10" :stroke="C.rule" stroke-width="2" />
    <line x1="30" x2="30" y1="10" :y2="H - 10" :stroke="C.rule" stroke-width="2" />
    <line v-for="(x, i) in px" :key="'e' + i" :x1="x" :x2="x" :y1="py[i]" :y2="fy(x)" :stroke="C.gold" stroke-width="4" />
    <line x1="30" :x2="W - 10" :y1="fy(30)" :y2="fy(W - 10)" :stroke="C.petrol" stroke-width="5" />
    <circle v-for="(x, i) in px" :key="i" :cx="x" :cy="py[i]" r="9" :fill="C.ink" />
    <text :x="W - 14" y="34" text-anchor="end" font-size="20" font-weight="600" :fill="C.petrol">best line</text>
    <text :x="W - 14" y="60" text-anchor="end" font-size="20" font-weight="600" :fill="C.gold">errors, made as small as possible</text>
  </svg>
</template>
