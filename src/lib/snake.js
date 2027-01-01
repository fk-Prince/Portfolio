import { computed, ref } from 'vue'

export const width = ref(0)
export const height = ref(0)
export const photo = ref(null)

const along = 0.1
const lean = 14
const across = 3 * along ** 2 * (1 - along) + along ** 3
const turn = computed(() => (photo.value ? 470 : width.value < 700 ? 520 : 680))
const round = computed(() => (photo.value ? 0.45 : 0.72))
const down = computed(() => 1 + 3 * round.value * along * (1 - along) ** 2 + 3 * (1 - round.value) * along ** 2 * (1 - along) + along ** 3)

const spot = computed(() => {
  if (!photo.value) return null
  const { left, top, size } = photo.value
  const room = left - 18
  const unit = Math.min(size / 14.6, room / 11.6)
  return { x: 6 + room / 2 + unit / 2, y: top + size / 2 - unit * 2.1, unit }
})

const line = computed(() => {
  const right = width.value * 0.93
  if (!spot.value) return { right, left: width.value * 0.07, start: -turn.value / 2 }
  return { right, left: (spot.value.x - right * across) / (1 - across), start: spot.value.y - turn.value * down.value }
})

export const path = computed(() => {
  if (!width.value) return ''
  const step = turn.value
  const bend = step * round.value
  const ends = [line.value.right, line.value.left]
  let y = line.value.start
  let side = 0
  let shape = `M${ends[side]} ${y}`
  while (y < height.value) {
    const next = 1 - side
    shape += `C${ends[side]} ${y + bend} ${ends[next]} ${y + step - bend} ${ends[next]} ${y + step}`
    y += step
    side = next
  }
  return shape
})

export const letter = computed(() => {
  if (!width.value) return null
  const { right, left, start } = line.value
  const x = left + (right - left) * across
  const y = start + turn.value * down.value
  const unit = spot.value?.unit ?? Math.min(23, width.value / 84)
  const p = (value) => value * unit
  const corner = `${p(3)} ${p(3)} 0 0 1`
  return {
    place: `translate(${x} ${y}) rotate(${lean}) translate(${-p(4)} ${-p(5)})`,
    shape: `M0 ${p(14.3)}V0H${p(5)}A${corner} ${p(8)} ${p(3)}V${p(7)}A${corner} ${p(5)} ${p(10)}H0`,
    front: `M${p(8)} ${p(5)}V${p(7)}A${corner} ${p(5)} ${p(10)}H${p(1)}`,
    upper: { x: p(-3), y: p(-3), width: p(14), height: p(8) },
  }
})
