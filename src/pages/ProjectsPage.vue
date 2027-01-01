<script setup>
import { projects } from '../data/site'
import AppIcon from '../components/AppIcon.vue'
import ProjectRow from '../components/ProjectRow.vue'
</script>

<template>
  <section class="wrap all" aria-labelledby="all-title">
    <h1 id="all-title">Projects</h1>
    <p class="quiet">Web systems, phone and desktop apps, and games.</p>
    <div class="rows">
      <ProjectRow v-for="project in projects" :id="project.id" :key="project.id" :project="project" />
    </div>
    <div class="end">
      <h2>Need a system of your own?</h2>
      <a class="action" href="/#contact"><AppIcon name="mail" />Tell me what you need</a>
    </div>
  </section>
</template>

<style scoped>
.all {
  padding-top: clamp(28px, 4vw, 56px);
  padding-bottom: clamp(72px, 8vw, 120px);
}

.all > .quiet {
  margin-top: 16px;
}

.rows {
  display: grid;
  gap: clamp(64px, 7vw, 104px);
  margin-top: clamp(36px, 5vw, 64px);
}

.end {
  display: grid;
  justify-items: start;
  gap: 24px;
  margin-top: var(--gap);
}
</style>
