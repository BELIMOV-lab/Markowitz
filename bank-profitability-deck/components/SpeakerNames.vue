<script setup lang="ts">
import { SPEAKERS } from '../utils/speakers'
const names = Object.values(SPEAKERS)
</script>
<template>
  <div style="display:flex;gap:56px;font-size:26px">
    <span v-for="n in names" :key="n">{{ n }}</span>
  </div>
</template>
