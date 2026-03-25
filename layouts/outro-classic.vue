<script setup lang="ts">
import { computed } from "vue"
import { useSlideContext } from "@slidev/client"
import Credits from "../components/credits.vue"
import LicenseBadge from "../components/license-badge.vue"
import Logo from "../components/logo.vue"

const { class: _class } = defineProps({
  class: {
    type: String,
    default: ""
  }
})

const { $slidev } = useSlideContext()

const title = computed(() => $slidev.configs.title)
</script>

<template>
  <div
    class="slidev-layout full w-full h-full grid grid-flow-col grid-rows-[minmax(0,1fr)_minmax(0,4fr)_minmax(0,1fr)] gap-5 place-items-center justify-items-center py-2"
  >
    <div class="text-15">Thank you for your attention!</div>

    <div class="self-stretch justify-self-stretch grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10">
      <div class="flex flex-col justify-between">
        <div :class="_class">
          <slot>
            <h1>{{ title }}</h1>
          </slot>
        </div>

        <div class="self-stretch justify-self-stretch flex justify-center h-[50%]">
          <Logo />
        </div>
      </div>

      <div class="">
        <Credits class="h-full" />
      </div>
    </div>

    <div>
      <LicenseBadge />
    </div>
  </div>
</template>
