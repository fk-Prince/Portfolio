<script setup>
import { computed, ref, watch } from 'vue'
import { imageSet, imageUrl, stageSizes } from '../lib/image'
import AppIcon from './AppIcon.vue'
import FloodReveal from './FloodReveal.vue'
import OutLink from './OutLink.vue'

const props = defineProps({
  project: { type: Object, required: true },
  waiting: { type: Boolean, default: false },
  round: { type: Number, default: 0 },
  side: { type: String, default: 'left' },
})

const picked = ref(0)
const playing = ref(false)
const turns = ref(0)
const columns = 16
const lines = 8
const door = computed(() => (props.side === 'left' ? 2 * columns : columns / 2))
const screen = computed(() => props.project.screens?.[picked.value])

function pick(index) {
  if (picked.value === index) return
  picked.value = index
  turns.value += 1
}

watch(
  () => props.project.id,
  () => {
    picked.value = 0
    playing.value = false
  },
  { flush: 'sync' },
)
</script>

<template>
  <div class="stage" :class="[side, { waiting }]">
    <Transition name="open" :duration="{ enter: 240, leave: 90 }">
      <div :key="project.id" class="inside">
        <div class="picture" :class="{ logo: screen?.logo, text: project.systems }">
          <ul v-if="project.systems">
            <li v-for="system in project.systems" :key="system.name">
              <strong>{{ system.name }}</strong>
              <span class="quiet">{{ system.text }}</span>
            </li>
          </ul>
          <img v-else-if="playing" :src="imageUrl(project.clip.image)" :alt="project.clip.alt" />
          <img
            v-else
            :key="screen.image"
            :src="imageUrl(screen.image)"
            :srcset="screen.logo || screen.single ? undefined : imageSet(screen.image)"
            :sizes="stageSizes"
            :alt="screen.alt"
          />
          <FloodReveal v-if="round + turns > 0" :key="`${round}-${turns}`" :cols="columns" :rows="lines" :start="door" :time="340" />
        </div>

        <div v-if="project.screens?.length > 1" class="screens" role="group" :aria-label="`${project.name} screens`">
          <button v-for="(item, index) in project.screens" :key="item.name" type="button" :aria-pressed="picked === index" @click="pick(index)"><AppIcon :name="item.icon" /><span>{{ item.name }}</span></button>
        </div>

        <div class="about">
          <div class="story">
            <h3>{{ project.text }}</h3>
            <p v-if="screen" class="quiet">{{ screen.text }}</p>
          </div>
          <div class="facts">
            <p>{{ project.role }}</p>
            <p class="quiet">{{ project.stack }}</p>
            <p v-if="project.note" class="quiet">{{ project.note }}</p>
            <button v-if="project.clip" class="text-button" type="button" @click="playing = !playing"><AppIcon :name="playing ? 'square' : 'play'" />{{ playing ? 'Stop the clip' : 'Watch it played' }}</button>
            <OutLink v-if="project.repo" :href="project.repo">See the code</OutLink>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.stage {
  position: relative;
  display: grid;
  align-content: start;
  min-height: 640px;
  transition: opacity 110ms linear;
}

.stage.waiting {
  opacity: 0.28;
}

.inside {
  grid-area: 1 / 1;
  min-width: 0;
}

.picture {
  position: relative;
  overflow: hidden;
  aspect-ratio: 2 / 1;
  border-radius: 8px;
  background: var(--raised);
}

.picture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 0;
}

.picture.logo {
  display: grid;
  place-items: center;
  background: #2e0719;
}

.picture.logo img {
  width: 54%;
  height: auto;
}

.picture.text {
  aspect-ratio: auto;
  min-height: 300px;
  padding: clamp(24px, 3vw, 40px);
}

.picture ul {
  display: grid;
  gap: 22px;
}

.picture li {
  display: grid;
}

.picture strong {
  font-size: 1.6rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}

.screens {
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
  margin-top: 8px;
}

.screens button {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--quiet);
  font-weight: 600;
  cursor: var(--arrow-link);
}

.screens button:hover {
  color: var(--ink);
}

.screens button[aria-pressed='true'] {
  color: var(--ink);
}

.screens button[aria-pressed='true'] .icon {
  color: var(--accent);
}

.screens button[aria-pressed='true'] span:last-child {
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.4em;
}

.about {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 24px 40px;
  margin-top: 20px;
}

.story {
  display: grid;
  align-content: start;
  gap: 12px;
}

.facts {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 6px;
}

.open-enter-active {
  z-index: 1;
}

.open-enter-active .about,
.open-enter-active .screens {
  transition: opacity 200ms linear;
}

.open-enter-from .about,
.open-enter-from .screens {
  opacity: 0;
}

.open-leave-active {
  transition: opacity 90ms linear;
}

.open-leave-to {
  opacity: 0;
}

@media (max-width: 700px) {
  .stage {
    min-height: 600px;
  }

  .about {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
