import Link from "next/link"
import { MotionRoot, Reveal, MaskLines } from "@/components/landing/motion"
import LegalToc from "@/components/landing/LegalToc"
import LandingFooter from "@/components/landing/LandingFooter"
import { landingFonts } from "@/components/landing/fonts"
import { business, legalDocs, type LegalDoc } from "@/data/legal"
import "@/components/landing/landing.css"

const idFor = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

/** Shared layout for terms, privacy and refunds: same look as the landing, built for reading. */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const toc = doc.sections.map(s => ({ id: idFor(s.heading), heading: s.heading }))
  return (
    <MotionRoot className={`lp ${landingFonts} bg-white pt-[88px] text-[#1b1530]`}>
      <header className="px-5 pb-14 pt-12 sm:px-8 sm:pt-20">
        <div className="mx-auto max-w-[1100px]">
          <nav aria-label="Policies" className="flex flex-wrap gap-2">
            {Object.values(legalDocs).map(d => (
              <Link
                key={d.slug}
                href={`/${d.slug}` as `/${LegalDoc["slug"]}`}
                aria-current={d.slug === doc.slug ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm transition-colors ${d.slug === doc.slug ? "bg-[#1b1530] text-white" : "bg-[#f5f4f8] text-[#4a4760] hover:bg-[#ebe9f1]"}`}
              >
                {d.title}
              </Link>
            ))}
          </nav>
          <MaskLines as="h1" lines={[doc.title]} className="mt-10 text-[clamp(2.8rem,7vw,5.6rem)] font-light leading-[1] tracking-[-.05em]" />
          <Reveal className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <p className="lp-rise max-w-xl text-xl leading-relaxed text-[#4a4760]">{doc.lead}</p>
            <p className="lp-rise text-sm text-[#6b6880]" style={{ "--d": ".15s" } as React.CSSProperties}>Last updated {business.updated}</p>
          </Reveal>
          <Reveal className="mt-8">
            <p className="lp-rise lp-grain relative inline-block -rotate-1 rounded-2xl bg-[#f6c945] px-5 py-3" style={{ "--d": ".25s" } as React.CSSProperties}>
              <span className="lp-hand text-[24px] leading-tight">{doc.note}</span>
            </p>
          </Reveal>
        </div>
      </header>

      <div className="border-t border-[#ebe9f1] px-5 sm:px-8">
        <div className="mx-auto grid max-w-[1100px] gap-10 py-14 lg:grid-cols-[240px_1fr] lg:gap-20 lg:py-20">
          <LegalToc items={toc} />
          <article className="max-w-[680px]">
            {doc.sections.map((s, i) => (
              <section key={s.heading} id={idFor(s.heading)} className="scroll-mt-28 border-b border-[#ebe9f1] py-8 first:pt-0 last:border-0">
                <h2 className="flex items-baseline gap-4 text-2xl font-light tracking-[-.03em] sm:text-[28px]">
                  <span className="text-sm tabular-nums text-[#3a1fc9]">{String(i + 1).padStart(2, "0")}</span>{s.heading}
                </h2>
                <div className="mt-4 flex flex-col gap-4 text-[17px] leading-relaxed text-[#4a4760]">
                  {s.body.map((b, j) => typeof b === "string"
                    ? <p key={j}>{b}</p>
                    : (
                      <ul key={j} className="flex flex-col gap-2 pl-1">
                        {b.list.map(item => (
                          <li key={item} className="flex gap-3"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f08a3c]" aria-hidden="true" />{item}</li>
                        ))}
                      </ul>
                    ))}
                </div>
              </section>
            ))}
            <p className="mt-10 rounded-[22px] bg-[#f1effa] p-6 text-[#4a4760]">
              Something unclear? Write to <a href={`mailto:${business.email}`} className="text-[#3a1fc9] underline underline-offset-4">{business.email}</a> and a real person will answer.
            </p>
          </article>
        </div>
      </div>

      <LandingFooter />
    </MotionRoot>
  )
}
