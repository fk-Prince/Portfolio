<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { closePopup, openPopup, popup } from '../lib/popup'
import { imageUrl } from '../lib/image'
import AppIcon from './AppIcon.vue'

const box = ref(null)
const frame = ref(null)
const big = ref(false)
const project = computed(() => popup.value?.project)
const playing = computed(() => popup.value?.kind === 'video')
const item = computed(() => (playing.value ? project.value.clip : project.value?.screens[0]))
const ratio = computed(() => (item.value ? item.value.size[0] / item.value.size[1] : 2))
const page = document.documentElement

watch(popup, async (now, before) => {
  big.value = false
  if (now && !before) {
    page.classList.add('held')
    await nextTick()
    box.value.showModal()
  }
  if (!now && before) page.classList.remove('held')
})

async function zoom() {
  big.value = !big.value
  await nextTick()
  const view = frame.value
  view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2
}

function outside(event) {
  if (event.target === box.value) box.value.close()
}
</script>

<template>
  <dialog v-if="popup" ref="box" class="popup" :aria-label="`${project.name}, ${playing ? 'video' : 'photo'}`" :style="{ '--ratio': ratio, '--most': `${item.size[0] * 1.5}px` }" @click="outside" @close="closePopup">
    <div class="inside">
      <div class="top">
        <h2>{{ project.name }}</h2>
        <button class="close" type="button" aria-label="Close" @click="box.close()"><AppIcon name="close" /></button>
      </div>
      <div ref="frame" class="frame" :class="{ big, logo: item.logo }" :tabindex="big ? 0 : undefined">
        <img :key="item.image" :src="imageUrl(item.image)" :width="item.size[0]" :height="item.size[1]" :alt="item.alt" />
      </div>
      <div class="bottom">
        <template v-if="project.clip">
          <button type="button" :aria-pressed="!playing" @click="openPopup(project, 'photo')"><AppIcon name="image" /><span>Photo</span></button>
          <button type="button" :aria-pressed="playing" @click="openPopup(project, 'video')"><AppIcon name="play" /><span>Video</span></button>
        </template>
        <button v-if="!item.logo" class="zoom" type="button" @click="zoom"><AppIcon name="expand" /><span>{{ big ? 'Fit to screen' : 'Make it bigger' }}</span></button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.popup {
  width: min(1280px, 100vw - 24px, var(--most), (100dvh - 176px) * var(--ratio));
  min-width: min(340px, 100vw - 24px);
  max-width: none;
  max-height: none;
  margin: auto;
  padding: 0;
  border: 0;
  background: none;
  color: var(--ink);
  overflow: visible;
  cursor: var(--arrow);
}

.popup::backdrop {
  background: rgb(0 0 0 / 0.8);
  animation: dim 160ms linear;
}

.inside {
  padding: 4px 16px 10px;
  border: 1px solid var(--wall);
  border-radius: 12px;
  background: var(--ground);
}

.popup[open] .inside {
  animation: grow 260ms var(--ease);
}

.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 56px;
}

h2 {
  font-size: 1.4rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}

button {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--quiet);
  font-weight: 600;
}

button:hover,
button[aria-pressed='true'] {
  color: var(--ink);
}

button[aria-pressed='true'] .icon {
  color: var(--accent);
}

button[aria-pressed='true'] span:last-child {
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.4em;
}

.close {
  justify-content: center;
  width: 44px;
  margin-right: -10px;
  color: var(--ink);
  font-size: 1.3rem;
}

.close:hover {
  color: var(--accent);
}

.frame {
  overflow: hidden;
  border-radius: 8px;
  background: var(--raised);
}

.frame.logo {
  padding: 16% 20%;
  background: #2e0719;
}

.frame img {
  width: 100%;
  height: auto;
}

.bottom {
  display: flex;
  flex-wrap: wrap;
  gap: 0 20px;
  min-height: 6px;
  margin-top: 4px;
}

.zoom {
  display: none;
}

@media (max-width: 700px) {
  .inside {
    padding-inline: 12px;
  }

  .bottom {
    font-size: 1rem;
  }
}

@media (max-width: 700px) and (orientation: portrait) {
  .zoom {
    display: inline-flex;
    margin-left: auto;
  }

  .frame.big {
    overflow-x: auto;
    overscroll-behavior: contain;
  }

  .frame.big img {
    width: auto;
    max-width: none;
    height: min(56dvh, 480px);
  }
}

@keyframes dim {
  from {
    opacity: 0;
  }
}

@keyframes grow {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
}
</style>
