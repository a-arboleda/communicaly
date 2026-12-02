import Link from "next/link"
import type { CSSProperties } from "react"
import { frameworkPlans, topicForDate, topics } from "@/data/today"
import { MotionRoot, Reveal, MaskLines, ScrollText, CountUp, Sheet, Exit } from "@/components/landing/motion"
import HeroPanel from "@/components/landing/HeroPanel"
import CoachStory from "@/components/landing/CoachStory"
import FinalCta from "@/components/landing/FinalCta"
import PlusBenefits from "@/components/landing/PlusBenefits"
import PricingCards from "@/components/landing/PricingCards"
import { landingFonts } from "@/components/landing/fonts"
import LandingFooter from "@/components/landing/LandingFooter"
import "@/components/landing/landing.css"

export const revalidate = 3600


const toolkit = [
  { n: "01", label: "Today’s pick", title: "A story, a take and a question we picked for you. Then as many more as you like.", href: "/today", bg: "#f08a3c", ink: "#1b1530", r: "-4deg" },
  { n: "02", label: "Frameworks", title: "Simple shapes for your answer: PREP and What / So what / Now what.", href: "/tools#frameworks", bg: "#f28cc0", ink: "#1b1530", r: "3deg" },
  { n: "03", label: "Coherence check", title: "Your answer, transcribed and checked right on your phone.", href: "/today", bg: "#3a1fc9", ink: "#ffffff", r: "-2deg" },
  { n: "04", label: "Story library", title: "Every past story with its transcript and a quick practice.", href: "/episodes", bg: "#f6c945", ink: "#1b1530", r: "2deg" },
  { n: "05", label: "Phrasal verbs", title: "28 particles and multi-word verbs, plus a mock test.", href: "/tools/phrasal-verbs", bg: "#8193ec", ink: "#1b1530", r: "-3deg" },
  { n: "06", label: "Video series", title: "Short videos on practising on your own, your way.", href: "/tools#videos", bg: "#1b1530", ink: "#ffffff", r: "4deg" },
] as const

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

export default function Home() {
  const now = new Date()
  const today = topicForDate(now)
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() + i)
    return { day: i === 0 ? "Today" : DAY[d.getDay()], topic: topicForDate(d) }
  })
  const takes = topics.map(t => t.take)

  return (
    <MotionRoot className={`lp ${landingFonts} bg-white pt-[88px] text-[#1b1530]`}>
      {/* ---------- hero ---------- */}
      <section aria-labelledby="home-title" className="px-4 pb-10 pt-10 text-center sm:px-8 sm:pt-16">
        <Reveal className="lp-fade mb-6 inline-flex items-center gap-2 rounded-full bg-[#f5f4f8] px-4 py-2 text-sm text-[#4a4760]" style={{ "--d": ".1s" } as CSSProperties}>
          <span className="h-2 w-2 rounded-full bg-[#f08a3c]" /> Today: {today.title}
        </Reveal>
        <MaskLines as="h1" lines={["Make your English", "feel like you"]} className="mx-auto max-w-[14ch] text-[clamp(2.9rem,7.4vw,6.4rem)] font-light leading-[.98] tracking-[-.05em] sm:max-w-none" />
        <Reveal className="mx-auto mt-7 max-w-xl">
          <p className="lp-rise text-lg leading-relaxed text-[#4a4760] sm:text-xl" style={{ "--d": ".3s" } as CSSProperties}>
            Listen to a short story, decide what you think, and say it out loud, your way. One story or ten, whenever you feel like it. No homework, no grades. Just practice you’ll enjoy, and a few surprises about who you are in English.
          </p>
          <div className="lp-rise mt-8 flex flex-wrap items-center justify-center gap-3" style={{ "--d": ".45s" } as CSSProperties}>
            <Link href="/today" className="rounded-full bg-[#3a1fc9] px-6 py-3.5 font-medium text-white transition-transform hover:-translate-y-0.5">Try today’s pick</Link>
            <a href="#how" className="rounded-full border border-[#d9d6e3] px-6 py-3.5 font-medium transition-colors hover:border-[#1b1530]">See how it works</a>
          </div>
        </Reveal>
        <HeroPanel />
      </section>

      {/* ---------- the problem ---------- */}
      <Exit as="section" aria-label="Why" className="mx-auto max-w-[1100px] px-5 pb-32 pt-24 sm:px-8 sm:pb-44 sm:pt-36">
        <p className="lp-hand mb-4 text-[28px] text-[#3a1fc9]">be honest…</p>
        <ScrollText
          className="text-[clamp(1.8rem,4vw,3.3rem)] font-light leading-[1.15] tracking-[-.035em]"
          text="Somewhere along the way, English turned into homework: rules, tests, the fear of getting it wrong. But speaking isn’t an exam. It’s how you share what you think, what you feel and what makes you laugh. Here you practise by answering real questions, and find out how you like to sound in English."
          mark="how you like to sound in English."
        />
        <Reveal className="mt-14 flex items-end justify-center gap-3 text-[#3a1fc9] sm:mt-20">
          <p className="lp-hand pb-10 text-[26px] leading-none">here’s what one story looks like</p>
          <svg className="lp-arrow h-24 w-16 shrink-0" viewBox="0 0 64 96" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 6c30 4 46 22 38 44-5 14-16 22-14 38" />
            <path d="M22 78l10 12 12-10" />
          </svg>
        </Reveal>
      </Exit>

      {/* ---------- how a session goes ---------- */}
      <Sheet id="how" labelledBy="how-title" className="-mt-20 scroll-mt-24 bg-[#f1effa] px-5 py-20 sm:-mt-28 sm:px-8 sm:py-28">
        <div className="lp-sheet-body mx-auto max-w-[1180px]">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal as="p" className="lp-fade text-sm font-medium uppercase tracking-[.16em] text-[#6b6880]">How a practice goes</Reveal>
            <MaskLines id="how-title" lines={["Four small moves.", "About five minutes."]} className="mt-4 text-[clamp(2.4rem,5.4vw,4.4rem)] font-light leading-[1] tracking-[-.045em]" />
          </div>
          <div className="mt-10 lg:mt-4">
            <CoachStory />
          </div>
        </div>
      </Sheet>

      {/* ---------- toolkit ---------- */}
      <section aria-labelledby="kit-title" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-[1180px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <MaskLines id="kit-title" lines={["Small tools for", "practising your way"]} className="text-[clamp(2.2rem,4.8vw,4rem)] font-light leading-[1] tracking-[-.045em]" />
            <Reveal as="p" className="lp-fade max-w-sm text-lg text-[#4a4760]">Start with today’s topic. When you want more, the rest is one tap away.</Reveal>
          </div>
          <Reveal className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3" threshold={0.1}>
            {toolkit.map((t, i) => (
              <div key={t.n} className={i % 3 === 1 ? "lg:-translate-y-10" : ""}>
              <Link href={t.href} className="lp-card group block rounded-[30px] bg-[#f5f4f8] p-3" style={{ "--d": `${i * 0.08}s`, "--r": t.r } as CSSProperties}>
                <p className="px-3 pb-6 pt-3 text-lg leading-snug">{t.title}</p>
                <div className="lp-card-inner lp-grain relative flex aspect-[5/3] flex-col justify-between overflow-hidden rounded-[24px] p-5" style={{ background: t.bg, color: t.ink }}>
                  <span className="text-sm font-medium">{t.label}</span>
                  <span className="flex items-end justify-between">
                    <span className="text-[clamp(4rem,7vw,5.5rem)] font-light leading-[.8] tracking-[-.05em]">{t.n}</span>
                    <span className="lp-card-arrow text-2xl" aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- numbers ---------- */}
      <Exit as="section" aria-label="In numbers" className="mx-auto max-w-[1180px] px-5 pb-32 sm:px-8 sm:pb-44">
        {[
          { art: "#3a1fc9", tag: "per story", tagBg: "#f28cc0", r: "-8deg", value: <><CountUp to={5} /> min</>, text: "Enough to listen, answer and try again. Small enough for the bus, so you can do one or keep going." },
          { art: "#f6c945", tag: "of you talking", tagBg: "#8193ec", r: "6deg", value: <><CountUp to={90} /> s</>, text: "That’s the longest answer you can record. Most good answers fit in 40 seconds." },
          { art: "#f08a3c", tag: "stories so far", tagBg: "#f6c945", r: "-5deg", value: <CountUp to={topics.length} />, text: "Everyday situations, each with a take to react to and a transcript to read." },
          { art: "#f28cc0", tag: "recordings uploaded", tagBg: "#f08a3c", r: "7deg", value: "0", text: "Your voice is transcribed on your own phone. Nothing is sent anywhere." },
        ].map((row, i) => (
          <Reveal key={i} className="grid items-center gap-5 border-b border-[#ebe9f1] py-8 sm:grid-cols-[150px_1fr_300px] sm:gap-10">
            <div className="lp-num-art lp-grain relative hidden aspect-[6/5] overflow-hidden rounded-[22px] sm:block" style={{ background: row.art }} aria-hidden="true">
              <span className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-white/25" />
              <span className="absolute left-4 top-4 h-6 w-6 rounded-full bg-white/60" />
            </div>
            <div className="relative">
              <span className="lp-pill absolute -top-3 left-2 z-10 rounded-full px-3 py-1 text-sm text-[#1b1530]" style={{ background: row.tagBg, "--r": row.r } as CSSProperties}>{row.tag}</span>
              <p className="text-[clamp(4.5rem,11vw,9rem)] font-light leading-none tracking-[-.06em] tabular-nums">{row.value}</p>
            </div>
            <p className="lp-fade text-base leading-relaxed text-[#4a4760]">{row.text}</p>
          </Reveal>
        ))}
      </Exit>

      {/* ---------- this week ---------- */}
      <Sheet labelledBy="week-title" className="-mt-20 bg-[#f1effa] px-5 py-24 sm:-mt-28 sm:px-8 sm:py-28">
        <div className="lp-sheet-body mx-auto max-w-[1180px]">
          <MaskLines id="week-title" lines={["A fresh pick every day.", "Practise as many as you like."]} className="max-w-3xl text-[clamp(2.2rem,4.8vw,4rem)] font-light leading-[1] tracking-[-.045em]" />
          <Reveal as="p" className="lp-fade mt-5 max-w-xl text-lg text-[#4a4760]">Each day we pick one story to start with, so you never have to choose. Every story stays open, though: come back as often as you want and answer as many as you like.</Reveal>
          <Reveal className="mt-12 -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-7 sm:overflow-visible sm:px-0" threshold={0.1}>
            {week.map((d, i) => {
              const isToday = i === 0
              return (
                <div key={i} className={`lp-card flex min-h-[220px] w-[200px] shrink-0 snap-start flex-col justify-between rounded-[24px] p-4 sm:w-auto ${isToday ? "bg-[#3a1fc9] text-white" : "bg-white"}`} style={{ "--d": `${i * 0.06}s` } as CSSProperties}>
                  <div>
                    <p className={`text-sm font-medium ${isToday ? "text-[#f6c945]" : "text-[#6b6880]"}`}>{d.day}</p>
                    <p className="mt-3 text-lg leading-tight tracking-[-.01em]">{d.topic.title}</p>
                  </div>
                  <p className={`text-xs ${isToday ? "text-white/75" : "text-[#6b6880]"}`}>{frameworkPlans[d.topic.framework].fits}</p>
                </div>
              )
            })}
          </Reveal>
          <Link href="/episodes" className="mt-8 inline-flex rounded-full border border-[#1b1530] px-6 py-3 font-medium transition-colors hover:bg-[#1b1530] hover:text-white">Browse all {topics.length} stories</Link>
        </div>
      </Sheet>

      {/* ---------- plus ---------- */}
      <Sheet id="plus" labelledBy="plus-title" className="lp-dark mt-24 scroll-mt-24 bg-[#1b1530] px-5 py-20 sm:mt-32 sm:px-8 sm:py-28">
        <div className="lp-sheet-body mx-auto max-w-[1180px]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Reveal as="p" className="lp-fade inline-flex items-center gap-2 rounded-full bg-[#f6c945] px-4 py-1.5 text-sm font-medium text-[#1b1530]">Communicaly Plus</Reveal>
              <MaskLines id="plus-title" lines={["Go deeper", "into your English"]} className="mt-5 text-[clamp(2.4rem,5.4vw,4.4rem)] font-light leading-[1] tracking-[-.045em]" />
            </div>
            <Reveal as="p" className="lp-fade max-w-sm text-lg text-white/70">Practising stays free. Plus is for when you want to keep your recordings, hear your voice change over time and talk about the things that really matter to you.</Reveal>
          </div>
          <Reveal className="mt-14" threshold={0.1}>
            <PlusBenefits />
          </Reveal>
        </div>
      </Sheet>

      {/* ---------- pricing ---------- */}
      <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p className="lp-hand text-[28px] text-[#3a1fc9]">simple, no tricks</p>
          <MaskLines id="pricing-title" lines={["Free to practise.", "Plus when you want more."]} className="mt-2 text-[clamp(2.2rem,4.8vw,4rem)] font-light leading-[1] tracking-[-.045em]" />
        </div>
        <Reveal className="mt-14" threshold={0.1}>
          <PricingCards />
        </Reveal>
        <p className="mt-8 text-center text-[#4a4760]">
          <Link href="/pricing" className="underline decoration-[#d9d6e3] underline-offset-4 hover:decoration-[#1b1530]">Compare plans and read the FAQ</Link>
        </p>
      </section>

      {/* ---------- takes marquee ---------- */}
      <section aria-labelledby="takes-title" className="lp-marquee-wrap overflow-hidden py-16 sm:py-24">
        <div className="mx-auto mb-12 max-w-3xl px-5 text-center">
          <MaskLines id="takes-title" lines={["Questions you’ll", "actually want to answer"]} className="text-[clamp(2.2rem,4.8vw,4rem)] font-light leading-[1] tracking-[-.045em]" />
          <Reveal as="p" className="lp-fade lp-hand mt-4 text-[28px] text-[#3a1fc9]">and you might surprise yourself.</Reveal>
        </div>
        {[0, 1].map(row => {
          const list = row ? [...takes].reverse() : takes
          return (
            <div key={row} className={`lp-marquee ${row ? "lp-reverse mt-4" : ""}`} aria-hidden={row === 1}>
              {[...list, ...list].map((t, i) => (
                <span key={i} className="mr-4 whitespace-nowrap rounded-full border border-[#e3e1ea] px-5 py-3 text-[15px] text-[#4a4760]">{t}</span>
              ))}
            </div>
          )
        })}
      </section>

      <FinalCta take={today.take} title={today.title} />

      <LandingFooter />
    </MotionRoot>
  )
}
