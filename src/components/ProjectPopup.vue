<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { closePopup, openPopup, popup } from '../lib/popup'
import { imageUrl, videoUrl } from '../lib/image'
import { mediaOf, stripOf } from '../lib/media'
import AppIcon from './AppIcon.vue'

const box = ref(null)
const frame = ref(null)
const big = ref(false)
const project = computed(() => popup.value?.project)
const room = ref(6)
const items = computed(() => (project.value ? mediaOf(project.value) : []))
const index = computed(() => popup.value?.index ?? 0)
const item = computed(() => items.value[index.value])
const strip = computed(() => stripOf(items.value.length, index.value, room.value))
const thumbs = computed(() => items.value.slice(strip.value.start, strip.value.end).map((media, place) => ({ media, at: strip.value.start + place })))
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

function fit() {
  room.value = window.innerWidth < 700 ? 4 : 6
}

function show(at) {
  const count = items.value.length
  openPopup(project.value, (at + count) % count)
}

function step(event, by) {
  if (items.value.length < 2 || event.target.tagName === 'VIDEO') return
  event.preventDefault()
  show(index.value + by)
}

onMounted(() => {
  fit()
  window.addEventListener('resize', fit)
})

onBeforeUnmount(() => window.removeEventListener('resize', fit))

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
  <dialog v-if="popup" ref="box" class="popup" :class="{ many: items.length > 1 }" :aria-label="`${project.name}, ${item.playable ? 'video' : 'photo'}`" :style="{ '--ratio': ratio, '--most': `${item.size[0] * 1.5}px` }" @click="outside" @close="closePopup" @keydown.left="step($event, -1)" @keydown.right="step($event, 1)">
    <div class="inside">
      <div class="top">
        <h2>{{ project.name }}</h2>
        <button class="close" type="button" aria-label="Close" @click="box.close()"><AppIcon name="close" /></button>
      </div>
      <div ref="frame" class="frame" :class="{ big, logo: item.logo }" :tabindex="big ? 0 : undefined">
        <video v-if="item.video" :key="item.video" :src="videoUrl(item.video)" :poster="imageUrl(item.thumb)" :width="item.size[0]" :height="item.size[1]" :aria-label="item.alt" autoplay muted loop playsinline controls />
        <img v-else :key="item.image" :src="imageUrl(item.image)" :width="item.size[0]" :height="item.size[1]" :alt="item.alt" />
      </div>
      <div class="bottom">
        <div v-if="items.length > 1" class="strip" role="group" :aria-label="`${project.name} videos and photos`">
          <button class="move back" type="button" aria-label="Previous" @click="show(index - 1)"><AppIcon name="arrow-right" /></button>
          <button v-for="{ media, at } in thumbs" :key="at" class="thumb" type="button" :aria-pressed="at === index" :aria-label="`${media.playable ? 'Video' : 'Photo'} ${at + 1} of ${items.length}`" @click="show(at)">
            <img :src="imageUrl(media.thumb ?? media.image)" alt="" />
            <span v-if="media.playable" class="mark"><AppIcon name="play" /></span>
          </button>
          <button v-if="strip.rest" class="thumb rest" type="button" :aria-label="`Show ${strip.rest} more`" @click="show(strip.end)">+{{ strip.rest }}</button>
          <button class="move" type="button" aria-label="Next" @click="show(index + 1)"><AppIcon name="arrow-right" /></button>
        </div>
        <button v-if="!item.logo" class="zoom" type="button" @click="zoom"><AppIcon name="expand" /><span>{{ big ? 'Fit to screen' : 'Make it bigger' }}</span></button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.popup {
  --bars: 176px;
  width: min(1280px, 100vw - 24px, var(--most), (100dvh - var(--bars)) * var(--ratio));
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

.popup.many {
  --bars: 210px;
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

button:hover {
  color: var(--ink);
}

.strip {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 0;
  padding-block: 8px 2px;
}

.move {
  flex: none;
  justify-content: center;
  width: 44px;
  font-size: 1.3rem;
}

.back .icon {
  transform: scaleX(-1);
}

.thumb {
  position: relative;
  flex: 0 1 108px;
  justify-content: center;
  min-width: 0;
  height: 58px;
  overflow: hidden;
  border: 2px solid var(--wall);
  border-radius: 6px;
  background: var(--raised);
  color: var(--ink);
}

.thumb:hover {
  border-color: var(--quiet);
}

.thumb[aria-pressed='true'] {
  border-color: var(--accent);
}

.thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 0;
}

.mark {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgb(0 0 0 / 0.45);
  color: #f5f5f3;
  font-size: 1.1rem;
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

.frame video,
.frame img {
  display: block;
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

  .popup.many {
    --bars: 250px;
  }

  .strip {
    flex-basis: 100%;
    gap: 6px;
  }

  .move {
    width: 40px;
  }

  .thumb {
    height: 46px;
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

  .frame.big video,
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
