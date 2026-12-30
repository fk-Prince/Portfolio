<script setup>
import { skills, skillsUpdated } from '../data/site'
import { experience, longDate } from '../lib/experience'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="skills" class="wrap skills" aria-labelledby="skills-title">
    <div class="top">
      <h2 id="skills-title">Skills</h2>
      <p class="quiet">Updated <time :datetime="skillsUpdated">{{ longDate(skillsUpdated) }}</time></p>
    </div>
    <div class="groups">
      <div v-for="set in skills" :key="set.group">
        <h3>{{ set.group }}</h3>
        <ul>
          <li v-for="item in set.items" :key="item.name">
            <AppIcon :name="item.icon" />
            <strong>{{ item.name }}</strong>
            <span class="quiet">{{ experience(item.since, skillsUpdated) }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills {
  margin-top: var(--gap);
}

.top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 14px 32px;
}

.groups {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 48px clamp(28px, 4vw, 64px);
  margin-top: clamp(28px, 4vw, 52px);
}

h3 {
  color: var(--quiet);
  font-size: 1.15rem;
  letter-spacing: -0.01em;
}

ul {
  display: grid;
  gap: 18px;
  margin-top: 20px;
}

li {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  column-gap: 16px;
  align-items: center;
}

li .icon {
  transition: color 200ms;
  grid-row: 1 / 3;
  width: 36px;
  height: 36px;
}

li:hover .icon {
  color: var(--accent);
}

strong {
  font-size: 1.6rem;
  font-weight: 650;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

li .quiet {
  font-variant-numeric: tabular-nums;
}

@media (max-width: 860px) {
  .groups {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
