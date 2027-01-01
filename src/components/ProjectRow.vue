<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import FloodReveal from './FloodReveal.vue'
import ProjectFacts from './ProjectFacts.vue'
import ProjectPicture from './ProjectPicture.vue'

const props = defineProps({ project: { type: Object, required: true } })
const screen = props.project.screens?.[0]
const row = ref(null)
const seen = ref(false)
const playing = ref(false)
let watcher

onMounted(() => {
  watcher = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return
      watcher.disconnect()
      seen.value = true
    },
    { rootMargin: '0px 0px -12% 0px' },
  )
  watcher.observe(row.value)
})

onBeforeUnmount(() => watcher?.disconnect())
</script>

<template>
  <article ref="row" class="row" :aria-labelledby="`name-${project.id}`">
    <ProjectPicture class="shot" :class="{ seen }" :project="project" :screen="screen" :playing="playing" lazy>
      <FloodReveal v-if="seen" :cols="16" :rows="8" :start="0" :time="520" />
    </ProjectPicture>
    <div class="about">
      <h2 :id="`name-${project.id}`">{{ project.name }}</h2>
      <p class="lead">{{ project.text }}</p>
      <p v-if="screen" class="quiet">{{ screen.text }}</p>
      <ProjectFacts v-model:playing="playing" class="facts" :project="project" />
    </div>
  </article>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  gap: 24px clamp(28px, 4vw, 56px);
  align-items: start;
}

.shot:not(.seen) {
  opacity: 0;
}

.about {
  display: grid;
  gap: 12px;
}

h2 {
  font-size: clamp(1.9rem, 3.2vw, 2.8rem);
}

.lead {
  font-size: 1.3rem;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.015em;
}

.facts {
  margin-top: 8px;
}

@media (max-width: 860px) {
  .row {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
