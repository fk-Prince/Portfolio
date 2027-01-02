<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { theme } from '../lib/theme'

const canvas = ref(null)
const life = 760
const grow = 60
const longest = 46
let pen
let colours
let frame = 0
let trail = []
let here = null

function size() {
  const scale = Math.min(2, window.devicePixelRatio || 1)
  canvas.value.width = Math.round(canvas.value.clientWidth * scale)
  canvas.value.height = Math.round(canvas.value.clientHeight * scale)
  pen.setTransform(scale, 0, 0, scale, 0, 0)
}

function paint() {
  const style = getComputedStyle(document.documentElement)
  colours = { wall: style.getPropertyValue('--field').trim(), accent: style.getPropertyValue('--accent').trim() }
}

function grid() {
  const maze = document.querySelector('.maze')
  if (!maze) return { left: 0, top: -window.scrollY, unit: 24 }
  const box = maze.getBoundingClientRect()
  return { left: box.left, top: box.top, unit: box.width / maze.viewBox.baseVal.width }
}

function add(x, y, now) {
  const before = trail[trail.length - 2]
  if (before && before.x === x && before.y === y) {
    trail.pop()
    before.born = Math.min(now, before.born + life / 2)
    return
  }
  const last = trail[trail.length - 1]
  trail.push({ x, y, born: last ? Math.min(now + 140, Math.max(now, last.born + 9)) : now })
  if (trail.length > longest) trail.shift()
}

function follow(event) {
  if (event.pointerType !== 'mouse') return
  const now = performance.now()
  const { left, top, unit } = grid()
  const x = (event.clientX - left) / unit - 0.5
  const y = (event.clientY - top) / unit - 0.5
  if (!here || Math.abs(x - here.x) + Math.abs(y - here.y) > 40) {
    here = { x: Math.round(x), y: Math.round(y) }
    trail = []
  }
  if (!trail.length) trail = [{ ...here, born: now }]
  let across = Math.abs(x - here.x) >= Math.abs(y - here.y)
  while (Math.abs(x - here.x) > 0.7 || Math.abs(y - here.y) > 0.7) {
    if (Math.abs(across ? x - here.x : y - here.y) <= 0.7) across = !across
    if (across) here.x += Math.sign(x - here.x)
    else here.y += Math.sign(y - here.y)
    add(here.x, here.y, now)
  }
  if (!frame) frame = requestAnimationFrame(draw)
}

function leave() {
  here = null
}

function draw(now) {
  frame = 0
  pen.clearRect(0, 0, canvas.value.clientWidth, canvas.value.clientHeight)
  trail = trail.filter((spot) => now - spot.born < life)
  if (!trail.length) return
  const { left, top, unit } = grid()
  const middle = (spot) => [left + (spot.x + 0.5) * unit, top + (spot.y + 0.5) * unit]
  const open = new Set()
  trail.forEach((spot, index) => {
    const next = trail[index + 1]
    if (next) open.add(`${spot.x + next.x},${spot.y + next.y}`)
  })
  pen.lineCap = 'butt'
  pen.lineWidth = 1.5
  pen.strokeStyle = colours.wall
  for (const spot of trail) {
    if (now < spot.born) continue
    const [x, y] = middle(spot)
    const half = unit / 2
    pen.globalAlpha = 1 - (now - spot.born) / life
    pen.beginPath()
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      if (open.has(`${spot.x * 2 + a},${spot.y * 2 + b}`)) continue
      pen.moveTo(x + (a || -1) * half, y + (b || -1) * half)
      pen.lineTo(x + (a || 1) * half, y + (b || 1) * half)
    }
    pen.stroke()
  }
  pen.globalAlpha = 1
  pen.lineCap = 'round'
  pen.strokeStyle = colours.accent
  for (let index = 1; index < trail.length; index += 1) {
    const spot = trail[index]
    if (now < spot.born) break
    const from = middle(trail[index - 1])
    const to = middle(spot)
    const part = Math.min(1, (now - spot.born) / grow)
    pen.lineWidth = Math.max(0.4, 4 * (1 - (now - spot.born) / life))
    pen.beginPath()
    pen.moveTo(...from)
    pen.lineTo(from[0] + (to[0] - from[0]) * part, from[1] + (to[1] - from[1]) * part)
    pen.stroke()
  }
  frame = requestAnimationFrame(draw)
}

watch(theme, () => nextTick(paint))

onMounted(() => {
  pen = canvas.value.getContext('2d')
  paint()
  size()
  window.addEventListener('resize', size)
  window.addEventListener('pointermove', follow, { passive: true })
  document.documentElement.addEventListener('pointerleave', leave)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('resize', size)
  window.removeEventListener('pointermove', follow)
  document.documentElement.removeEventListener('pointerleave', leave)
})
</script>

<template>
  <canvas ref="canvas" class="trail" aria-hidden="true" />
</template>

<style scoped>
.trail {
  position: fixed;
  inset: 0;
  z-index: 20;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
