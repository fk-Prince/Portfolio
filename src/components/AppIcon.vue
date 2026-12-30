<script setup>
import { computed } from 'vue'

const files = import.meta.glob('../icons/*.svg', { query: '?raw', import: 'default', eager: true })
const props = defineProps({ name: { type: String, required: true } })
const markup = computed(() => files[`../icons/${props.name}.svg`] ?? '')
</script>

<template>
  <span class="icon" aria-hidden="true" v-html="markup" />
</template>

<style scoped>
.icon {
  display: inline-grid;
  flex: none;
  width: 1.2em;
  height: 1.2em;
}

.icon :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
