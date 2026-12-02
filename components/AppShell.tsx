// components/AppShell.tsx
"use client"

import { usePathname } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  if (pathname.startsWith("/prototype")) return <main>{children}</main>
  const isHome = ["/", "/pricing", "/terms", "/privacy", "/refunds"].includes(pathname) || pathname.startsWith("/today")

  return (
    <>
      <Navbar />
      {isHome ? (
        <main className="overflow-x-clip pb-8 print:mt-28">{children}</main>
      ) : (
        <>
          <main className="container pb-8 pt-[120px] print:mt-28">{children}</main>
          <Footer />
        </>
      )}
    </>
  )
}
