<script setup lang="ts">
// A gold coin with a dollar sign. variant: gold | green | red | light
const props = withDefaults(defineProps<{ size?: number; variant?: string }>(), { size: 56, variant: 'gold' })
const fills: Record<string, [string, string, string]> = {
  gold: ['#C99A2E', '#E2BE5A', '#6E4F0C'],
  green: ['#1F6B3A', '#3E8E50', '#F5F3EA'],
  red: ['#C0392B', '#D9604F', '#FFFFFF'],
  light: ['#85BB65', '#A8D18D', '#0F2A1C'],
}
const f = fills[props.variant] || fills.gold
</script>
<template>
  <svg :width="size" :height="size" viewBox="0 0 64 64" style="vertical-align:middle;flex:none">
    <circle cx="32" cy="32" r="31" :fill="f[0]" />
    <circle cx="32" cy="32" r="25" fill="none" :stroke="f[1]" stroke-width="3" />
    <text x="32" y="44" text-anchor="middle" font-size="34" font-weight="700" :fill="f[2]" font-family="Inter, sans-serif">$</text>
  </svg>
</template>
