import { createApp } from 'vue'
import '@fontsource-variable/familjen-grotesk'
import './styles/base.css'
import App from './App.vue'

const font = document.fonts.load('700 1em "Familjen Grotesk Variable"').catch(() => [])
const limit = new Promise((resolve) => setTimeout(resolve, 700))

Promise.race([font, limit]).then(() => createApp(App).mount('#app'))
