<script setup lang="ts">
import { computed } from 'vue'
import { handleBackground } from '@slidev/client/layoutHelper.ts'

const props = defineProps({
    image: {
        type: String,
        default: "../styles/poul/img/logo/logomark-white.svg"
    },
    backgroundSize: {
        type: String,
        default: 'contain',
    },
})

const style = computed(() => handleBackground(props.image, false, props.backgroundSize) )

</script>

<template>
    <div class="slidev-layout slidev-layout-image-bg center h-full grid place-content-center" :style="style">
        <slot/>
    </div>
</template>

<style>
.slidev-layout-image-bg::before {
  content: "";
  position: absolute;
  inset: 0;                     /* top/right/bottom/left = 0 */
  background: rgba(0, 0, 0, 0.75);
  z-index: 0;                   /* sotto il contenuto */
}

/* Porta il contenuto sopra l'overlay */
.slidev-layout-image-bg > * {
  position: relative;
  z-index: 1;
}
</style>
