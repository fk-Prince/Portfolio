<script setup>
import AppIcon from './AppIcon.vue'
import OutLink from './OutLink.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <div class="facts">
    <p>{{ project.role }}</p>
    <p class="quiet">{{ project.stack }}</p>
    <p v-if="project.note" class="quiet">{{ project.note }}</p>
    <div v-if="project.site || project.download || project.repo" class="go">
      <a v-if="project.site" class="outline get" :href="project.site" target="_blank" rel="noopener">Open the website<AppIcon name="arrow-up-right" /><span class="hidden">(opens in a new tab)</span></a>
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

.hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
