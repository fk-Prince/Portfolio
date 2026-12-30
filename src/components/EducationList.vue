<script setup>
import { education } from '../data/site'
import AppIcon from './AppIcon.vue'

const steps = [...education].reverse()
</script>

<template>
  <section id="education" class="wrap education" aria-labelledby="education-title">
    <h2 id="education-title">How I got here</h2>
    <ol>
      <li v-for="item in steps" :key="item.name" :class="{ award: item.icon }">
        <AppIcon v-if="item.icon" :name="item.icon" />
        <p class="quiet">{{ item.when }}</p>
        <h3>{{ item.name }}</h3>
        <p class="quiet">{{ item.text }}</p>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.education {
  --step: 80px;
  --line: 3px;
  margin-top: var(--gap);
}

ol {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin: 20px 0 0;
  padding: 0;
  list-style: none;
}

li {
  position: relative;
  align-self: start;
  padding: 20px 40px 0 24px;
  border-top: var(--line) solid var(--accent);
}

li:nth-child(1) {
  margin-top: calc(var(--step) * 2);
  padding-left: 0;
}

li:nth-child(2) {
  margin-top: var(--step);
}

li:nth-child(n + 2)::before {
  content: '';
  position: absolute;
  top: calc(var(--line) * -1);
  left: 0;
  width: var(--line);
  height: calc(var(--step) + var(--line));
  background: var(--accent);
}

.award .icon {
  position: absolute;
  top: -21px;
  right: 0;
  box-sizing: content-box;
  width: 36px;
  height: 36px;
  padding-left: 12px;
  background: var(--ground);
  color: var(--accent);
}

h3 {
  margin: 6px 0;
  font-size: 1.6rem;
  text-wrap: balance;
}

.award h3 {
  font-size: 2.1rem;
}

@media (max-width: 860px) {
  ol {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 36px;
  }

  li:nth-child(n) {
    margin-top: 0;
    padding: 0 0 36px 22px;
    border-top: 0;
    border-left: var(--line) solid var(--accent);
  }

  li:nth-child(n + 2)::before {
    display: none;
  }

  li:last-child {
    padding-bottom: 0;
  }

  .award .icon {
    top: auto;
    right: auto;
    bottom: 0;
    left: -16px;
    width: 28px;
    height: 28px;
    padding: 10px 0 0;
  }
}
</style>
