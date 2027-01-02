import { nextTick, ref } from 'vue'
import { turnPage } from './turn'

const page = document.documentElement
const grounds = { dark: '#0a0a0a', light: '#f7f7f5' }

export const theme = ref(page.dataset.theme === 'light' ? 'light' : 'dark')

async function apply(name) {
  theme.value = name
  page.dataset.theme = name
  document.querySelector('meta[name="theme-color"]').content = grounds[name]
  document.querySelector('meta[name="color-scheme"]').content = name
  try {
    localStorage.setItem('theme', name)
  } catch {
    return
  } finally {
    await nextTick()
  }
}

export function switchTheme() {
  const back = theme.value === 'light'
  return turnPage(() => apply(back ? 'dark' : 'light'), back)
}
