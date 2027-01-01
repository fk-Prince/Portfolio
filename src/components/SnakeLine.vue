<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { height, letter, path, photo, width } from '../lib/snake'

const route = useRoute()
const mark = computed(() => (route.path === '/' ? letter.value : null))
const line = ref(null)
let watcher

function measure() {
  const box = line.value.getBoundingClientRect()
  const face = document.querySelector('.face')
  width.value = Math.round(box.width)
  height.value = Math.round(box.height)
  if (!face || !matchMedia('(max-width: 860px)').matches) {
    photo.value = null
    return
  }
  const spot = face.getBoundingClientRect()
  photo.value = { left: spot.left - box.left, top: spot.top - box.top, size: spot.height }
}

watch(() => route.path, measure, { flush: 'post' })

onMounted(() => {
  watcher = new ResizeObserver(measure)
  watcher.observe(line.value)
})

onBeforeUnmount(() => watcher?.disconnect())
</script>

<template>
  <div ref="line" class="snake" aria-hidden="true">
    <svg width="100%" height="100%">
      <template v-if="mark">
        <clipPath id="snake-upper"><rect v-bind="mark.upper" :transform="mark.place" /></clipPath>
        <mask id="snake-over" maskUnits="userSpaceOnUse" x="0" y="0" :width="width" :height="height">
          <rect :width="width" :height="height" fill="#fff" />
          <g clip-path="url(#snake-upper)"><path class="gap" :d="path" /></g>
        </mask>
        <mask id="snake-under" maskUnits="userSpaceOnUse" x="0" y="0" :width="width" :height="height">
          <rect :width="width" :height="height" fill="#fff" />
          <path class="gap" :d="mark.front" :transform="mark.place" />
        </mask>
        <g mask="url(#snake-over)"><path class="snake-path letter" :d="mark.shape" :transform="mark.place" /></g>
      </template>
      <g :mask="mark ? 'url(#snake-under)' : undefined"><path class="snake-path" :d="path" /></g>
    </svg>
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

.letter {
  stroke: var(--ink);
}

.gap {
  fill: none;
  stroke: #000;
  stroke-width: calc(var(--snake-width) * 1.5);
}
</style>
