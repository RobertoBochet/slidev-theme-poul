<script setup lang="ts">
import { computed } from "vue"

const { class: _class, slot } = defineProps({
  class: {
    type: String,
    default: ""
  },
  slot: {
    type: String,
    default: "default"
  }
})

const areaHighlightClass = computed(() => [..._class.matchAll(/area-highlight[^ ]*/g)].at(0)?.at(0) ?? "area-highlight")
</script>

<template>
  <div :class="`relative flex flex-col justify-center items-center text-center ${areaHighlightClass} ${_class}`">
    <div :class="`absolute top-0 left-0 p-1 ${areaHighlightClass}`">
      <code>#{{ slot }}</code>
    </div>

    <slot></slot>
  </div>
</template>
