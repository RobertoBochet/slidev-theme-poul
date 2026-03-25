import { useSlideContext } from "@slidev/client"
import { computed } from "vue"
import { SourceCodeProvider } from "../types/source-code"

const computeSourceCodeProvider = (url: string): SourceCodeProvider => {
  if (/(https?:\/\/)?github/.test(url)) return "github"
  if (/(https?:\/\/)?gitlab/.test(url)) return "gitlab"
  if (/(https?:\/\/)?git\.poul\.org/.test(url)) return "gitlab"
  return "generic"
}

export default () => {
  const { $slidev } = useSlideContext()

  return computed(() => {
    if (!$slidev.configs.sourceCode) return undefined

    return {
      url: $slidev.configs.sourceCode,
      provider: computeSourceCodeProvider($slidev.configs.sourceCode)
    }
  })
}
