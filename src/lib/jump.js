import { router } from '../router'

function find(hash) {
  return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
}

function clean() {
  history.replaceState(history.state, '', location.pathname + location.search)
}

const breaks = ['wheel', 'touchstart', 'pointerdown', 'keydown']
let frame = 0

function halt() {
  cancelAnimationFrame(frame)
  for (const name of breaks) window.removeEventListener(name, halt)
}

function place(target) {
  const page = document.documentElement
  const space = (parseFloat(getComputedStyle(page).scrollPaddingTop) || 0) + (parseFloat(getComputedStyle(target).scrollMarginTop) || 0)
  const top = target.getBoundingClientRect().top + window.scrollY - space
  return Math.max(0, Math.min(top, page.scrollHeight - window.innerHeight))
}

function glide(target) {
  halt()
  const from = window.scrollY
  const time = Math.min(950, 500 + Math.abs(place(target) - from) * 0.15)
  let spent = 0
  let last = performance.now()
  const step = (now) => {
    spent += Math.min(32, Math.max(0, now - last))
    last = now
    const part = Math.min(1, spent / time)
    const eased = part < 0.5 ? 4 * part ** 3 : 1 - (2 - 2 * part) ** 3 / 2
    window.scrollTo({ top: from + (place(target) - from) * eased, behavior: 'instant' })
    if (part < 1) frame = requestAnimationFrame(step)
    else halt()
  }
  for (const name of breaks) window.addEventListener(name, halt, { passive: true })
  frame = requestAnimationFrame(step)
}

async function click(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target.closest?.('a[href]')
  if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return
  event.preventDefault()
  const moved = link.pathname !== location.pathname
  if (moved) {
    halt()
    await router.push(link.pathname)
    await new Promise(requestAnimationFrame)
  }
  const target = find(link.hash) ?? document.getElementById('main')
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
  if (link.hash || !moved) glide(target)
}

export function startJumps() {
  document.addEventListener('click', click)
  window.addEventListener('hashchange', clean)
  if (!location.hash) return
  find(location.hash)?.scrollIntoView({ behavior: 'instant' })
  clean()
}

export function stopJumps() {
  halt()
  document.removeEventListener('click', click)
  window.removeEventListener('hashchange', clean)
}
