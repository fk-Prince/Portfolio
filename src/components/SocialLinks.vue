<script setup>
import { links } from '../data/site'
import AppIcon from './AppIcon.vue'

const shown = links.filter((link) => link.url)
</script>

<template>
  <ul class="social">
    <li v-for="link in shown" :key="link.label">
      <a :href="link.url" target="_blank" rel="noopener" :title="link.label" :aria-label="`${link.label} (opens in a new tab)`"><AppIcon :name="link.icon" /></a>
    </li>
  </ul>
</template>

<style scoped>
.social {
  display: flex;
  flex-wrap: wrap;
  margin-left: -12px;
}

a {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  font-size: 1.05rem;
  transition: color 180ms;
}

a:hover {
  color: var(--accent);
}
</style>
