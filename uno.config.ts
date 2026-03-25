import { defineConfig } from "unocss"

export const colors = ["blue", "red", "emerald", "amber"] as const

export default defineConfig({
  theme: {
    colors: {
      yellowPoul: "#ffc500"
    }
  },
  shortcuts: [
    [
      new RegExp(`^area-highlight(?:-(${colors.join("|")}))?$`),
      ([, color = "yellow-poul"]) => `outline outline-2 outline-dashed outline-${color} bg-${color}/10`
    ]
  ]
})
