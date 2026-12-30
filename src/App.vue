<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import { startJumps, stopJumps } from './lib/jump'
import SiteHeader from './components/SiteHeader.vue'
import IntroSection from './components/IntroSection.vue'
import ProjectMaze from './components/ProjectMaze.vue'
import SkillList from './components/SkillList.vue'
import EducationList from './components/EducationList.vue'
import ContactForm from './components/ContactForm.vue'
import SiteFooter from './components/SiteFooter.vue'
import MazeTrail from './components/MazeTrail.vue'

onMounted(startJumps)
onBeforeUnmount(stopJumps)
</script>

<template>
  <a class="skip" href="#main">Skip to content</a>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <IntroSection />
    <ProjectMaze />
    <SkillList />
    <EducationList />
    <ContactForm />
  </main>
  <SiteFooter />
  <MazeTrail />
</template>

<style scoped>
.skip {
  position: absolute;
  left: 16px;
  top: -80px;
  z-index: 20;
  padding: 12px 18px;
  border-radius: 8px;
  background: var(--ink);
  color: var(--ground);
}

.skip:focus {
  top: 12px;
}

main:focus {
  outline: none;
}
</style>
