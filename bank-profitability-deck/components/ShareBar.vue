<script setup lang="ts">
import { C } from '../utils/palette'
const W = 760, total = 70.8, part = 60.6
const w = (W * part) / total
</script>

<template>
  <svg :viewBox="`0 0 ${W} 210`" width="100%">
    <rect x="0" y="70" :width="W" height="64" rx="10" :fill="C.card" />
    <rect x="0" y="70" :width="w" height="64" rx="10" :fill="C.petrol" />
    <text x="0" y="46" font-size="22" :fill="C.ink"><tspan font-weight="600">60.6 trn KZT</tspan> in our 9 banks</text>
    <text :x="W" y="46" text-anchor="end" font-size="22" :fill="C.muted">70.8 trn sector</text>
    <text x="22" y="113" font-size="26" font-weight="600" :fill="C.darkInk">86%</text>
    <text :x="w + (W - w) / 2" y="113" text-anchor="middle" font-size="20" :fill="C.muted">14%</text>
    <text x="0" y="180" font-size="19" :fill="C.muted">Total assets, end-2025</text>
  </svg>
</template>
