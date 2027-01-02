<script setup>
import { imageSet, imageUrl, stageSizes } from '../lib/image'
import { openPopup } from '../lib/popup'
import AppIcon from './AppIcon.vue'

defineProps({
  project: { type: Object, required: true },
  screen: { type: Object, default: undefined },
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
    <button v-else class="open" type="button" aria-haspopup="dialog" :aria-label="`${screen.alt}. ${project.clip ? 'Play the video' : 'Open larger'}`" @click="openPopup(project, project.clip ? 0 : project.screens.indexOf(screen))">
      <img
        :key="screen.image"
        :loading="lazy ? 'lazy' : undefined"
        :src="imageUrl(screen.image)"
        :srcset="screen.logo || screen.single ? undefined : imageSet(screen.image)"
        :sizes="stageSizes"
        :alt="screen.alt"
      />
      <span class="hint"><AppIcon :name="project.clip ? 'play' : 'expand'" /></span>
    </button>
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

.open {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: none;
}

.open:focus-visible {
  outline-offset: -4px;
}

.hint {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: var(--ground);
  color: var(--ink);
  transition: color 150ms, background-color 150ms;
}

@media (hover: hover) {
  .open:hover .hint {
    background: var(--accent);
    color: var(--accent-ink);
  }
}

.picture img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 0;
}

.picture.logo .open {
  display: grid;
  place-items: center;
}

.picture.logo {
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
