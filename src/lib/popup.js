import { shallowRef } from 'vue'

export const popup = shallowRef(null)

export function openPopup(project, kind) {
  popup.value = { project, kind }
}

export function closePopup() {
  popup.value = null
}
