<script setup>
import { education } from '../data/site'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="education" class="wrap education" aria-labelledby="education-title">
    <h2 id="education-title">Education and awards</h2>
    <ul>
      <li v-for="item in education" :key="item.name">
        <AppIcon :name="item.icon" />
        <h3>{{ item.name }}</h3>
        <p class="quiet">{{ item.text }}</p>
        <p class="quiet">{{ item.when }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.education {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 32px clamp(28px, 4vw, 64px);
  margin-top: var(--gap);
}

ul {
  display: grid;
  gap: 32px;
}

li {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 4px 16px;
}

li > * {
  grid-column: 2;
}

li .icon {
  grid-column: 1;
  grid-row: 1;
  width: 28px;
  height: 28px;
}

h3 {
  font-size: 1.6rem;
}

@media (max-width: 860px) {
  .education {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
