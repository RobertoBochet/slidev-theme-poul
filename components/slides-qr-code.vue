<script lang="ts" setup>
import QRCode from "qrcode.vue"
import { computed } from "vue"

const {
  foreground,
  background,
  size,
  value: _value
} = defineProps({
  foreground: {
    type: String,
    default: "var(--slidev-qrcode-foreground-color)"
  },
  background: {
    type: String,
    default: "var(--slidev-qrcode-background-color)"
  },
  size: {
    type: Number,
    default: 150
  },
  value: {
    type: String,
    default: undefined
  }
})

const currentUrl = computed(() => window.location.href.replace(/\/[0-9]+$/, ""))

const value = computed(() => _value ?? currentUrl.value)
</script>

<template>
  <QRCode :value="value" render-as="svg" :foreground="foreground" :background="background" :size="size" />
</template>
