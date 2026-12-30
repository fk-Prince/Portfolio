<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  href: { type: String, required: true },
  icon: { type: String, default: 'github' },
})
</script>

<template>
  <a class="out" :href="href" target="_blank" rel="noopener">
    <AppIcon :name="icon" />
    <span class="label"><slot /></span>
    <AppIcon class="arrow" name="arrow-up-right" />
    <span class="hidden">(opens in a new tab)</span>
  </a>
</template>

<style scoped>
.out {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  min-height: 44px;
  text-decoration: none;
}

.label {
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.28em;
}

.arrow {
  transition: transform 260ms var(--ease);
}

.out:hover .arrow {
  transform: translate(3px, -3px);
}

@media (prefers-reduced-motion: reduce) {
  .out:hover .arrow {
    transform: none;
  }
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
