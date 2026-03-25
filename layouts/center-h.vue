<script setup lang="ts">
import Center from "./center.vue"

const { class: _class } = defineProps({
  class: {
    type: String,
    default: ""
  }
})
</script>

<template>
  <Center :class="`justify-start! ${_class}`">
    <slot />
  </Center>
</template>
