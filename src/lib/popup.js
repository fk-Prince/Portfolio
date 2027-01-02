import { shallowRef } from 'vue'

export const popup = shallowRef(null)

export function openPopup(project, index = 0) {
  popup.value = { project, index }
}

export function closePopup() {
  popup.value = null
}
