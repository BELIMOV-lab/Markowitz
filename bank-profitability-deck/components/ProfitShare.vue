<script setup lang="ts">
import { C } from '../utils/palette'
import SvgBadge from './SvgBadge.vue'
const W = 1728
const w = W * 0.57
</script>
<template>
  <svg :viewBox="`0 0 ${W} 120`" width="100%">
    <rect x="0" y="20" :width="w" height="70" rx="10" :fill="C.petrol" />
    <rect :x="w + 6" y="20" :width="W - w - 6" height="70" rx="10" :fill="C.card" />
    <SvgBadge bank="Halyk Bank" :x="46" :y="55" :r="22" />
    <SvgBadge bank="Kaspi Bank" :x="96" :y="55" :r="22" />
    <text x="136" y="66" font-size="30" font-weight="700" fill="#fff">Halyk + Kaspi: about 57% of sector profit</text>
    <text :x="w + 30" y="66" font-size="28" :fill="C.muted">20+ other banks: 43%</text>
  </svg>
</template>
