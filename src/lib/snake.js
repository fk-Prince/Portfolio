import { computed, ref } from 'vue'

export const width = ref(0)
export const height = ref(0)

export const path = computed(() => {
  if (!width.value) return ''
  const turn = width.value < 700 ? 520 : 680
  const bend = turn * 0.72
  const sides = [width.value * 0.93, width.value * 0.07]
  let y = -turn / 2
  let side = 0
  let shape = `M${sides[side]} ${y}`
  while (y < height.value) {
    const next = 1 - side
    shape += `C${sides[side]} ${y + bend} ${sides[next]} ${y + turn - bend} ${sides[next]} ${y + turn}`
    y += turn
    side = next
  }
  return shape
})
