<script setup>
import { computed, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import FloodReveal from './FloodReveal.vue'
import ProjectFacts from './ProjectFacts.vue'
import ProjectMore from './ProjectMore.vue'
import ProjectPicture from './ProjectPicture.vue'
import ScreenText from './ScreenText.vue'

const props = defineProps({
  project: { type: Object, required: true },
  waiting: { type: Boolean, default: false },
  round: { type: Number, default: 0 },
  side: { type: String, default: 'left' },
})

const picked = ref(0)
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
  },
  { flush: 'sync' },
)
</script>

<template>
  <div class="stage" :class="[side, { waiting }]">
    <Transition name="open" :duration="{ enter: 240, leave: 90 }">
      <ProjectMore v-if="project.items" :key="project.id" class="inside" :items="project.items">
        <FloodReveal v-if="round > 0" :key="round" :cols="columns" :rows="lines" :start="door" :time="340" />
      </ProjectMore>
      <div v-else :key="project.id" class="inside">
        <ProjectPicture :project="project" :screen="screen">
          <FloodReveal v-if="round + turns > 0" :key="`${round}-${turns}`" :cols="columns" :rows="lines" :start="door" :time="340" />
        </ProjectPicture>

        <div v-if="project.screens?.length > 1" class="screens" role="group" :aria-label="`${project.name} screens`">
          <button v-for="(item, index) in project.screens" :key="item.name" type="button" :aria-pressed="picked === index" @click="pick(index)"><AppIcon :name="item.icon" /><span>{{ item.name }}</span></button>
        </div>

        <div class="about" :class="{ roomy: project.download || project.site }">
          <div class="story">
            <h3>{{ project.text }}</h3>
            <ScreenText v-if="screen" :key="screen.text" :screen="screen" />
          </div>
          <ProjectFacts :project="project" />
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

.about.roomy {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.22fr);
}

.story {
  display: grid;
  align-content: start;
  gap: 12px;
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

  .about,
  .about.roomy {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
