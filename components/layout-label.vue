<script setup lang="ts">
import { useSlideContext } from "@slidev/client"
import { computed } from "vue"

const { layout } = defineProps({
  layout: {
    type: String,
    default: undefined
  }
})
const { $frontmatter } = useSlideContext()

const _layout = computed(() => layout ?? ($frontmatter.layout as string))
</script>

<template>
  <div class="absolute top-0 left-0 p-1 outline-2 outline-dashed outline-dark dark:outline-light">
    layout: <code>{{ _layout }}</code>
  </div>
</template>
