<script setup lang="ts">
const { class: _class } = defineProps({
  class: {
    type: String,
    default: ""
  }
})
</script>

<template>
  <div :class="`slidev-layout layout-center flex flex-col justify-center items-center ${_class}`">
    <slot />
  </div>
</template>

<style scoped>
.layout-center {
  :deep(p) {
    text-align: center;
  }

  :deep(.slidev-code-wrapper) {
    width: 80%;
  }
}
</style>
