// app/layout.tsx
import type { Metadata } from "next"
import "@/app/globals.css"
import AppShell from "@/components/AppShell"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

export const metadata: Metadata = {
  title: {
    default: "Communicaly | English speaking practice you'll actually enjoy",
    template: "%s | Communicaly",
  },
  description:
    "English speaking practice you’ll enjoy: listen to a short story, say what you think, and find out how you like to sound in English.",
  keywords: [
    "Communicaly",
    "daily English practice",
    "English speaking exercises",
    "listening and shadowing",
    "ESL conversation prompts",
  ],
  openGraph: {
    type: "website",
    title: "Communicaly | English speaking practice you'll actually enjoy",
    description:
      "Short English stories and real questions. Say what you think, out loud, and find out how you like to sound in English.",
  },
  twitter: {
    card: "summary",
    title: "Communicaly | English speaking practice you'll actually enjoy",
    description:
      "Short English stories and real questions. Say what you think, out loud, and find out how you like to sound in English.",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.jpg" />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        {/* Print-only brand header (repeats on each page) */}
        <div className="hidden print:flex print:fixed print:top-0 print:left-0 print:right-0 print:z-50 print:bg-brand-200 items-center gap-3 px-6 py-3 border-b">
          <strong className="text-base">Communicaly — My Phrasebook</strong>
        </div>
        <AppShell>{children}</AppShell>
        <Analytics />
        <SpeedInsights/>
      </body>
    </html>
  )
}
