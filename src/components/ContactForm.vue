<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { person } from '../data/site'
import AppIcon from './AppIcon.vue'
import SocialLinks from './SocialLinks.vue'

const direct = Boolean(person.formKey)
const form = reactive({ name: '', business: '', need: '', email: '', trap: false })
const reply = ref(null)
const unreachable = ref(false)
const sending = ref(false)
const sent = ref(false)
const down = ref(false)
const field = ref(null)
const missing = ref(false)
const status = ref('')
const copied = ref(false)
let timer = 0
const message = computed(() =>
  [form.need.trim(), '', form.business.trim() && `Business: ${form.business.trim()}`, form.name.trim()].filter((part) => part !== false && part !== undefined).join('\n').trim(),
)
const subject = computed(() => (form.business.trim() ? `A question from ${form.business.trim()}` : 'A question from your portfolio'))
const letter = computed(() => `mailto:${person.email}?subject=${encodeURIComponent(subject.value)}&body=${encodeURIComponent(message.value)}`)

async function deliver() {
  sending.value = true
  status.value = 'Sending your message.'
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      signal: AbortSignal.timeout(15000),
      body: JSON.stringify({
        access_key: person.formKey,
        subject: subject.value,
        email: form.email.trim(),
        name: form.name.trim() || 'Not given',
        business: form.business.trim() || 'Not given',
        message: form.need.trim(),
        botcheck: form.trap,
      }),
    })
    const result = await response.json()
    if (!response.ok || !result.success) throw new Error('refused')
    Object.assign(form, { name: '', business: '', need: '', email: '' })
    sent.value = true
    status.value = 'Your message is sent. I will reply to your email address.'
  } catch {
    down.value = navigator.onLine
    status.value = down.value
      ? `Sorry, this form is not available right now. Please email me directly at ${person.email}. Your message is still here.`
      : 'You seem to be offline. Your message is still here, so try again when you are connected.'
  } finally {
    sending.value = false
  }
}

function send() {
  if (sending.value) return
  sent.value = false
  down.value = false
  missing.value = !form.need.trim()
  unreachable.value = direct && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
  if (missing.value || unreachable.value) {
    status.value = ''
    if (missing.value) field.value.focus()
    else reply.value.focus()
    return
  }
  if (direct) {
    deliver()
    return
  }
  window.location.href = letter.value
  status.value = 'Your email app should open with the message ready to send. If it did not, copy the message and email it instead.'
}

async function copy(text, done) {
  try {
    await navigator.clipboard.writeText(text)
    status.value = done
    return true
  } catch {
    status.value = `Copying is blocked in this browser. The address is ${person.email}.`
    return false
  }
}

async function copyAddress() {
  copied.value = await copy(person.email, 'Email address copied.')
  clearTimeout(timer)
  timer = setTimeout(() => {
    copied.value = false
  }, 1800)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section id="contact" class="wrap contact" aria-labelledby="contact-title">
    <div class="words">
      <h2 id="contact-title">Tell me what you need</h2>
      <p class="quiet">Describe the work that is slow, on paper or spread over five spreadsheets. I will write back about how a system could handle it.</p>
      <button class="address" :class="{ copied }" type="button" title="Copy address" :aria-label="`Copy email address ${person.email}`" @click="copyAddress">
        <AppIcon name="mail" /><span class="email">{{ person.email }}</span><AppIcon class="mark" :name="copied ? 'check' : 'copy'" />
      </button>
      <p class="quiet place"><AppIcon name="map-pin" />{{ person.city }}, Philippines</p>
      <SocialLinks />
    </div>

    <form novalidate @submit.prevent="send">
      <label for="need">What would you like to ask?</label>
      <textarea
        id="need"
        ref="field"
        v-model="form.need"
        rows="5"
        required
        :aria-invalid="missing"
        :aria-describedby="missing ? 'need-error' : undefined"
        @input="missing = false"
      />
      <p v-if="missing" id="need-error" class="error">Write your question first, then try again.</p>
      <template v-if="direct">
        <label for="email">Your email</label>
        <input
          id="email"
          ref="reply"
          v-model="form.email"
          type="email"
          autocomplete="email"
          maxlength="200"
          required
          :aria-invalid="unreachable"
          :aria-describedby="unreachable ? 'email-error' : undefined"
          @input="unreachable = false"
        />
        <p v-if="unreachable" id="email-error" class="error">Write an email address I can reply to, like name@example.com.</p>
        <input v-model="form.trap" class="trap" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" />
      </template>
      <label for="business">Your business <span>(optional)</span></label>
      <input id="business" v-model="form.business" type="text" autocomplete="organization" maxlength="120" />
      <label for="name">Your name <span>(optional)</span></label>
      <input id="name" v-model="form.name" type="text" autocomplete="name" maxlength="120" />
      <div class="buttons">
        <button class="action" type="submit" :aria-disabled="sending"><AppIcon :name="sent ? 'check' : 'send'" />{{ direct ? (sending ? 'Sending' : 'Send message') : 'Write the email' }}</button>
        <a v-if="down" class="text-button" :href="letter"><AppIcon name="mail" />Email me directly</a>
        <button v-if="status && !sending && form.need.trim()" class="text-button" type="button" @click="copy(message, 'Message copied.')"><AppIcon name="copy" />Copy the message</button>
      </div>
      <p class="status" :class="{ down }" role="status">{{ status }}</p>
    </form>
  </section>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  gap: 48px clamp(40px, 7vw, 112px);
  align-items: start;
  margin-top: var(--gap);
  padding-bottom: var(--gap);
}

.words {
  display: grid;
  gap: 20px;
}

.words .quiet {
  max-width: 34em;
}

.address {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 12px;
  min-height: 44px;
  padding: 0;
  border: 0;
  background: none;
  font-size: 1.3rem;
  text-align: left;
  cursor: var(--arrow-link);
}

.email {
  overflow-wrap: anywhere;
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.28em;
  user-select: text;
}

.mark {
  color: var(--quiet);
  font-size: 1.0625rem;
  transition: color 180ms;
}

.address:hover .mark {
  color: var(--ink);
}

.address.copied .mark {
  color: var(--accent);
}

@media (max-width: 380px) {
  .address {
    gap: 8px;
    font-size: 1rem;
  }
}

.place {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
}

form {
  display: grid;
}

label {
  margin-bottom: 8px;
  font-weight: 650;
}

label span {
  color: var(--quiet);
  font-weight: 400;
}

input,
textarea {
  width: 100%;
  min-height: 52px;
  margin-bottom: 22px;
  padding: 13px 15px;
  border: 1px solid var(--field);
  border-radius: 8px;
  background: var(--raised);
  caret-color: var(--accent);
  resize: vertical;
}

input:focus-visible,
textarea:focus-visible {
  border-color: var(--accent);
  outline: 1px solid var(--accent);
  outline-offset: 0;
  border-radius: 8px;
}

.trap {
  display: none;
}

input[aria-invalid='true'],
textarea[aria-invalid='true'] {
  border-color: var(--accent);
  margin-bottom: 8px;
}

.error {
  margin-bottom: 22px;
  color: var(--error);
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 28px;
  margin-top: 6px;
}

.status:not(:empty) {
  margin-top: 18px;
}

.status.down {
  padding: 14px 16px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  overflow-wrap: anywhere;
}

@media (max-width: 860px) {
  .contact {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
