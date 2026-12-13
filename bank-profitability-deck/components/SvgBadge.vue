<script setup lang="ts">
import { computed } from 'vue'
import { BANKS, logoFor } from '../utils/banks'
const props = defineProps<{ bank: string; x: number; y: number; r?: number }>()
const R = computed(() => props.r ?? 16)
const b = computed(() => BANKS[props.bank])
const logo = computed(() => (b.value ? logoFor(b.value.slug) : undefined))
</script>
<template>
  <g v-if="b">
    <image v-if="logo" :href="logo" :x="x - R" :y="y - R" :width="2 * R" :height="2 * R" preserveAspectRatio="xMidYMid meet" />
    <template v-else>
      <circle :cx="x" :cy="y" :r="R" :fill="b.color" />
      <text :x="x" :y="y + R * 0.36" text-anchor="middle" :font-size="R * 1.05" font-weight="700" fill="#fff">{{ b.mark }}</text>
    </template>
  </g>
</template>
