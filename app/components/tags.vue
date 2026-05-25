<script setup lang="ts">
  interface Props {
    label: string
    name?: string
  }
  withDefaults(defineProps<Props>(), {
    name: 'tag',
  })
</script>

<template>
  <div
    :name="name"
    class="bg-primary/10 border-primary/20 text-primary hover:bg-primary/20 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-sm transition-colors"
  >
    {{ label }}
  </div>
</template>
