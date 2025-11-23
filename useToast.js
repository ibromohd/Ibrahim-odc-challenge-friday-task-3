import { reactive } from 'vue'

export const toasts = reactive([])

let uid = 1

export function pushToast({ message, type = 'success', duration = 4000 }) {
  const id = uid++
  toasts.push({ id, message, type, duration })
  return id
}

export function removeToast(id) {
  const idx = toasts.findIndex(t => t.id === id)
  if (idx !== -1) toasts.splice(idx, 1)
}

export function useToast() {
  return { toasts, pushToast, removeToast }
}
