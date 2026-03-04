<script setup lang="ts">
import { useLicense, useSourceCode } from "../hooks"

const {
  hideText,
  hideSourceCode,
  class: _class
} = defineProps({
  class: {
    type: String,
    default: "flex flex-col items-center justify-center"
  },
  hideText: {
    type: Boolean,
    default: false
  },
  hideSourceCode: {
    type: Boolean,
    default: false
  }
})

const license = useLicense()
const sourceCode = useSourceCode()
</script>

<template>
  <div v-if="license" :class="_class">
    <a rel="license noreferrer" :href="license.link" target="_blank">
      <img :src="license.badge" :alt="license.name" />
    </a>
    <div v-if="!hideText" class="text-2 text-center">
      This work is licensed under a<br />
      <a rel="license noreferrer" :href="license.link" target="_blank">{{ license.name }}</a>
      .<br />
      <div v-if="sourceCode && !hideSourceCode">
        Source code available <a :href="sourceCode.url" target="_blank" rel="noreferrer">here</a>
      </div>
    </div>
  </div>
</template>
