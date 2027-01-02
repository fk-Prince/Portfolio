<script setup>
import { ref } from 'vue'

defineProps({ screen: { type: Object, required: true } })

const open = ref(false)
</script>

<template>
  <div>
    <p class="quiet">{{ open ? `${screen.text} ${screen.rest}` : screen.text }}</p>
    <button v-if="screen.rest" class="text-button" type="button" :aria-expanded="open" @click="open = !open">{{ open ? 'Show less' : 'Show more' }}</button>
  </div>
</template>
