<template>
  <transition name="toast" appear>
    <div v-if="visible" :class="['max-w-sm w-full shadow-lg rounded-md px-4 py-3 flex items-start gap-3', colorClass]">
      <div class="flex-shrink-0">
        <slot name="icon">
          <svg v-if="type==='success'" class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
          <svg v-else-if="type==='error'" class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          <svg v-else class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M21 12A9 9 0 1112 3a9 9 0 019 9z"></path></svg>
        </slot>
      </div>
      <div class="flex-1 text-sm text-white break-words">
        {{ message }}
      </div>
      <button @click="close" class="ml-2 text-white opacity-90 hover:opacity-100 focus:outline-none">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'

const props = defineProps({
  message: { type: String, required: true },
  type: { type: String, default: 'success' },
  duration: { type: Number, default: 4000 },
  id: { type: [String, Number], required: false }
})

const emit = defineEmits(['closed'])

const visible = ref(true)
let hideTimer = null

const colorClass = computed(() => {
  switch (props.type) {
    case 'error': return 'bg-red-600'
    case 'warning': return 'bg-yellow-600'
    default: return 'bg-green-600'
  }
})

function scheduleClose() {
  clearTimeout(hideTimer)
  hideTimer = setTimeout(() => {
    visible.value = false
    // leave transition duration -> 300ms
    setTimeout(() => emit('closed', props.id), 300)
  }, props.duration)
}

function close() {
  clearTimeout(hideTimer)
  visible.value = false
  setTimeout(() => emit('closed', props.id), 300)
}

onMounted(() => scheduleClose())
onBeforeUnmount(() => clearTimeout(hideTimer))
</script>

<style scoped>
.toast-enter-from { transform: translateY(-10px); opacity: 0 }
.toast-enter-active { transition: all .2s ease; }
.toast-leave-to { transform: translateY(-8px); opacity: 0 }
.toast-leave-active { transition: all .2s ease; }
</style>
