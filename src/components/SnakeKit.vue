<script setup>
import { computed, ref, watchEffect } from 'vue'

const colours = [
  { name: 'Orange', value: '#ff6b3d' },
  { name: 'Peach', value: '#ffb08a' },
  { name: 'Coral', value: '#ff7a70' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Gold', value: '#d4a24c' },
  { name: 'Copper', value: '#b87333' },
  { name: 'Rust', value: '#c2410c' },
  { name: 'Red', value: '#e5484d' },
  { name: 'Rose', value: '#e0567a' },
  { name: 'Violet', value: '#8b6cf0' },
  { name: 'Teal', value: '#2bb3a3' },
  { name: 'Grey', value: '#a9a9a6' },
]
const store = 'snake-kit'
const normal = { colour: '#ff6b3d', strength: 13, width: 0 }

function saved() {
  try {
    return { ...normal, ...JSON.parse(localStorage.getItem(store)) }
  } catch {
    return { ...normal }
  }
}

const open = ref(true)
const said = ref('')
const choice = ref(saved())
const name = computed(() => colours.find((item) => item.value === choice.value.colour)?.name ?? 'Custom')
const size = computed(() => (choice.value.width ? `${choice.value.width}px` : 'clamp(12px, 1.7vw, 24px)'))
const code = computed(() => `--snake: ${choice.value.colour};\n--snake-strength: ${choice.value.strength / 100};\n--snake-width: ${size.value};`)

watchEffect(() => {
  const style = document.documentElement.style
  style.setProperty('--snake', choice.value.colour)
  style.setProperty('--snake-strength', choice.value.strength / 100)
  style.setProperty('--snake-width', size.value)
  localStorage.setItem(store, JSON.stringify(choice.value))
  said.value = ''
})

async function copy() {
  try {
    await navigator.clipboard.writeText(code.value)
    said.value = 'Copied'
  } catch {
    said.value = 'Select the text above to copy it'
  }
}
</script>

<template>
  <aside class="kit" aria-label="Snake colour kit">
    <button class="head" type="button" :aria-expanded="open" @click="open = !open">
      <span class="dot" :style="{ background: choice.colour }" />Snake: {{ name }}<span class="state">{{ open ? 'Hide' : 'Show' }}</span>
    </button>
    <div v-if="open" class="body">
      <div class="colours">
        <button
          v-for="item in colours"
          :key="item.value"
          type="button"
          :title="item.name"
          :aria-label="item.name"
          :aria-pressed="choice.colour === item.value"
          :style="{ background: item.value }"
          @click="choice.colour = item.value"
        />
      </div>
      <label>Any colour<input v-model="choice.colour" type="color" /></label>
      <label>Strength {{ choice.strength }}%<input v-model.number="choice.strength" type="range" min="4" max="50" /></label>
      <label>Width {{ choice.width ? `${choice.width}px` : 'auto' }}<input v-model.number="choice.width" type="range" min="0" max="60" step="2" /></label>
      <pre>{{ code }}</pre>
      <div class="end">
        <button type="button" @click="copy">Copy</button>
        <button type="button" @click="choice = { ...normal }">Reset</button>
        <span role="status">{{ said }}</span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.kit {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 30;
  width: min(270px, 100vw - 32px);
  border: 1px solid var(--wall);
  border-radius: 8px;
  background: var(--raised);
  font-size: 0.9rem;
}

.head {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 44px;
  padding: 0 14px;
  border: 0;
  background: none;
  font-weight: 600;
}

.dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
}

.state {
  margin-left: auto;
  color: var(--quiet);
  font-weight: 400;
}

.body {
  display: grid;
  gap: 12px;
  padding: 4px 14px 14px;
}

.colours {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 8px;
}

.colours button {
  height: 32px;
  padding: 0;
  border: 0;
  border-radius: 6px;
}

.colours button[aria-pressed='true'] {
  outline: 2px solid var(--ink);
  outline-offset: 2px;
}

label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

input[type='range'] {
  width: 120px;
  accent-color: var(--accent);
}

input[type='color'] {
  width: 44px;
  height: 28px;
  padding: 0;
  border: 0;
  background: none;
}

pre {
  margin: 0;
  padding: 10px;
  border-radius: 6px;
  background: var(--ground);
  font-size: 0.72rem;
  white-space: pre-wrap;
}

.end {
  display: flex;
  align-items: center;
  gap: 8px;
}

.end button {
  min-height: 34px;
  padding: 0 12px;
  border: 1px solid var(--field);
  border-radius: 6px;
  background: none;
}
</style>
