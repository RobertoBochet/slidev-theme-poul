<script setup lang="ts">
import { PropType } from "vue"
import { Person } from "../types/credits"

const { people } = defineProps({
  people: {
    type: Array as PropType<Person[]>,
    required: true
  }
})
</script>

<template>
  <div class="flex justify-evenly">
    <div v-for="{ name, email } in people" :key="name" class="px-3 flex flex-col items-center text-center">
      <span class="leading-none text-[var(--slidev-theme-primary)]">{{ name }}</span>
      <a v-if="email" :href="`mailto:${email}`" class="text-xs mt-1">{{ email }}</a>
    </div>
  </div>
</template>
