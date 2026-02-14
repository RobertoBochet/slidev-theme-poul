<script setup lang="ts">
import ImageRight from "@slidev/client/layouts/image-right.vue"
import { computed } from "vue"
import { getTitle } from "../components/utilities/metadata"

const props = defineProps({
  image: {
    type: String
  },
  backgroundSize: {
    type: String,
    default: "cover"
  },
})

const title = computed(() => getTitle($slidev))
</script>

<template>
  <ImageRight class="flex flex-col justify-around text-center" :image="props.image"
    :backgroundSize="props.backgroundSize">
    <h1>{{ title }}</h1>

    <slot></slot>

    <Logo/>

    <div class="flex justify-center mt-10">
      <People />
    </div>

    <div @click="$nav.nextSlide" class="mt-12 py-1" hover:bg="white op-10">
      Press Space for next page
      <carbon:arrow-right style="display: inline" />
    </div>

    <div class="abs-br m-2 text-xl">
      <GitSource />
    </div>
  </ImageRight>
</template>