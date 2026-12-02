import { Outfit, Caveat } from "next/font/google"

export const outfit = Outfit({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-lp" })
export const caveat = Caveat({ subsets: ["latin"], weight: ["600"], variable: "--font-hand" })
export const landingFonts = `${outfit.variable} ${caveat.variable}`
