import { defineAppSetup } from "@slidev/types"
import QRCode from "qrcode.vue"
import SlidesQRCode from "../components/slides-qr-code.vue"

export default defineAppSetup(({ app }) => {
  app.component("QRCode", QRCode)
  app.component("SlidesQRCode", SlidesQRCode)
})
