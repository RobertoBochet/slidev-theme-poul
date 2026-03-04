<script setup lang="ts">
import { useSourceCode } from "../hooks"

const sourceCode = useSourceCode()
</script>

<template>
  <a
    v-if="sourceCode"
    :href="sourceCode.url"
    target="_blank"
    class="slidev-icon-btn font-size-8 block hover:color-initial"
  >
    <carbon-logo-github v-if="sourceCode.provider === 'github'" class="hover:color-black" />
    <carbon-logo-gitlab v-if="sourceCode.provider === 'gitlab'" class="hover:color-#fc6d25" />
    <carbon-logo-git v-if="sourceCode.provider === 'generic'" class="hover:color-#f05133" />
  </a>
</template>
