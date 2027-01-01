<script setup>
import { quote } from '../data/site'
</script>

<template>
  <figure class="wrap quote">
    <blockquote>
      <p>{{ quote.first }} <span>{{ quote.second }}</span></p>
    </blockquote>
    <figcaption class="quiet"><cite>{{ quote.song }}</cite> by {{ quote.artist }}</figcaption>
  </figure>
</template>

<style scoped>
.quote {
  margin-top: var(--gap);
}

blockquote {
  margin: 0;
}

p {
  font-size: clamp(2.1rem, 5vw, 4.4rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

span {
  display: block;
  color: var(--quiet);
}

figcaption {
  margin-top: 20px;
}

cite {
  font-style: normal;
}
</style>
