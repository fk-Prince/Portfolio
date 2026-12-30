function find(hash) {
  return hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
}

function clean() {
  history.replaceState(history.state, '', location.pathname + location.search)
}

function click(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target.closest?.('a[href^="#"]')
  const target = link && find(link.hash)
  if (!target) return
  event.preventDefault()
  target.scrollIntoView()
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
  target.focus({ preventScroll: true })
}

export function startJumps() {
  document.addEventListener('click', click)
  window.addEventListener('hashchange', clean)
  if (!location.hash) return
  find(location.hash)?.scrollIntoView({ behavior: 'instant' })
  clean()
}

export function stopJumps() {
  document.removeEventListener('click', click)
  window.removeEventListener('hashchange', clean)
}
