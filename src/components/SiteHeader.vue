<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { person, resumeUrl } from '../data/site'
import AppIcon from './AppIcon.vue'

const items = [
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
]
const links = ref([])
const current = ref('')
const mark = ref({ x: 0, width: 0 })

function place() {
  const link = links.value[items.findIndex((item) => item.id === current.value)]
  mark.value = link ? { x: link.offsetLeft, width: link.offsetWidth } : { x: mark.value.x, width: 0 }
}

function find() {
  const line = window.innerHeight * 0.45
  let found = ''
  for (const item of items) {
    const section = document.getElementById(item.id)
    if (section && section.getBoundingClientRect().top <= line) found = item.id
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) found = 'contact'
  if (found === current.value) return
  current.value = found
  place()
}

onMounted(async () => {
  window.addEventListener('scroll', find, { passive: true })
  window.addEventListener('resize', place, { passive: true })
  await document.fonts.ready
  await nextTick()
  find()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', find)
  window.removeEventListener('resize', place)
})
</script>

<template>
  <header>
    <div class="wrap bar">
      <a class="name" href="#top" :aria-label="person.name"><AppIcon name="ps" /><span>{{ person.name }}</span></a>
      <nav aria-label="Page">
        <a
          v-for="item in items"
          :key="item.id"
          ref="links"
          :href="`#${item.id}`"
          :aria-current="current === item.id ? 'true' : undefined"
        >{{ item.label }}</a>
        <a class="resume" :href="resumeUrl" download aria-label="Download resume">Resume<AppIcon name="download" /></a>
        <span class="mark" aria-hidden="true" :style="{ transform: `translateX(${mark.x}px) scaleX(${mark.width / 100})` }" />
      </nav>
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

.name {
  gap: 12px;
}

.name .icon {
  width: 32px;
  height: 32px;
}

nav {
  position: relative;
  display: flex;
  gap: clamp(14px, 2.6vw, 36px);
}

.resume {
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

@media (max-width: 520px) {
  .resume {
    display: none;
  }
}

@media (max-width: 400px) {
  .bar {
    font-size: 0.95rem;
  }

  nav {
    gap: 12px;
  }

  .name {
    gap: 9px;
  }

  .name .icon {
    width: 28px;
    height: 28px;
  }
}

@media (max-width: 370px) {
  .name span:last-child {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mark {
    transition: none;
  }
}
</style>
