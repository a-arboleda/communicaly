"use client"

import Link from "next/link"
import { useEffect, useState, type CSSProperties, type ReactNode } from "react"
import { Reveal } from "@/components/landing/motion"

/* ---------- mock data: what a member who's been practising for a few weeks would see ---------- */

const member = { name: "Ana", days: 12, plan: "Plus" }
const week = [true, true, false, true, true, true, false] // Mon → Sun
const pointTimes = [18, 15, 16, 12, 13, 10, 9, 11, 8, 7, 7, 5, 6, 4] // seconds until the point, last 14 answers
const piecesUsed = [
  { label: "Your point", value: 92, color: "#3a1fc9" },
  { label: "A reason", value: 85, color: "#f6c945" },
  { label: "An example", value: 61, color: "#f28cc0" },
  { label: "A ‘but’", value: 34, color: "#8193ec" },
  { label: "Back to your point", value: 28, color: "#f08a3c" },
]
const said = [
  { line: "Honestly, I think a clean kitchen is a gift to tomorrow’s me.", topic: "Doing the Dishes", date: "Yesterday", tone: "#fdf0c4" },
  { line: "For me, it’s fine to be relieved. After a long week I just need my couch.", topic: "Canceling Plans", date: "Mon", tone: "#fcdcec" },
  { line: "I’d say trust is built in small boring moments, not big ones.", topic: "Trust Takes Time", date: "Last week", tone: "#e3defc" },
  { line: "What it taught me is that I don’t have to answer every message right away.", topic: "The Voice Message", date: "Last week", tone: "#fde2cc" },
]
const recordings = [
  { topic: "Doing the Dishes", date: "Yesterday", length: "0:41", tries: 2, wave: [30, 55, 40, 75, 60, 85, 45, 70, 50, 90, 65, 40, 72, 58, 36, 80, 52, 44] },
  { topic: "Canceling Plans", date: "Mon 30 Nov", length: "0:38", tries: 3, wave: [40, 62, 48, 70, 56, 88, 60, 46, 74, 52, 66, 38, 82, 50, 62, 44, 70, 34] },
  { topic: "Morning Coffee", date: "Day 1 · 19 Nov", length: "0:22", tries: 1, wave: [20, 30, 15, 28, 12, 22, 8, 18, 10, 24, 14, 9, 20, 12, 16, 10, 14, 8] },
]
const rolePlays = [
  { fw: "PARA", title: "Fixing a mistake at work", scene: "Your manager asks what went wrong with an order.", color: "#f6c945" },
  { fw: "RASE", title: "Calling your landlord", scene: "The heating has been broken for a week.", color: "#f28cc0" },
  { fw: "4 Cs", title: "Monday team update", scene: "Explain what you did and what’s next, in one minute.", color: "#8193ec" },
]
const collections = [
  { title: "Work", done: 3, total: 8, note: "Saying no, asking for a raise, small talk with your boss", color: "#f08a3c" },
  { title: "Identity", done: 1, total: 8, note: "Who you are in English, and in your first language", color: "#f28cc0" },
  { title: "Feelings", done: 0, total: 8, note: "The things that are harder to say, in any language", color: "#f6c945" },
]
const phrases = [
  { front: "That said…", back: "Show the other side without sounding unsure." },
  { front: "The thing is…", back: "Introduce your main reason, casually." },
  { front: "So yeah, that’s why I…", back: "Close the loop and land your point." },
]

const nav = [
  { id: "today", label: "Today" },
  { id: "progress", label: "Progress" },
  { id: "said", label: "What you’ve said" },
  { id: "recordings", label: "Recordings" },
  { id: "roleplays", label: "Role-plays" },
  { id: "collections", label: "Collections" },
  { id: "phrases", label: "Phrase deck" },
]

/* ---------- pieces ---------- */

function Section({ id, title, note, action, children }: { id: string; title: string; note?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 pt-14" aria-labelledby={`${id}-title`}>
      <Reveal className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div className="lp-rise">
          <h2 id={`${id}-title`} className="text-[1.9rem] font-light leading-none tracking-[-.035em]">{title}</h2>
          {note && <p className="lp-hand mt-1.5 text-[22px] text-[#3a1fc9]">{note}</p>}
        </div>
        {action}
      </Reveal>
      {children}
    </section>
  )
}

function PointChart() {
  const w = 600, h = 300, max = 20
  const pts = pointTimes.map((v, i) => [20 + (i * (w - 40)) / (pointTimes.length - 1), 16 + (1 - v / max) * (h - 40)] as const)
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ")
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full" role="img" aria-label="Seconds until your point, last 14 answers: from 18 seconds down to 4.">
      {[5, 10, 15].map(v => {
        const y = 16 + (1 - v / max) * (h - 40)
        return <g key={v}><line x1="20" x2={w - 20} y1={y} y2={y} stroke="#ebe9f1" /><text x="0" y={y + 4} fontSize="11" fill="#9b97ad">{v}s</text></g>
      })}
      <path className="lp-plus-line" d={d} fill="none" stroke="#3a1fc9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ strokeDasharray: 900 } as CSSProperties} />
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === pts.length - 1 ? 6 : 3.5} fill={i === pts.length - 1 ? "#f6c945" : "#3a1fc9"} stroke="#fff" strokeWidth="2" />)}
    </svg>
  )
}

function RecordingRow({ r }: { r: (typeof recordings)[number] }) {
  const [playing, setPlaying] = useState(false)
  return (
    <li className="flex items-center gap-4 rounded-[22px] bg-[#f5f4f8] p-3 pr-4">
      <button
        type="button"
        onClick={() => setPlaying(p => !p)}
        aria-label={playing ? `Pause ${r.topic}` : `Play ${r.topic}`}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1b1530] text-white"
      >
        {playing
          ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          : <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>}
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium">{r.topic}</p>
        <p className="text-sm text-[#6b6880]">{r.date} · {r.length} · {r.tries} {r.tries === 1 ? "try" : "tries"}</p>
      </div>
      <span className="hidden h-8 w-36 items-center gap-[2px] sm:flex" aria-hidden="true">
        {r.wave.map((v, i) => <span key={i} className={`flex-1 rounded-full bg-[#3a1fc9] ${playing ? "lp-eq-live" : ""}`} style={{ height: `${v}%`, opacity: playing ? 1 : 0.35, animationDelay: `${(i % 6) * -0.12}s` }} />)}
      </span>
    </li>
  )
}

function PhraseDeck() {
  const [i, setI] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const p = phrases[i % phrases.length]
  const next = () => { setFlipped(false); setI(n => n + 1) }
  return (
    <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
      <button
        type="button"
        onClick={() => setFlipped(f => !f)}
        className={`lp-grain relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-[28px] p-6 text-left transition-colors duration-500 ${flipped ? "bg-[#1b1530] text-white" : "bg-[#f6c945] text-[#1b1530]"}`}
        aria-label={flipped ? "Show the phrase" : "Show what it’s for"}
      >
        <span className="text-sm">{flipped ? "what it’s for" : `phrase ${(i % phrases.length) + 1} of ${phrases.length} · tap to flip`}</span>
        <span key={`${i}-${flipped}`} className="lp-pop-in text-[2rem] font-light leading-tight tracking-[-.03em]">{flipped ? p.back : `“${p.front}”`}</span>
      </button>
      <div className="flex gap-2 md:flex-col">
        <button type="button" onClick={next} className="flex-1 rounded-full bg-[#3a1fc9] px-6 py-3 font-medium text-white">I used it</button>
        <button type="button" onClick={next} className="flex-1 rounded-full border border-[#d9d6e3] px-6 py-3 font-medium hover:border-[#1b1530]">Show me again later</button>
      </div>
    </div>
  )
}

/* ---------- page ---------- */

export default function HomePrototype({ today, tomorrow }: {
  today: { slug: string; title: string; category: string; take: string; framework: string }
  tomorrow: { title: string; question: string }
}) {
  const [greeting, setGreeting] = useState("Hi")
  useEffect(() => {
    const hour = new Date().getHours()
    setGreeting(hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening")
  }, [])

  return (
    <div className="lg:grid lg:grid-cols-[250px_1fr]">
      {/* sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-screen flex-col justify-between border-r border-[#ebe9f1] p-6 lg:flex">
        <div>
          <Link href="/" className="text-lg">Communicaly</Link>
          <nav aria-label="App" className="mt-10 flex flex-col gap-1">
            {nav.map(n => (
              <a key={n.id} href={`#${n.id}`} className="rounded-full px-4 py-2.5 text-[15px] text-[#4a4760] transition-colors hover:bg-[#f5f4f8] hover:text-[#1b1530]">{n.label}</a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3 rounded-[20px] bg-[#f5f4f8] p-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f28cc0] font-medium">{member.name[0]}</span>
          <div className="text-sm">
            <p className="font-medium">{member.name}</p>
            <p className="text-[#6b6880]"><span className="rounded-full bg-[#f6c945] px-2 py-0.5 text-xs text-[#1b1530]">{member.plan}</span> · Settings</p>
          </div>
        </div>
      </aside>

      {/* top bar (mobile) */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#ebe9f1] bg-white/90 px-5 py-4 backdrop-blur-md lg:hidden">
        <Link href="/" className="text-lg">Communicaly</Link>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f28cc0] text-sm font-medium">{member.name[0]}</span>
      </header>

      <main className="mx-auto w-full max-w-[1000px] px-5 pb-36 pt-8 sm:px-8 lg:pt-12">
        {/* greeting */}
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="lp-rise">
            <h1 className="text-[clamp(2.4rem,6vw,3.6rem)] font-light leading-[1] tracking-[-.045em]">{greeting}, {member.name}.</h1>
            <p className="lp-hand mt-2 text-[26px] text-[#3a1fc9]">day {member.days} of being you, in English.</p>
          </div>
          <div className="lp-rise flex gap-2" style={{ "--d": ".1s" } as CSSProperties} aria-label="This week: practised 5 of 7 days">
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={i} className="flex flex-col items-center gap-1.5 text-xs text-[#6b6880]">
                <span className={`h-8 w-8 rounded-full ${week[i] ? "bg-[#f08a3c]" : i === 6 ? "border-2 border-dashed border-[#3a1fc9]" : "bg-[#ebe9f1]"}`} />{d}
              </span>
            ))}
          </div>
        </Reveal>

        {/* today */}
        <section id="today" className="scroll-mt-24 pt-10" aria-label="Today’s pick">
          <Reveal className="grid gap-4 md:grid-cols-[1.6fr_1fr]">
            <div className="lp-card lp-grain relative overflow-hidden rounded-[32px] bg-[#3a1fc9] p-6 text-white sm:p-8">
              <span className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#f28cc0]" aria-hidden="true" />
              <p className="text-sm text-white/75">Today’s pick · {today.category} · {today.framework}</p>
              <h2 className="mt-3 text-4xl font-light tracking-[-.04em]">{today.title}</h2>
              <p className="mt-4 max-w-md text-xl font-light leading-snug text-white/90">“{today.take}”</p>
              <Link href="/today" className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 font-medium text-[#3a1fc9] transition-transform hover:-translate-y-0.5">
                Start today’s pick <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="lp-card flex flex-col justify-between rounded-[32px] bg-[#f1effa] p-6" style={{ "--d": ".1s" } as CSSProperties}>
              <div>
                <p className="text-sm text-[#6b6880]">Up next · {tomorrow.title}</p>
                <p className="mt-3 text-xl font-light leading-snug">{tomorrow.question}</p>
              </div>
              <p className="lp-hand mt-6 text-[22px] text-[#3a1fc9]">fancy another one?</p>
            </div>
          </Reveal>
        </section>

        {/* progress */}
        <Section id="progress" title="Your progress" note="you’re getting to the point faster.">
          <Reveal className="grid gap-3 sm:grid-cols-3">
            {[
              { big: "4s", small: "until your point today", sub: "it was 18s on day 1", bg: "#f6c945" },
              { big: `${member.days}`, small: "days practised", sub: "5 this week", bg: "#f28cc0" },
              { big: "37", small: "answers recorded", sub: "about 21 minutes of you", bg: "#8193ec" },
            ].map((s, i) => (
              <div key={s.small} className="lp-card lp-grain rounded-[26px] p-5" style={{ background: s.bg, "--d": `${i * 0.08}s` } as CSSProperties}>
                <p className="text-6xl font-light tracking-[-.05em]">{s.big}</p>
                <p className="mt-2 font-medium">{s.small}</p>
                <p className="text-sm opacity-75">{s.sub}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-3 grid gap-3 md:grid-cols-[1.5fr_1fr]">
            <div className="rounded-[26px] border border-[#ebe9f1] p-5">
              <p className="font-medium">Seconds until your point</p>
              <p className="text-sm text-[#6b6880]">Your last 14 answers</p>
              <div className="mt-4"><PointChart /></div>
            </div>
            <div className="rounded-[26px] border border-[#ebe9f1] p-5">
              <p className="font-medium">Pieces you use</p>
              <p className="text-sm text-[#6b6880]">Share of answers with each piece</p>
              <ul className="mt-5 flex flex-col gap-3.5">
                {piecesUsed.map(p => (
                  <li key={p.label} className="text-sm">
                    <span className="flex justify-between"><span>{p.label}</span><span className="tabular-nums text-[#6b6880]">{p.value}%</span></span>
                    <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-[#f5f4f8]"><span className="lp-plus-bar block h-full origin-left rounded-full" style={{ width: `${p.value}%`, background: p.color }} /></span>
                  </li>
                ))}
              </ul>
              <p className="lp-hand mt-4 text-[20px] leading-tight text-[#3a1fc9]">try ending where you started this week.</p>
            </div>
          </Reveal>
        </Section>

        {/* what you've said */}
        <Section id="said" title="What you’ve said" note="a little more about you, every time.">
          <Reveal className="columns-1 gap-3 sm:columns-2">
            {said.map((s, i) => (
              <figure key={s.line} className="lp-card mb-3 break-inside-avoid rounded-[26px] p-5" style={{ background: s.tone, "--d": `${i * 0.08}s`, "--r": i % 2 ? "1.5deg" : "-1.5deg" } as CSSProperties}>
                <blockquote className="text-xl font-light leading-snug tracking-[-.015em]">“{s.line}”</blockquote>
                <figcaption className="mt-3 text-sm text-[#6b6880]">{s.topic} · {s.date}</figcaption>
              </figure>
            ))}
          </Reveal>
        </Section>

        {/* recordings */}
        <Section id="recordings" title="Your recordings" note="hear how your voice has changed." action={<button type="button" className="rounded-full border border-[#d9d6e3] px-4 py-2 text-sm hover:border-[#1b1530]">Compare day 1 with today</button>}>
          <ul className="flex flex-col gap-2">
            {recordings.map(r => <RecordingRow key={r.topic} r={r} />)}
          </ul>
        </Section>

        {/* role-plays */}
        <Section id="roleplays" title="Role-plays" note="real situations, no pressure.">
          <Reveal className="grid gap-3 md:grid-cols-3">
            {rolePlays.map((r, i) => (
              <button key={r.fw} type="button" className="lp-card group flex flex-col rounded-[28px] bg-[#f5f4f8] p-3 text-left" style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
                <span className="lp-card-inner lp-grain flex aspect-[5/3] w-full flex-col justify-between rounded-[22px] p-4" style={{ background: r.color }}>
                  <span className="text-sm">role-play · 3 min</span>
                  <span className="text-5xl font-light tracking-[-.05em]">{r.fw}</span>
                </span>
                <span className="px-2 pb-2 pt-4 font-medium">{r.title}</span>
                <span className="px-2 pb-2 text-sm text-[#6b6880]">{r.scene}</span>
              </button>
            ))}
          </Reveal>
        </Section>

        {/* collections */}
        <Section id="collections" title="Collections" note="go as deep as you like.">
          <Reveal className="grid gap-3 md:grid-cols-3">
            {collections.map((c, i) => (
              <div key={c.title} className="lp-card rounded-[26px] border border-[#ebe9f1] p-5" style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
                <span className="lp-grain block h-16 w-16 rounded-2xl" style={{ background: c.color }} aria-hidden="true" />
                <p className="mt-4 text-2xl font-light tracking-[-.03em]">{c.title}</p>
                <p className="mt-1 text-sm text-[#6b6880]">{c.note}</p>
                <span className="mt-4 block h-1.5 overflow-hidden rounded-full bg-[#f5f4f8]"><span className="block h-full rounded-full" style={{ width: `${(c.done / c.total) * 100}%`, background: c.color }} /></span>
                <p className="mt-1.5 text-xs text-[#6b6880]">{c.done} of {c.total} topics</p>
              </div>
            ))}
          </Reveal>
        </Section>

        {/* phrase deck */}
        <Section id="phrases" title="Your phrase deck" note="6 phrases to bring into today’s answer.">
          <PhraseDeck />
        </Section>
      </main>

      {/* tab bar (mobile) */}
      <nav aria-label="App" className="fixed inset-x-3 bottom-16 z-40 grid grid-cols-4 rounded-full bg-white/95 p-1.5 shadow-[0_10px_40px_-10px_rgba(27,21,48,.35)] backdrop-blur-md lg:hidden">
        {[["today", "Today"], ["progress", "Progress"], ["recordings", "Voice"], ["phrases", "Phrases"]].map(([id, label], i) => (
          <a key={id} href={`#${id}`} className={`rounded-full py-2.5 text-center text-sm ${i === 0 ? "bg-[#1b1530] text-white" : "text-[#4a4760]"}`}>{label}</a>
        ))}
      </nav>
    </div>
  )
}
