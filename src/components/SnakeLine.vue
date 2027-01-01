<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { height, path, width } from '../lib/snake'

const line = ref(null)
let watcher

onMounted(() => {
  watcher = new ResizeObserver(([entry]) => {
    width.value = Math.round(entry.contentRect.width)
    height.value = Math.round(entry.contentRect.height)
  })
  watcher.observe(line.value)
})

onBeforeUnmount(() => watcher?.disconnect())
</script>

<template>
  <div ref="line" class="snake" aria-hidden="true">
    <svg width="100%" height="100%"><path class="snake-path" :d="path" /></svg>
  </div>
</template>

<style scoped>
.snake {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

svg {
  display: block;
}
</style>
