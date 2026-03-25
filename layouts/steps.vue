<script setup lang="ts">
const {
  class: _class,
  classMain,
  classSteps,
  classContent
} = defineProps({
  class: {
    type: String,
    default: ""
  },
  classMain: {
    type: String,
    default: "flex flex-col items-center"
  },
  classSteps: {
    type: String,
    default: "w-1/2"
  },
  classContent: {
    type: String,
    default: "flex flex-col items-center w-full"
  }
})
</script>

<template>
  <div :class="`slidev-layout layout-steps w-full h-full flex flex-col items-center ${_class}`">
    <div :class="classMain">
      <slot />
    </div>

    <div :class="`mt-7 steps ${classSteps}`">
      <slot name="steps" />
    </div>

    <div :class="`mt-5 px-5 ${classContent}`">
      <slot name="content" />
    </div>
  </div>
</template>

<style scoped>
.layout-steps {
  :deep(p) {
    text-align: center;
  }

  :deep(.slidev-code-wrapper) {
    width: 80%;
  }

  .steps {
    :slotted(li) {
      opacity: 0.3;

      &:last-child {
        opacity: 1;
      }
    }
  }
}
</style>
