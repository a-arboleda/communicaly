import Link from "next/link"

export default function LandingFooter() {
  return (
    <footer className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-6 px-5 py-12 text-sm text-[#4a4760] sm:px-8">
      <div className="flex flex-col gap-2">
        <span className="text-base text-[#1b1530]">Communicaly</span>
        <span className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#6b6880]">
          <Link href="/terms" className="hover:text-[#1b1530]">Terms</Link>
          <Link href="/privacy" className="hover:text-[#1b1530]">Privacy</Link>
          <Link href="/refunds" className="hover:text-[#1b1530]">Refunds</Link>
          <a href="mailto:hello@communicaly.com" className="hover:text-[#1b1530]">hello@communicaly.com</a>
        </span>
      </div>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
        <Link href="/today" className="hover:text-[#1b1530]">Today’s pick</Link>
        <Link href="/episodes" className="hover:text-[#1b1530]">Episodes</Link>
        <Link href="/tools" className="hover:text-[#1b1530]">Tools</Link>
        <Link href="/pricing" className="hover:text-[#1b1530]">Pricing</Link>
        <Link href="/about" className="hover:text-[#1b1530]">About</Link>
      </nav>
    </footer>
  )
}
