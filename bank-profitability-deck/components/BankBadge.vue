<script setup lang="ts">
import { computed } from 'vue'
import { BANKS, logoFor } from '../utils/banks'
const props = withDefaults(defineProps<{ bank: string; size?: number; label?: boolean }>(), { size: 34, label: false })
const b = computed(() => BANKS[props.bank])
const logo = computed(() => (b.value ? logoFor(b.value.slug) : undefined))
</script>

<template>
  <span class="bb" :style="{ gap: size * 0.35 + 'px' }">
    <img v-if="logo" :src="logo" :style="{ width: size + 'px', height: size + 'px' }" class="bb-logo" />
    <span v-else-if="b" class="bb-dot" :style="{ width: size + 'px', height: size + 'px', background: b.color, fontSize: size * 0.5 + 'px' }">{{ b.mark }}</span>
    <span v-if="label">{{ bank }}</span>
  </span>
</template>

<style scoped>
.bb { display: inline-flex; align-items: center; vertical-align: middle; }
.bb-dot { border-radius: 50%; color: #fff; font-weight: 700; display: inline-flex; align-items: center; justify-content: center; letter-spacing: 0; flex: none; }
.bb-logo { object-fit: contain; border-radius: 8px; flex: none; }
</style>
