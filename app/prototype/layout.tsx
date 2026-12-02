import type { Metadata } from "next"
import Link from "next/link"
import { landingFonts } from "@/components/landing/fonts"
import { MotionRoot } from "@/components/landing/motion"
import "@/components/landing/landing.css"

// Clickable mock-ups of the signed-in product. Not linked from the site and not indexed.
export const metadata: Metadata = { title: "Prototype", robots: { index: false, follow: false } }

export default function PrototypeLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionRoot className={`lp ${landingFonts} min-h-screen bg-white text-[#1b1530]`}>
      <div className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-[#1b1530] p-1 text-xs text-white shadow-lg">
        <span className="px-3 text-[#f6c945]">Prototype</span>
        <Link href="/prototype/login" className="rounded-full px-3 py-1.5 hover:bg-white/10">Sign in</Link>
        <Link href="/prototype/home" className="rounded-full px-3 py-1.5 hover:bg-white/10">Home</Link>
        <Link href="/" className="rounded-full px-3 py-1.5 hover:bg-white/10">Site</Link>
      </div>
      {children}
    </MotionRoot>
  )
}
