<script setup lang="ts">
import { C } from '../utils/palette'
import SvgBadge from './SvgBadge.vue'
const banks = ['Halyk Bank', 'Kaspi Bank', 'Bank CenterCredit', 'Otbasy Bank', 'ForteBank', 'Jusan Bank', 'Eurasian Bank', 'Bereke Bank', 'Bank RBK']
const years = [2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025]
const L = 250, cs = 56, top = 34
</script>
<template>
  <svg :viewBox="`0 0 ${L + cs * 8} ${top + cs * 9 + 4}`" width="100%">
    <text v-for="(y, j) in years" :key="y" :x="L + cs * j + cs / 2" y="22" text-anchor="middle" font-size="16" :fill="C.muted">{{ String(y).slice(2) }}</text>
    <g v-for="(b, i) in banks" :key="b">
      <SvgBadge :bank="b" :x="16" :y="top + cs * i + cs / 2" :r="15" />
      <text :x="42" :y="top + cs * i + cs / 2 + 7" font-size="20" :fill="C.ink">{{ b }}</text>
      <rect v-for="(y, j) in years" :key="y" :x="L + cs * j + 4" :y="top + cs * i + 4" :width="cs - 8" :height="cs - 8" rx="5" :fill="C.money" />
    </g>
  </svg>
</template>
