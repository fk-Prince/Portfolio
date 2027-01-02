<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { createMaze } from '../lib/maze'
import { homeProjects as projects } from '../data/site'
import { imageSet, imageUrl, stageSizes } from '../lib/image'
import AppIcon from './AppIcon.vue'
import ProjectStage from './ProjectStage.vue'

const board = ref(null)
const list = ref(null)
const tabs = ref([])
const trace = ref(null)
const width = ref(1280)
const names = ref([])
const listWidth = ref(0)
const chosen = ref(0)
const shown = ref(0)
const connected = ref(true)
const round = ref(0)
const progress = ref(1)
const head = ref(null)
const old = ref('')
const oldKey = ref(0)

const wide = computed(() => width.value >= 860)
const cell = computed(() => (wide.value ? 24 : 16))
const rows = projects.length * 3
const cols = computed(() => {
  if (wide.value) return width.value < 1080 ? 8 : 10
  const room = width.value - Math.max(120, ...names.value) - 34
  return Math.min(24, Math.max(6, Math.floor(room / cell.value)))
})
const exit = computed(() => (wide.value ? { side: 'right', at: 5 } : { side: 'bottom', at: Math.floor(cols.value / 2) }))
const maze = computed(() =>
  createMaze({ cols: cols.value, rows, entrances: projects.map((item, index) => index * 3 + 1), exit: exit.value }),
)
const route = computed(() => {
  const points = maze.value.routes[chosen.value]
  const y = points[0][1]
  const last = points[points.length - 1]
  const lead = (listWidth.value + 20 - (names.value[chosen.value] ?? listWidth.value) - 12) / cell.value
  const tail = wide.value ? `H${cols.value + 24 / cell.value}` : `V${rows + 24 / cell.value}`
  return `M${(-lead).toFixed(2)} ${y}L${points.map(([a, b]) => `${a} ${b}`).join('L')}L${last[0]} ${last[1]}${tail}`
})

let frame = 0
let hover = 0
let resizer
let watcher

function run() {
  cancelAnimationFrame(frame)
  if (!trace.value) {
    progress.value = 1
    head.value = null
    connect()
    return
  }
  const length = trace.value.getTotalLength()
  const time = Math.min(420, 160 + length * 4)
  const begin = performance.now()
  const tick = (now) => {
    const part = Math.min(1, (now - begin) / time)
    const eased = 1 - (1 - part) ** 2.2
    progress.value = eased
    const point = trace.value.getPointAtLength(length * eased)
    head.value = [point.x, point.y]
    if (part < 1) {
      frame = requestAnimationFrame(tick)
      return
    }
    head.value = null
    connect()
  }
  progress.value = 0
  frame = requestAnimationFrame(tick)
}

function connect() {
  shown.value = chosen.value
  connected.value = true
  round.value += 1
}

function preload() {
  for (const project of projects) {
    for (const screen of project.screens ?? []) {
      const image = new Image()
      if (!screen.logo && !screen.single) {
        image.sizes = stageSizes
        image.srcset = imageSet(screen.image)
      } else image.src = imageUrl(screen.image)
    }
  }
}

async function choose(index) {
  clearTimeout(hover)
  if (index === chosen.value) return
  old.value = connected.value ? route.value : ''
  oldKey.value += 1
  chosen.value = index
  connected.value = false
  progress.value = 0
  await nextTick()
  run()
}

function point(event, index) {
  if (event.pointerType !== 'mouse') return
  clearTimeout(hover)
  hover = setTimeout(() => choose(index), 80)
}

const leave = () => clearTimeout(hover)

function move(event) {
  const last = projects.length - 1
  const next = {
    ArrowDown: chosen.value === last ? 0 : chosen.value + 1,
    ArrowUp: chosen.value === 0 ? last : chosen.value - 1,
    Home: 0,
    End: last,
  }[event.key]
  if (next === undefined) return
  event.preventDefault()
  choose(next)
  tabs.value[next].focus()
}

function measure() {
  if (!board.value) return
  width.value = board.value.clientWidth
  listWidth.value = list.value.offsetWidth
  names.value = tabs.value.map((tab) => Math.ceil(tab.firstElementChild.getBoundingClientRect().width))
}

onMounted(async () => {
  measure()
  resizer = new ResizeObserver(() => requestAnimationFrame(measure))
  resizer.observe(board.value)
  resizer.observe(list.value)
  await document.fonts.ready
  await nextTick()
  measure()
  watcher = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      watcher.disconnect()
      preload()
      if (!connected.value) return
      connected.value = false
      run()
    },
    { threshold: 0.35 },
  )
  watcher.observe(list.value)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(hover)
  resizer?.disconnect()
  watcher?.disconnect()
})
</script>

<template>
  <section id="projects" class="wrap projects" aria-labelledby="projects-title">
    <div class="head">
      <div>
        <h2 id="projects-title">Projects</h2>
        <p class="quiet">Pick a name. Its project opens when the line gets through.</p>
      </div>
      <a class="outline all" href="/projects">View all projects<AppIcon name="arrow-right" /></a>
    </div>

    <div ref="board" class="board" :class="{ wide }" :style="{ '--cell': `${cell}px`, '--maze': `${cols * cell}px` }">
      <div ref="list" class="names" role="tablist" aria-label="Projects" aria-orientation="vertical" @keydown="move">
        <button
          v-for="(project, index) in projects"
          :id="`pick-${project.id}`"
          :key="project.id"
          ref="tabs"
          type="button"
          role="tab"
          aria-controls="stage"
          :aria-selected="chosen === index"
          :tabindex="chosen === index ? 0 : -1"
          @click="choose(index)"
          @pointerenter="point($event, index)"
          @pointerleave="leave"
        ><span>{{ project.name }}</span></button>
      </div>

      <svg class="maze" :viewBox="`0 0 ${cols} ${rows}`" :width="cols * cell" :height="rows * cell" aria-hidden="true">
        <path class="walls" :d="maze.walls" />
        <path v-if="old" :key="oldKey" class="route old" :d="old" />
        <path ref="trace" class="route" :d="route" pathLength="1" :style="{ strokeDashoffset: 1 - progress, opacity: progress > 0 ? 1 : 0 }" />
        <circle v-if="head" class="head-dot" :cx="head[0]" :cy="head[1]" :r="5.5 / cell" />
      </svg>

      <ProjectStage
        id="stage"
        role="tabpanel"
        :aria-labelledby="`pick-${projects[shown].id}`"
        :project="projects[shown]"
        :waiting="!connected"
        :round="round"
        :side="wide ? 'left' : 'top'"
      />
    </div>
  </section>
</template>

<style scoped>
.projects {
  margin-top: var(--gap);
}

.head {
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
  gap: 20px 32px;
}

.all .icon {
  color: var(--accent);
  transition: transform 260ms var(--ease);
}

.all:hover .icon {
  transform: translateX(4px);
}

.head .quiet {
  margin-top: 12px;
}

.board {
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--maze);
  column-gap: 20px;
  margin-top: clamp(28px, 4vw, 52px);
}

.board.wide {
  grid-template-columns: max-content var(--maze) minmax(0, 1fr);
}

.names {
  display: grid;
  grid-auto-rows: calc(var(--cell) * 3);
  align-content: start;
}

.names button {
  padding: 0;
  border: 0;
  background: none;
  color: var(--quiet);
  font-size: 1.15rem;
  font-weight: 650;
  letter-spacing: -0.03em;
  line-height: 1.1;
  text-align: left;
  white-space: nowrap;
  cursor: var(--arrow-link);
  transition: color 180ms;
}

.wide .names button {
  font-size: clamp(1.7rem, 2.7vw, 2.4rem);
}

.names button:hover {
  color: var(--ink);
}

.names button[aria-selected='true'] {
  color: var(--accent);
}

.maze {
  display: block;
  overflow: visible;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  pointer-events: none;
}

.walls {
  stroke: var(--wall);
  stroke-width: 1.5px;
  vector-effect: non-scaling-stroke;
}

.route {
  stroke: var(--accent);
  stroke-width: calc(4 / 24);
  stroke-dasharray: 1;
}

.board:not(.wide) .route {
  stroke-width: calc(3.5 / 16);
}

.old {
  stroke-dasharray: none;
  animation: fade 140ms linear forwards;
}

.head-dot {
  fill: var(--accent);
}

@keyframes fade {
  to {
    opacity: 0;
  }
}

.board:not(.wide) > :last-child {
  grid-column: 1 / -1;
  margin-top: 24px;
}
</style>
