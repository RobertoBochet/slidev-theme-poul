<script setup lang="ts">
import { computed } from 'vue';
import { getSourceCode } from './utilities/source_code';

const sourceCode = computed(() => getSourceCode($slidev))
</script>

<template>
  <a v-if="sourceCode" :href="sourceCode.url" target="_blank" class="slidev-icon-btn font-size-8 block hover:color-initial">
    <carbon:logo-github class="hover:color-black" v-if="sourceCode.provider === 'github'" />
    <carbon:logo-gitlab class="hover:color-#fc6d25" v-if="sourceCode.provider === 'gitlab'" />
    <carbon:logo-git class="hover:color-#f05133" v-if="sourceCode.provider === 'generic'" />
  </a>
</template>
