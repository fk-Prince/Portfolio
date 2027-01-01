<script setup>
import { imageSet, imageUrl, stageSizes } from '../lib/image'

defineProps({
  project: { type: Object, required: true },
  screen: { type: Object, default: undefined },
  playing: { type: Boolean, default: false },
  lazy: { type: Boolean, default: false },
})
</script>

<template>
  <div class="picture" :class="{ logo: screen?.logo, text: project.systems }">
    <ul v-if="project.systems">
      <li v-for="system in project.systems" :key="system.name">
        <strong>{{ system.name }}</strong>
        <span class="quiet">{{ system.text }}</span>
      </li>
    </ul>
    <img v-else-if="playing" :src="imageUrl(project.clip.image)" :alt="project.clip.alt" />
    <img
      v-else
      :key="screen.image"
      :loading="lazy ? 'lazy' : undefined"
      :src="imageUrl(screen.image)"
      :srcset="screen.logo || screen.single ? undefined : imageSet(screen.image)"
      :sizes="stageSizes"
      :alt="screen.alt"
    />
    <slot />
  </div>
</template>

<style scoped>
.picture {
  position: relative;
  overflow: hidden;
  aspect-ratio: 2 / 1;
  border-radius: 8px;
  background: var(--raised);
}

.picture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 0;
}

.picture.logo {
  display: grid;
  place-items: center;
  background: #2e0719;
}

.picture.logo img {
  width: 54%;
  height: auto;
}

.picture.text {
  aspect-ratio: auto;
  min-height: 300px;
  padding: clamp(24px, 3vw, 40px);
}

.picture ul {
  display: grid;
  gap: 22px;
}

.picture li {
  display: grid;
}

.picture strong {
  font-size: 1.6rem;
  font-weight: 650;
  letter-spacing: -0.02em;
}
</style>
