<script setup>
import { person } from '../data/site'
import AppIcon from './AppIcon.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="wrap">
    <AppIcon name="ps" />
    <p>© {{ year }} {{ person.name }}. All rights reserved.</p>
  </footer>
</template>

<style scoped>
footer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 16px;
  color: var(--quiet);
  font-size: 0.95rem;
}

.icon {
  width: 22px;
  height: 22px;
  color: var(--ink);
}

p {
  margin: 0;
}
</style>
