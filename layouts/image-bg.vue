<script setup lang="ts">

const { image, backgroundSize } = defineProps({
    image: {
        type: String,
        default: "/img/logo/logomark-white.svg"
    },
    backgroundSize: {
        type: String,
        default: 'contain',
    },
})

</script>

<template>
    <div class="slidev-layout bg-image center h-full grid place-content-center before:absolute before:inset-0 before:content-empty before:opacity-20"
        :style="{ '--image': `url('${image}')` }">
        <slot />
    </div>
</template>

<style>
.bg-image::before {
    background: var(--image) no-repeat center;
    background-size: v-bind(backgroundSize);
}

.bg-image * {
    position: sticky;
}
</style>
