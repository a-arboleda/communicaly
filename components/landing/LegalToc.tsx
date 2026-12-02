"use client"

import { useEffect, useState } from "react"

/** Sticky contents list that follows the section you're reading. */
export default function LegalToc({ items }: { items: { id: string; heading: string }[] }) {
  const [active, setActive] = useState(items[0]?.id)

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
    }, { rootMargin: "-30% 0px -60% 0px" })
    items.forEach(i => { const el = document.getElementById(i.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [items])

  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <div className="sticky top-32">
        <p className="text-sm font-medium uppercase tracking-[.16em] text-[#6b6880]">On this page</p>
        <ol className="mt-4 flex flex-col border-l border-[#ebe9f1]">
          {items.map(i => (
            <li key={i.id}>
              <a
                href={`#${i.id}`}
                className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors ${active === i.id ? "border-[#3a1fc9] text-[#1b1530]" : "border-transparent text-[#6b6880] hover:text-[#1b1530]"}`}
              >
                {i.heading}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
