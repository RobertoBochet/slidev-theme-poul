import { computed } from "vue"
import { isDark } from "@slidev/client/logic/dark.ts"

export default () => computed(() => (isDark.value ? "dark" : "light"))
