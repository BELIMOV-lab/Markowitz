<script setup lang="ts">
import { computed } from 'vue'
import { useNav, useSlideContext } from '@slidev/client'
import { SPEAKERS } from '../utils/speakers'

const { $frontmatter } = useSlideContext()
const { currentSlideNo, total } = useNav()
const fm = computed(() => $frontmatter as Record<string, any>)
const pct = computed(() => (100 * currentSlideNo.value) / total.value)
const label = computed(() => {
  if (fm.value.backup) return { a: 'Backup', b: fm.value.backup }
  if (fm.value.speaker) return { a: `Speaker ${fm.value.speaker}`, b: SPEAKERS[fm.value.speaker] }
  return null
})
</script>

<template>
  <div class="page" :class="{ dark: fm.dark }">
    <slot />
    <div class="foot" v-if="!fm.hideFoot">
      <span><template v-if="label">{{ label.a }}<b>{{ label.b }}</b></template></span>
      <span>{{ currentSlideNo }}</span>
    </div>
    <div class="progress"><i :style="{ width: pct + '%' }" /></div>
  </div>
</template>
