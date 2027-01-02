<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { person, cvUrl } from '../data/site'
import { path } from '../lib/snake'
import { switchTheme, theme } from '../lib/theme'
import AppIcon from './AppIcon.vue'

const items = [
  { label: 'Projects', id: 'projects', href: '/projects' },
  { label: 'Skills', id: 'skills', href: '/#skills' },
  { label: 'Contact', id: 'contact', href: '/#contact' },
]
const route = useRoute()
const links = ref([])
const current = ref('')
const mark = ref({ x: 0, width: 0 })
const strip = ref(null)

function place() {
  const link = links.value[items.findIndex((item) => item.id === current.value)]
  mark.value = link ? { x: link.offsetLeft, width: link.offsetWidth } : { x: mark.value.x, width: 0 }
}

function slide() {
  strip.value?.setAttribute('transform', `translate(0 ${-Math.max(0, window.scrollY)})`)
}

function find() {
  const line = window.innerHeight * 0.45
  let found = ''
  for (const item of items) {
    const section = document.getElementById(item.id)
    if (section && section.getBoundingClientRect().top <= line) found = item.id
  }
  if (route.path === '/projects') found = 'projects'
  else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) found = 'contact'
  if (found === current.value) return
  current.value = found
  place()
}

watch(() => route.path, find, { flush: 'post' })

onMounted(async () => {
  slide()
  window.addEventListener('scroll', slide, { passive: true })
  window.addEventListener('scroll', find, { passive: true })
  window.addEventListener('resize', place, { passive: true })
  await document.fonts.ready
  await nextTick()
  find()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', slide)
  window.removeEventListener('scroll', find)
  window.removeEventListener('resize', place)
})
</script>

<template>
  <header>
    <svg class="strip" width="100%" height="100%" aria-hidden="true"><path ref="strip" class="snake-path" :d="path" /></svg>
    <div class="wrap bar">
      <a class="name" href="/#top" :aria-label="person.name"><AppIcon name="ps" /></a>
      <nav aria-label="Page">
        <a
          v-for="item in items"
          :key="item.id"
          ref="links"
          :href="item.href"
          :aria-current="current !== item.id ? undefined : route.path === item.href ? 'page' : 'true'"
        >{{ item.label }}</a>
        <a class="cv" :href="cvUrl" download aria-label="Download CV">CV<AppIcon name="download" /></a>
        <span class="mark" aria-hidden="true" :style="{ transform: `translateX(${mark.x}px) scaleX(${mark.width / 100})` }" />
      </nav>
      <button class="theme" type="button" :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'" @click="switchTheme"><AppIcon :name="theme === 'dark' ? 'sun' : 'moon'" /></button>
    </div>
  </header>
</template>

<style scoped>
header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--ground);
}

.strip {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 68px;
  font-weight: 600;
}

a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  text-decoration: none;
  white-space: nowrap;
}

.name .icon {
  width: 42px;
  height: 42px;
}

nav {
  position: relative;
  margin-left: auto;
  display: flex;
  gap: clamp(14px, 2.6vw, 36px);
}

.theme {
  display: inline-grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-right: -11px;
  padding: 0;
  border: 0;
  background: none;
  font-size: 1.15rem;
}

.theme:hover {
  color: var(--accent);
}

.cv {
  gap: 0.45em;
}

.mark {
  position: absolute;
  left: 0;
  bottom: 4px;
  width: 100px;
  height: 3px;
  background: var(--accent);
  transform-origin: 0 50%;
  transition: transform 460ms var(--ease);
}

@media (max-width: 400px) {
  .bar {
    font-size: 0.95rem;
  }

  nav {
    gap: 12px;
  }
}

@media (max-width: 350px) {
  .bar {
    gap: 8px;
    font-size: 0.85rem;
  }

  nav {
    gap: 9px;
  }

  .cv .icon {
    display: none;
  }

  .theme {
    width: 36px;
    margin-right: -8px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mark {
    transition: none;
  }
}
</style>
