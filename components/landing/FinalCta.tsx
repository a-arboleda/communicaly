"use client"

import Link from "next/link"
import { useScrollVar } from "@/components/landing/motion"

/** Last panel: today's take, big, and one button. It grows to full size as it scrolls in. */
export default function FinalCta({ take, title }: { take: string; title: string }) {
  const ref = useScrollVar<HTMLElement>("enter")
  return (
    <section ref={ref} aria-labelledby="cta-title" className="lp-cta px-3 sm:px-6">
      <div className="lp-cta-panel lp-grain relative mx-auto max-w-[1280px] overflow-hidden bg-[#8193ec] px-6 py-20 text-center text-white sm:py-28">
        <span className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-[#3a1fc9]" aria-hidden="true" />
        <span className="absolute -bottom-16 right-[8%] h-48 w-48 rounded-full bg-[#f6c945]" aria-hidden="true" />
        <svg className="absolute right-[18%] top-12 w-11 rotate-12" viewBox="0 0 36 30" aria-hidden="true"><path d="M18 0l18 30H0z" fill="#f28cc0" /></svg>
        <p className="lp-hand text-[28px] text-[#1b1530]">your turn —</p>
        <h2 id="cta-title" className="mx-auto mt-2 max-w-[16ch] text-[clamp(2.4rem,6vw,5rem)] font-light leading-[1] tracking-[-.045em]">“{take}”</h2>
        <p className="mt-6 text-lg text-white/90">Agree? Disagree? Today’s story: <em>{title}</em>.</p>
        <Link href="/today" className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#1b1530] px-7 py-4 text-base font-medium text-white transition-transform hover:-translate-y-0.5">
          Say what you think <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
