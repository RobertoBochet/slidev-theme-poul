<script setup lang="ts">
import { computed } from "vue"
import { useSlideContext } from "@slidev/client"
import Credits from "../components/credits.vue"
import GitSource from "../components/git-source.vue"
import Logo from "../components/logo.vue"

const { class: _class } = defineProps({
  class: {
    type: String,
    default: ""
  }
})

const { $slidev, $nav } = useSlideContext()

const title = computed(() => $slidev.configs.title)
</script>

<template>
  <div
    class="group/slide slidev-layout full w-full h-full grid grid-flow-col grid-rows-[minmax(0,6fr)_minmax(0,3fr)_minmax(0,2fr)] place-items-center justify-items-center"
  >
    <div :class="_class">
      <slot>
        <h1>{{ title }}</h1>
      </slot>
    </div>

    <div class="self-stretch justify-self-stretch flex justify-center">
      <Logo />
    </div>

    <div>
      <Credits type="speakers" />
    </div>

    <div class="absolute left-0 right-0 bottom-0 flex justify-center">
      <div
        class="m-2 px-2 py-1 transition duration-300 op-0 group-hover/slide:op-30 hover:bg-white hover:bg-op-20"
        @click="$nav.nextSlide"
      >
        Press Space for next page <carbon-arrow-right class="inline relative top-[2px]" />
      </div>
    </div>

    <div class="abs-br m-2 text-xl">
      <GitSource />
    </div>
  </div>
</template>
