const length = 620
const page = document.documentElement
let turning = false

const ease = (part) => (part < 0.5 ? 2 * part * part : 1 - (2 - 2 * part) ** 2 / 2)

function foldAt(part, width, height) {
  const angle = 0.62 * (1 - part) ** 1.4
  const across = { x: Math.cos(angle), y: Math.sin(angle) }
  return { across, along: { x: -across.y, y: across.x }, depth: (width * across.x + height * across.y) * (1 - part) }
}

function sideShape({ across, along, depth }, reach, out, shift) {
  const spot = (away, side) => {
    const x = across.x * (depth + away) + along.x * side + shift.x
    const y = across.y * (depth + away) + along.y * side + shift.y
    return `${x.toFixed(1)}px ${y.toFixed(1)}px`
  }
  return `polygon(${[spot(0, -reach), spot(0, reach), spot(out, reach), spot(out, -reach)].join(', ')})`
}

function drawFold(pen, { across, along, depth }, width, height, reach, paper) {
  pen.clearRect(0, 0, width, height)
  const lifted = width * across.x + height * across.y - depth
  if (lifted < 1) return
  const curl = Math.min(lifted * 0.5, 150)
  pen.save()
  pen.transform(across.x, across.y, along.x, along.y, across.x * depth, across.y * depth)

  const cast = pen.createLinearGradient(0, 0, curl, 0)
  cast.addColorStop(0, 'rgb(0 0 0 / 0.42)')
  cast.addColorStop(1, 'rgb(0 0 0 / 0)')
  pen.fillStyle = cast
  pen.fillRect(0, -reach, curl, reach * 2)

  pen.beginPath()
  pen.rect(-reach * 2, -reach * 2, reach * 2, reach * 4)
  pen.clip()
  pen.beginPath()
  for (const [x, y] of [[0, 0], [width, 0], [width, height], [0, height]]) {
    pen.lineTo(depth - x * across.x - y * across.y, x * along.x + y * along.y)
  }
  pen.closePath()
  pen.shadowColor = 'rgb(0 0 0 / 0.5)'
  pen.shadowBlur = 36
  pen.fillStyle = paper
  pen.fill()
  pen.shadowColor = 'transparent'

  const shade = pen.createLinearGradient(-curl, 0, 0, 0)
  shade.addColorStop(0, 'rgb(0 0 0 / 0)')
  shade.addColorStop(0.45, 'rgb(255 255 255 / 0.1)')
  shade.addColorStop(0.75, 'rgb(0 0 0 / 0.06)')
  shade.addColorStop(1, 'rgb(0 0 0 / 0.38)')
  pen.fillStyle = shade
  pen.fill()
  pen.restore()
}

const paperNow = () => getComputedStyle(page).getPropertyValue('--paper').trim()

export async function turnPage(change, back = false) {
  if (turning) return
  if (!document.startViewTransition) {
    await change()
    return
  }
  turning = true
  const sheet = document.createElement('canvas')
  sheet.className = 'page-turn'
  sheet.setAttribute('aria-hidden', 'true')
  page.classList.add('turning')
  let paper = paperNow()
  const transition = document.startViewTransition(async () => {
    await change()
    if (back) paper = paperNow()
    document.body.append(sheet)
  })
  let frame = 0
  try {
    await transition.ready
    const { width, height } = sheet.getBoundingClientRect()
    const scale = Math.min(2, window.devicePixelRatio || 1)
    const reach = Math.hypot(width, height) * 1.5
    const place = new DOMMatrix(getComputedStyle(page, '::view-transition-group(page-turn)').transform)
    const shift = { x: place.e, y: place.f }
    const pen = sheet.getContext('2d')
    sheet.width = Math.round(width * scale)
    sheet.height = Math.round(height * scale)
    pen.scale(scale, scale)

    const pose = (part) => {
      const fold = foldAt(part, width, height)
      const shape = sideShape(fold, reach, back ? reach : -reach, shift)
      drawFold(pen, fold, width, height, reach, paper)
      return { clipPath: [shape, shape] }
    }
    const cut = page.animate(pose(back ? 1 : 0), { duration: length * 10, fill: 'both', pseudoElement: '::view-transition-old(root)' })
    const start = performance.now()
    const step = (now) => {
      const part = Math.min(1, Math.max(0, now - start) / length)
      cut.effect.setKeyframes(pose(ease(back ? 1 - part : part)))
      if (part < 1) frame = requestAnimationFrame(step)
      else transition.skipTransition()
    }
    frame = requestAnimationFrame(step)
    await transition.finished
  } catch {
    await transition.updateCallbackDone
  } finally {
    cancelAnimationFrame(frame)
    sheet.remove()
    page.classList.remove('turning')
    turning = false
  }
}
