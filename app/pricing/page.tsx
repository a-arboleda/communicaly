import type { Metadata } from "next"
import Link from "next/link"
import { MotionRoot, Reveal, MaskLines } from "@/components/landing/motion"
import PricingCards from "@/components/landing/PricingCards"
import PlusBenefits from "@/components/landing/PlusBenefits"
import LandingFooter from "@/components/landing/LandingFooter"
import { landingFonts } from "@/components/landing/fonts"
import { plusPrice, pricingFaq } from "@/data/plans"
import "@/components/landing/landing.css"

export const metadata: Metadata = {
  title: "Pricing",
  description: `English speaking practice is free. Communicaly Plus is $${plusPrice.monthly} a month: more frameworks, saved recordings and progress tracking.`,
}

const rows: Array<{ feature: string; free: string | boolean; plus: string | boolean }> = [
  { feature: "Today’s pick, plus every story whenever you like", free: true, plus: true },
  { feature: "Automatic coherence check", free: true, plus: true },
  { feature: "Frameworks", free: "PREP, What / So what / Now what", plus: "+ PARA, RASE, 4 Cs" },
  { feature: "Role-play practices", free: false, plus: true },
  { feature: "Past stories and transcripts", free: true, plus: true },
  { feature: "Phrasal verbs practice and videos", free: true, plus: true },
  { feature: "Recordings", free: "Stay on your phone, not saved", plus: "Saved privately, play them back" },
  { feature: "Progress tracking", free: false, plus: true },
  { feature: "Collections: work, identity, feelings", free: false, plus: true },
  { feature: "Phrase deck", free: false, plus: true },
]

function Cell({ value }: { value: string | boolean }) {
  if (value === true) return <span className="text-[#3a1fc9]" aria-label="Included">●</span>
  if (value === false) return <span className="text-[#c9c5d6]" aria-label="Not included">–</span>
  return <span>{value}</span>
}

export default function PricingPage() {
  return (
    <MotionRoot className={`lp ${landingFonts} bg-white pt-[88px] text-[#1b1530]`}>
      <section aria-labelledby="pricing-title" className="px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal as="p" className="lp-fade lp-hand text-[28px] text-[#3a1fc9]">simple, no tricks</Reveal>
          <MaskLines as="h1" id="pricing-title" lines={["Practise free, as much as you like.", "Go Plus to see yourself grow."]} className="mt-2 text-[clamp(2.6rem,6vw,5rem)] font-light leading-[1] tracking-[-.05em]" />
        </div>
        <Reveal className="mt-14" threshold={0.1}>
          <PricingCards />
        </Reveal>
        <p className="mx-auto mt-6 max-w-[920px] text-center text-sm text-[#6b6880]">
          Prices in US dollars. Local taxes may be added at checkout. Payments are handled by Paddle. See our{" "}
          <Link href="/terms" className="underline underline-offset-4 hover:text-[#1b1530]">terms</Link> and{" "}
          <Link href="/refunds" className="underline underline-offset-4 hover:text-[#1b1530]">refund policy</Link>.
        </p>
      </section>

      <section aria-labelledby="compare-title" className="mx-auto max-w-[920px] px-5 pb-24 sm:px-8">
        <h2 id="compare-title" className="text-3xl font-light tracking-[-.03em]">Compare plans</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="border-b border-[#1b1530] text-sm text-[#6b6880]">
                <th scope="col" className="py-3 pr-4 font-medium">Feature</th>
                <th scope="col" className="w-[28%] py-3 pr-4 font-medium">Free</th>
                <th scope="col" className="w-[28%] py-3 font-medium text-[#3a1fc9]">Plus</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.feature} className="border-b border-[#ebe9f1] align-top">
                  <th scope="row" className="py-4 pr-4 font-normal">{r.feature}</th>
                  <td className="py-4 pr-4 text-[#4a4760]"><Cell value={r.free} /></td>
                  <td className="py-4 text-[#4a4760]"><Cell value={r.plus} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="why-plus" className="lp-dark bg-[#1b1530] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-[1180px]">
          <MaskLines id="why-plus" lines={["What you get with Plus"]} className="text-[clamp(2.2rem,4.8vw,3.6rem)] font-light leading-[1] tracking-[-.045em]" />
          <Reveal className="mt-12" threshold={0.1}>
            <PlusBenefits />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto max-w-[760px] px-5 py-24 sm:px-8">
        <h2 id="faq-title" className="text-3xl font-light tracking-[-.03em]">Questions</h2>
        <div className="mt-6">
          {pricingFaq.map(f => (
            <details key={f.q} className="group border-b border-[#ebe9f1] py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg">
                {f.q}
                <span className="text-2xl text-[#3a1fc9] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-[#4a4760]">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-12 text-center">
          <Link href="/today" className="inline-flex rounded-full bg-[#3a1fc9] px-7 py-4 font-medium text-white transition-transform hover:-translate-y-0.5">Try today’s pick, free</Link>
        </p>
      </section>

      <LandingFooter />
    </MotionRoot>
  )
}
