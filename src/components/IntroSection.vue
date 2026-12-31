<script setup>
import { intro, person, resumeUrl } from '../data/site'
import { imageUrl } from '../lib/image'
import AppIcon from './AppIcon.vue'
import FloodReveal from './FloodReveal.vue'
import SocialLinks from './SocialLinks.vue'
</script>

<template>
  <section id="top" class="wrap intro" aria-labelledby="intro-title">
    <h1 id="intro-title">{{ intro.hello }} <span>{{ intro.title }}</span></h1>
    <div class="face">
      <img :src="imageUrl('prince-sestoso')" width="466" height="465" :alt="`${person.fullName} in glasses, a grey suit and a blue tie`" />
      <FloodReveal :cols="10" :rows="12" :start="110" :time="1300" />
    </div>
    <div class="words">
      <h2>{{ intro.label }}</h2>
      <p>{{ intro.lead }}</p>
      <p>{{ intro.more }}</p>
      <div class="next">
        <a class="action" href="#contact"><AppIcon name="mail" />Tell me what you need</a>
        <a class="resume" :href="resumeUrl" download><AppIcon name="download" />Download resume</a>
      </div>
    </div>
    <SocialLinks class="follow" />
  </section>
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 390px);
  grid-template-rows: auto 1fr auto;
  gap: clamp(32px, 4vw, 56px) clamp(24px, 3vw, 48px);
  padding-top: clamp(28px, 4vw, 56px);
  scroll-margin-top: 68px;
}

h1 span {
  color: var(--quiet);
}

.face {
  grid-column: 2;
  grid-row: 1 / 3;
  align-self: center;
  position: relative;
  overflow: hidden;
  width: 100%;
  aspect-ratio: 4 / 5;
  border-radius: 8px;
}

.face img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.words {
  align-content: end;
  display: grid;
  gap: 14px;
  max-width: 40rem;
}

h2 {
  margin-bottom: 4px;
  font-size: 1.6rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.words p {
  color: var(--quiet);
}

.next {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 16px;
  margin-top: 10px;
}

.resume {
  display: inline-flex;
  align-items: center;
  gap: 0.6em;
  min-height: 52px;
  padding: 0 1.4em;
  border: 1px solid var(--field);
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: 650;
  text-decoration: none;
  transition: border-color 150ms;
}

.resume:hover {
  border-color: var(--accent);
}

.follow {
  grid-column: 1;
  margin-top: 52px;
}

@media (max-width: 860px) {
  .intro {
    grid-template-columns: minmax(0, 1fr);
  }

  .face {
    grid-column: 1;
    grid-row: auto;
    width: 168px;
    aspect-ratio: 1;
  }

  .follow {
    margin-top: 0;
  }
}
</style>
