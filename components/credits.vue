<script setup lang="ts">
import People from "./people.vue"
import { computed, PropType } from "vue"
import { useSlideContext } from "@slidev/client"

const { type, class: _class } = defineProps({
  class: {
    type: String,
    default: ""
  },
  type: {
    type: String as PropType<"all" | "speakers" | "authors" | "specialThanks">,
    default: "all"
  }
})
const showHeaders = computed(() => type === "all")

const { $slidev } = useSlideContext()

const credits = computed(() =>
  $slidev.configs.credits?.map(({ role, ...c }) => {
    if (!role) return { ...c, role: ["speaker", "author"] }
    if (role instanceof Array) return { ...c, role }
    return { ...c, role: [role] }
  })
)

const speakers = computed(() => credits.value?.filter(({ role }) => role.includes("speaker")))
const authors = computed(() => credits.value?.filter(({ role }) => role.includes("author")))
const specialThanks = computed(() => credits.value?.filter(({ role }) => role.includes("specialThanks")))

const areSpeakersAndAuthorsEqual = computed(
  () => !credits.value?.some(({ role }) => role.includes("author") !== role.includes("speaker"))
)

const showSpeakersAndAuthors = computed(
  () => speakers.value?.length && ["all", "speakers", "author"].includes(type) && areSpeakersAndAuthorsEqual.value
)
const showSpeakers = computed(
  () => speakers.value?.length && ["all", "speakers"].includes(type) && !areSpeakersAndAuthorsEqual.value
)
const showAuthors = computed(
  () => authors.value?.length && ["all", "authors"].includes(type) && !areSpeakersAndAuthorsEqual.value
)
const showSpecialThanks = computed(() => specialThanks.value?.length && ["all", "specialThanks"].includes(type))
</script>

<template>
  <div :class="`flex flex-col justify-evenly ${_class}`">
    <div v-if="showSpeakersAndAuthors">
      <h3 v-if="showHeaders" class="text-center text-4!">Speakers and Slides Authors</h3>
      <People v-if="speakers" :people="speakers" />
    </div>
    <div v-if="showSpeakers">
      <h3 v-if="showHeaders" class="text-center text-4!">Speakers</h3>
      <People v-if="speakers" :people="speakers" />
    </div>
    <div v-if="showAuthors">
      <h3 v-if="showHeaders" class="text-center text-4!">Slides Authors</h3>
      <People v-if="authors" :people="authors" />
    </div>
    <div v-if="showSpecialThanks">
      <h3 v-if="showHeaders" class="text-center text-4!">Special Thanks To</h3>
      <People v-if="specialThanks" :people="specialThanks" />
    </div>
  </div>
</template>
