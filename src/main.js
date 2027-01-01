import { createApp } from 'vue'
import '@fontsource-variable/familjen-grotesk'
import './styles/base.css'
import App from './App.vue'
import { router } from './router'

const font = document.fonts.load('700 1em "Familjen Grotesk Variable"').catch(() => [])
const limit = new Promise((resolve) => setTimeout(resolve, 700))
const app = createApp(App).use(router)

Promise.all([Promise.race([font, limit]), router.isReady()]).then(() => app.mount('#app'))
