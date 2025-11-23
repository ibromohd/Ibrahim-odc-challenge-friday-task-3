<template>
  <div class="fixed top-4 right-4 z-50 flex flex-col gap-2 items-end">
    <BaseToast
      v-for="t in toasts"
      :key="t.id"
      :id="t.id"
      :message="t.message"
      :type="t.type"
      :duration="t.duration"
      @closed="onClosed"
    />
  </div>
</template>

<script setup>
import BaseToast from './BaseToast.vue'
import { toasts, removeToast } from '@/composables/useToast'

const onClosed = (id) => {
  removeToast(id)
}
</script>

<style scoped>
/* container-specific styling if needed */
</style>
