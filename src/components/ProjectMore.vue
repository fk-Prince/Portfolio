<script setup>
import ProjectFacts from './ProjectFacts.vue'
import ProjectPicture from './ProjectPicture.vue'

defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <div class="more">
    <ul>
      <li v-for="item in items" :key="item.name" :class="{ shown: item.screens }">
        <ProjectPicture v-if="item.screens" :project="item" :screen="item.screens[0]" />
        <div class="words">
          <h3>{{ item.name }}</h3>
          <p class="quiet">{{ item.text }}</p>
          <ProjectFacts v-if="item.screens" class="facts" :project="item" />
        </div>
      </li>
    </ul>
    <slot />
  </div>
</template>

<style scoped>
.more {
  position: relative;
  overflow: hidden;
  padding: 0 clamp(20px, 3vw, 36px);
  border-radius: 8px;
  background: var(--raised);
}

li {
  padding-block: 22px;
}

li + li {
  border-top: 1px solid var(--wall);
}

.shown {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 20px 28px;
  align-items: start;
  padding-block: clamp(20px, 3vw, 36px);
}

.words {
  display: grid;
  gap: 4px;
}

.facts {
  margin-top: 10px;
}

@media (max-width: 1180px) {
  .shown {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
