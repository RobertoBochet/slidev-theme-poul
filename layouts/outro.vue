<script setup lang="ts">
import Center from "@slidev/client/layouts/center.vue"
import { computed } from "vue"
import { getTitle } from "../components/utilities/metadata"

const props = defineProps({
  image: {
    type: String
  },
  backgroundSize: {
    type: String,
    default: "cover"
  }
})

const title = computed(() => getTitle($slidev))
</script>

<template>
  <Image class="flex flex-col justify-around text-center" :image="props.image" :backgroundSize="props.backgroundSize">
    <div class="text-20">Thank you!</div>

    <h1 class="mt-10 text-size-3xl">{{ title }}</h1>

    <slot></slot>

    <div class="flex justify-center mt-10">
      <People :short="false"/>
    </div>

    <div class="flex">
      <Logo />
    </div>

    <div class="abs-bl m-5 text-xl flex flex-row flex-nowrap items-center">
      <LicenseBadge hide-text />
      <GitSource />
    </div>

    <PoweredBySlidev class="abs-br m-5" />
  </Image>
</template>