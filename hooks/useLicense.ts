import { useSlideContext } from "@slidev/client"
import cc0Badge from "../assets/license-badge/CC0-1.0.svg"
import ccBy4Badge from "../assets/license-badge/CC-BY-4.0.svg"
import ccBySa4Badge from "../assets/license-badge/CC-BY-SA-4.0.svg"
import ccByNcSa4Badge from "../assets/license-badge/CC-BY-NC-SA-4.0.svg"
import { computed } from "vue"
import { LicenseData, LicenseID } from "../types/license"

const licenseData = {
  "CC0-1.0": {
    link: "https://creativecommons.org/publicdomain/zero/1.0/",
    badge: cc0Badge,
    name: "Creative Commons Zero v1.0 Universal"
  },
  "CC-BY-4.0": {
    link: "https://creativecommons.org/licenses/by/4.0/",
    badge: ccBy4Badge,
    name: "Creative Commons Attribution 4.0 International License"
  },
  "CC-BY-SA-4.0": {
    link: "https://creativecommons.org/licenses/by-sa/4.0/",
    badge: ccBySa4Badge,
    name: "Creative Commons Attribution-ShareAlike 4.0 International License"
  },
  "CC-BY-NC-SA-4.0": {
    link: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
    badge: ccByNcSa4Badge,
    name: "Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License"
  }
} as const satisfies Record<LicenseID, LicenseData>

export default () => {
  const { $slidev } = useSlideContext()

  return computed(() => {
    if (!$slidev.configs.license) return undefined
    return licenseData[$slidev.configs.license]
  })
}
