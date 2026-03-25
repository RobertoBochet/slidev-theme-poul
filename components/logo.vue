<script setup lang="ts">
import { computed, PropType } from "vue"
import horizontalLogo from "../assets/logo/logo-horizontal-white.svg"
import horizontalColorLogo from "../assets/logo/logo-horizontal-color.svg"

type LogoType = "horizontal" | "horizontal-color"

const { type, class: _class } = defineProps({
  class: {
    type: String,
    default: ""
  },
  type: {
    type: String as PropType<LogoType>,
    default: "horizontal"
  }
})

const logoAssets = {
  horizontal: horizontalLogo,
  "horizontal-color": horizontalColorLogo
} as const satisfies Record<LogoType, string>

const logoAsset = computed(() => logoAssets[type])
</script>

<template>
  <a href="https://poul.org" target="blank" :class="_class">
    <img :src="logoAsset" alt="POuL logo" class="max-w-initial max-h-initial h-full w-auto object-contain" />
  </a>
</template>

<style scoped>
.logo {
}
</style>
