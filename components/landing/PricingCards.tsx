import Link from "next/link"
import type { CSSProperties } from "react"
import { freeFeatures, plusFeatures, plusPrice, plusAvailable, type PlanFeature } from "@/data/plans"

function List({ items, dark }: { items: PlanFeature[]; dark?: boolean }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map(f => (
        <li key={f.text} className="flex gap-3 leading-snug">
          <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="10" fill={dark ? "#f6c945" : "#ece9fb"} />
            <path d="M6 10.5l2.5 2.5L14 7.5" stroke="#1b1530" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={dark ? "text-white/90" : "text-[#4a4760]"}>{f.text}</span>
        </li>
      ))}
    </ul>
  )
}

/** Free and Plus side by side. Used on the home page and on /pricing. */
export default function PricingCards() {
  return (
    <div className="mx-auto grid max-w-[920px] gap-4 md:grid-cols-2">
      <div className="lp-card flex flex-col gap-7 rounded-[30px] border border-[#e3e1ea] bg-white p-7 sm:p-8" style={{ "--d": "0s" } as CSSProperties}>
        <div>
          <p className="text-sm font-medium uppercase tracking-[.16em] text-[#6b6880]">Free</p>
          <p className="mt-4 text-6xl font-light tracking-[-.05em]">$0</p>
          <p className="mt-2 text-[#4a4760]">All the practice you want, for everyone.</p>
        </div>
        <List items={freeFeatures} />
        <Link href="/today" className="mt-auto rounded-full border border-[#1b1530] px-6 py-3.5 text-center font-medium transition-colors hover:bg-[#1b1530] hover:text-white">Start practising</Link>
      </div>

      <div className="lp-card lp-grain relative flex flex-col gap-7 overflow-hidden rounded-[30px] bg-[#3a1fc9] p-7 text-white sm:p-8" style={{ "--d": ".12s" } as CSSProperties}>
        <span className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#f28cc0]" aria-hidden="true" />
        <div>
          <p className="flex items-center gap-3 text-sm font-medium uppercase tracking-[.16em] text-[#f6c945]">Plus</p>
          <p className="mt-4 text-6xl font-light tracking-[-.05em]">${plusPrice.monthly}<span className="text-xl text-white/70"> / month</span></p>
          <p className="mt-2 text-white/80">For when you want to see yourself get better.</p>
        </div>
        <List items={plusFeatures} dark />
        {plusAvailable ? (
          <Link href="/pricing" className="mt-auto rounded-full bg-[#f6c945] px-6 py-3.5 text-center font-medium text-[#1b1530] transition-transform hover:-translate-y-0.5">Get Plus</Link>
        ) : (
          <p className="mt-auto rounded-full bg-white/10 px-6 py-3.5 text-center font-medium text-white/90">Coming soon <span className="lp-hand ml-1 text-xl text-[#f6c945]">we’re almost there</span></p>
        )}
      </div>
    </div>
  )
}
