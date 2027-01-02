export function mediaOf(project) {
  const screens = project.screens ?? []
  const photos = [...screens, ...(project.more ?? [])]
  if (!project.clip) return photos
  return [{ name: 'Video', thumb: screens[0]?.image, playable: true, ...project.clip }, ...photos]
}

export function stripOf(count, current, room) {
  if (count <= room) return { start: 0, end: count, rest: 0 }
  const shown = room - 1
  const start = current < shown ? 0 : Math.min(current - shown + 1, count - room)
  const last = start + room >= count
  const end = last ? count : start + shown
  return { start, end, rest: count - end }
}
