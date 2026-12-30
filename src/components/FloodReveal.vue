<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { flood } from '../lib/maze'

const props = defineProps({
  cols: { type: Number, required: true },
  rows: { type: Number, required: true },
  start: { type: Number, required: true },
  seed: { type: Number, default: 5 },
  time: { type: Number, default: 900 },
})

const cells = flood(props)
const fade = computed(() => Math.min(260, Math.round(props.time * 0.5)))
const done = ref(false)
let timer = 0

onMounted(() => {
  timer = setTimeout(() => {
    done.value = true
  }, props.time + fade.value + 60)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <svg v-if="!done" class="flood" :viewBox="`0 0 ${cols} ${rows}`" :style="{ '--fade': `${fade}ms` }" preserveAspectRatio="none" aria-hidden="true">
    <rect
      v-for="cell in cells"
      :key="`${cell.x}-${cell.y}`"
      :x="cell.x - 0.01"
      :y="cell.y - 0.01"
      width="1.02"
      height="1.02"
      :style="{ animationDelay: `${Math.round(cell.at * time)}ms` }"
    />
  </svg>
</template>

<style scoped>
.flood {
  position: absolute;
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  pointer-events: none;
}

rect {
  fill: var(--ground);
  animation: clear var(--fade) ease-out both;
}

@keyframes clear {
  0% {
    fill: var(--ground);
    opacity: 1;
  }

  35% {
    fill: var(--accent);
    opacity: 0.9;
  }

  100% {
    fill: var(--accent);
    opacity: 0;
  }
}
</style>
