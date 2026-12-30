function randomFrom(seed) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const edge = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`)

function carve(cols, rows, seed) {
  const random = randomFrom(seed)
  const open = new Set()
  const seen = new Set([0])
  const stack = [0]
  while (stack.length) {
    const cell = stack[stack.length - 1]
    const options = around(cell, cols, rows).filter((next) => !seen.has(next))
    if (!options.length) {
      stack.pop()
      continue
    }
    const next = options[Math.floor(random() * options.length)]
    open.add(edge(cell, next))
    seen.add(next)
    stack.push(next)
  }
  return open
}

function around(cell, cols, rows) {
  const x = cell % cols
  const y = Math.floor(cell / cols)
  const list = []
  if (x + 1 < cols) list.push(cell + 1)
  if (y + 1 < rows) list.push(cell + cols)
  if (x > 0) list.push(cell - 1)
  if (y > 0) list.push(cell - cols)
  return list
}

function search(cols, rows, open, goal) {
  const toward = new Map([[goal, -1]])
  const queue = [goal]
  while (queue.length) {
    const cell = queue.shift()
    for (const next of around(cell, cols, rows)) {
      if (toward.has(next) || !open.has(edge(cell, next))) continue
      toward.set(next, cell)
      queue.push(next)
    }
  }
  return toward
}

function walk(toward, from) {
  const list = []
  for (let at = from; at !== -1; at = toward.get(at)) list.push(at)
  return list
}

export function createMaze({ cols, rows, entrances, exit }) {
  const starts = entrances.map((y) => y * cols)
  const goal = exit.side === 'right' ? exit.at * cols + cols - 1 : (rows - 1) * cols + exit.at
  let best
  for (let seed = 1; seed <= 60; seed++) {
    const open = carve(cols, rows, seed)
    const toward = search(cols, rows, open, goal)
    const lengths = starts.map((start) => walk(toward, start).length)
    const score = Math.max(...lengths) + (Math.min(...lengths) < cols + 3 ? 60 : 0)
    if (!best || score < best.score) best = { score, open, toward }
  }

  let walls = ''
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cell = y * cols + x
      if (x + 1 < cols && !best.open.has(edge(cell, cell + 1))) walls += `M${x + 1} ${y}v1`
      if (y + 1 < rows && !best.open.has(edge(cell, cell + cols))) walls += `M${x} ${y + 1}h1`
      if (x === 0 && !starts.includes(cell)) walls += `M0 ${y}v1`
      if (x === cols - 1 && !(exit.side === 'right' && cell === goal)) walls += `M${cols} ${y}v1`
      if (y === 0) walls += `M${x} 0h1`
      if (y === rows - 1 && !(exit.side === 'bottom' && cell === goal)) walls += `M${x} ${rows}h1`
    }
  }

  const routes = starts.map((start) => walk(best.toward, start).map((cell) => [(cell % cols) + 0.5, Math.floor(cell / cols) + 0.5]))
  return { walls, routes }
}

export function flood({ cols, rows, start, seed }) {
  const open = carve(cols, rows, seed)
  const depth = new Map([[start, 0]])
  const queue = [start]
  while (queue.length) {
    const cell = queue.shift()
    for (const next of around(cell, cols, rows)) {
      if (depth.has(next) || !open.has(edge(cell, next))) continue
      depth.set(next, depth.get(cell) + 1)
      queue.push(next)
    }
  }
  const furthest = Math.max(...depth.values())
  return [...depth].map(([cell, steps]) => ({ x: cell % cols, y: Math.floor(cell / cols), at: steps / furthest }))
}
