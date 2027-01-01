<script setup>
import AppIcon from './AppIcon.vue'
import OutLink from './OutLink.vue'

defineProps({ project: { type: Object, required: true } })
const playing = defineModel('playing', { type: Boolean, default: false })
</script>

<template>
  <div class="facts">
    <p>{{ project.role }}</p>
    <p class="quiet">{{ project.stack }}</p>
    <p v-if="project.note" class="quiet">{{ project.note }}</p>
    <button v-if="project.clip" class="text-button" type="button" @click="playing = !playing"><AppIcon :name="playing ? 'square' : 'play'" />{{ playing ? 'Stop the clip' : 'Watch it played' }}</button>
    <div v-if="project.download || project.repo" class="go">
      <a v-if="project.download" class="outline get" :href="project.download"><AppIcon name="download" />Download .exe</a>
      <OutLink v-if="project.repo" :href="project.repo">See the code</OutLink>
    </div>
  </div>
</template>

<style scoped>
.facts {
  display: grid;
  align-content: start;
  justify-items: start;
  gap: 6px;
}

.go {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 16px;
}

.get {
  min-height: 46px;
  margin-block: 6px;
  padding: 0 0.95em;
  font-size: 1rem;
}
</style>
