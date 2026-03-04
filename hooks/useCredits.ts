import { useSlideContext } from "@slidev/client"
import { computed } from "vue"

export default () => {
  const { $slidev } = useSlideContext()

  return computed(() => {
    if (!$slidev.configs.credits) return undefined

    const credits = $slidev.configs.credits

    return {
      authors: credits.filter(({ role }) => !role || role === "author"),
      speakers: credits.filter(({ role }) => !role || role === "speaker"),
      specialThanks: credits.filter(({ role }) => role === "specialThanks")
    }
  })
}
