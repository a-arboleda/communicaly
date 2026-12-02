"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"

const steps = [
  {
    n: "01", name: "Listen", color: "#f6c945",
    title: "A short story to start.",
    body: "Two minutes of easy, natural English about everyday life: plans that fall through, a voice message you never answered, a meeting that ran long. Just listen and enjoy it.",
    note: "no notes, no pausing. just listen.",
  },
  {
    n: "02", name: "Decide", color: "#f28cc0",
    title: "What do you really think?",
    body: "Read one take and pick a side: agree, disagree, it depends. There’s no right answer, only yours. A simple shape helps you say it: PREP for opinions, What / So what / Now what for stories.",
    note: "you can change your mind later.",
  },
  {
    n: "03", name: "Say it", color: "#f08a3c",
    title: "Answer out loud. Up to 90 seconds.",
    body: "Tap record and talk like you’d talk to a friend. Play with it, laugh at yourself, say it again. Nobody else hears it: your recording stays on your phone.",
    note: "messy is fine. that’s the point.",
  },
  {
    n: "04", name: "Check & try again", color: "#8193ec",
    title: "Hear how you sound, then make it yours.",
    body: "Your words appear on screen. You see where your point showed up, how your ideas connect, and one thing to play with next time. Then you try again, a little more like you.",
    note: "the second try is always better.",
  },
] as const

const transcript = ["For", "me,", "it’s", "totally", "fine.", "The", "thing", "is,", "after", "a", "long", "week", "I", "just", "need", "my", "couch.", "Like", "last", "Friday…"]

function Screen({ step, on }: { step: number; on: boolean }) {
  const cls = `lp-screen absolute inset-0 flex flex-col gap-4 p-5 ${on ? "is-on" : ""}`
  if (step === 0) return (
    <div className={cls}>
      <p className="text-xs font-medium tracking-[.14em] text-[#3a1fc9]">TODAY · PEOPLE</p>
      <p className="text-[28px] leading-[1.05] tracking-[-.03em]">Canceling Plans</p>
      <div className="lp-grain mt-2 flex flex-1 flex-col justify-between rounded-[22px] bg-[#3a1fc9] p-4 text-white">
        <div className="flex h-24 items-center gap-[3px]">
          {Array.from({ length: 28 }, (_, i) => (
            <span key={i} className="lp-eq flex-1 rounded-full bg-[#f6c945]" style={{ height: `${Math.round(25 + 70 * Math.abs(Math.sin(i * 1.7)))}%`, animationDelay: `${(i % 7) * -0.13}s` } as CSSProperties} />
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#3a1fc9"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          </span>
          <div className="flex-1">
            <div className="h-1 overflow-hidden rounded-full bg-white/25"><span className="lp-progress block h-full rounded-full bg-white" /></div>
            <p className="mt-1.5 flex justify-between text-[11px] text-white/80"><span>A friend cancels dinner</span><span>1:12</span></p>
          </div>
        </div>
      </div>
    </div>
  )
  if (step === 1) return (
    <div className={cls}>
      <p className="text-xs font-medium tracking-[.14em] text-[#3a1fc9]">WHERE DO YOU STAND?</p>
      <p className="text-[22px] leading-[1.2] tracking-[-.02em]">“It’s fine to secretly hope your plans get cancelled.”</p>
      <div className="grid grid-cols-2 gap-2 text-sm">
        {["I agree", "I disagree", "It depends", "Not sure yet"].map(s => (
          <span key={s} className={`rounded-2xl border border-[#e3e1ea] px-3 py-3 ${s === "It depends" ? "lp-pick" : ""}`}>{s}</span>
        ))}
      </div>
      <div className="rounded-[20px] bg-[#f5f4f8] p-4">
        <p className="text-xs text-[#6b6880]">Build it with PREP</p>
        <div className="mt-2 flex flex-wrap gap-1.5 text-[13px]">
          {["Point", "Reason", "Example", "Point"].map((p, i) => (
            <span key={i} className={`lp-chip rounded-full px-3 py-1.5 ${p === "Reason" && i === 1 ? "lp-chip-focus" : "bg-white"}`} style={{ "--d": `${0.5 + i * 0.12}s` } as CSSProperties}>{p}</span>
          ))}
        </div>
        <p className="lp-hand mt-2 text-[22px] leading-none text-[#3a1fc9]">today: really say <em>why</em></p>
      </div>
    </div>
  )
  if (step === 2) return (
    <div className={cls}>
      <p className="text-xs font-medium tracking-[.14em] text-[#3a1fc9]">SAY IT</p>
      <p className="text-[19px] leading-[1.3]">Is it OK to feel relieved when plans get cancelled? Why or why not?</p>
      <div className="relative mx-auto my-3 flex h-32 w-32 items-center justify-center">
        <span className="lp-pulse absolute inset-0 rounded-full bg-[#f08a3c]/30" />
        <span className="lp-pulse absolute inset-0 rounded-full bg-[#f08a3c]/30" style={{ animationDelay: ".8s" }} />
        <span className="lp-grain relative flex h-24 w-24 items-center justify-center rounded-full bg-[#f08a3c]">
          <span className="h-6 w-6 rounded-md bg-[#1b1530]" />
        </span>
      </div>
      <p className="text-center text-sm tabular-nums text-[#6b6880]"><span className="lp-rec mr-2 inline-block h-2 w-2 rounded-full bg-[#e0453b]" />Recording · 0:14</p>
      <p className="rounded-[18px] bg-[#f5f4f8] p-4 text-[15px] leading-relaxed">
        {transcript.map((w, i) => <span key={i} className="lp-type" style={{ "--d": `${0.3 + i * 0.12}s` } as CSSProperties}>{w} </span>)}
      </p>
    </div>
  )
  return (
    <div className={cls}>
      <p className="text-xs font-medium tracking-[.14em] text-[#3a1fc9]">WHERE EACH PIECE SHOWED UP</p>
      <div className="relative mt-2 h-8">
        <span className="absolute inset-x-0 top-[15px] h-[2px] rounded bg-[#e3e1ea]" />
        <span className="lp-line-grow absolute left-0 top-[15px] h-[2px] w-full origin-left rounded bg-[#1b1530]" />
        {[
          { at: "4%", c: "#3a1fc9" }, { at: "24%", c: "#f6c945" }, { at: "56%", c: "#f28cc0" },
        ].map((d, i) => (
          <span key={i} className="lp-dot absolute top-1.5 h-5 w-5 rounded-full border-[3px] border-white" style={{ left: d.at, background: d.c, "--d": `${0.4 + i * 0.35}s` } as CSSProperties} />
        ))}
        <span className="lp-dot absolute right-0 top-1.5 h-5 w-5 rounded-full border-2 border-dashed border-[#9b97ad] bg-white" style={{ "--d": "1.5s" } as CSSProperties} />
      </div>
      <div className="text-[13px]">
        {[["Your point", "3s", "“For me, it’s totally fine.”"], ["A reason", "9s", "“The thing is…”"], ["An example", "21s", "“Like last Friday…”"]].map(([a, b, c], i) => (
          <div key={a} className="lp-row flex gap-2 border-b border-[#eeedf3] py-2.5" style={{ "--d": `${0.6 + i * 0.2}s` } as CSSProperties}>
            <span className="w-[78px] font-medium">{a}</span><span className="w-7 text-[#6b6880]">{b}</span><span className="truncate text-[#4a4760]">{c}</span>
          </div>
        ))}
      </div>
      <div className="lp-note mt-auto rounded-[20px] border-2 border-dashed border-[#3a1fc9] p-4">
        <p className="lp-hand text-[24px] leading-none text-[#3a1fc9]">Nice start. Your point came first.</p>
        <p className="mt-2 text-[13px] leading-snug text-[#4a4760]">Next try, finish where you began: “So yeah, that’s why I…”</p>
      </div>
    </div>
  )
}

function Phone({ active, only }: { active: number; only?: number }) {
  return (
    <div className="lp-phone relative mx-auto aspect-[9/17] w-full max-w-[330px] rounded-[44px] bg-[#1b1530] p-[10px] shadow-[0_40px_80px_-30px_rgba(40,20,120,.45)]">
      <div className="relative h-full w-full overflow-hidden rounded-[35px] bg-white text-[#1b1530]">
        <span className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#1b1530]" />
        <div className="absolute inset-0 top-8">
          {only === undefined
            ? steps.map((_, i) => <Screen key={i} step={i} on={active === i} />)
            : <Screen step={only} on={active === only} />}
        </div>
      </div>
    </div>
  )
}

/** The four moves of a session. Text scrolls on the left while the phone on the right acts it out. */
export default function CoachStory() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
    }, { rootMargin: "-45% 0px -45% 0px" })
    refs.current.forEach(el => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <div className="relative grid gap-10 lg:grid-cols-[1fr_minmax(0,420px)] lg:gap-20">
      <div>
        {steps.map((s, i) => (
          <article
            key={s.n}
            ref={el => { refs.current[i] = el }}
            data-step={i}
            className={`lp-step flex flex-col justify-center gap-5 py-14 lg:min-h-[88vh] lg:py-0 ${active === i ? "is-active" : ""}`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-medium text-[#1b1530]" style={{ background: s.color }}>{s.n}</span>
              <span className="text-sm font-medium uppercase tracking-[.16em] text-[#6b6880]">{s.name}</span>
            </div>
            <h3 className="max-w-[14ch] text-[clamp(2.2rem,4.4vw,3.6rem)] font-light leading-[1.02] tracking-[-.04em]">{s.title}</h3>
            <p className="max-w-[46ch] text-lg leading-relaxed text-[#4a4760]">{s.body}</p>
            <p className="lp-hand text-[28px] leading-none text-[#3a1fc9]">{s.note}</p>
            <div className="mt-4 lg:hidden"><Phone active={active} only={i} /></div>
          </article>
        ))}
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-[calc(50vh-300px)] flex flex-col items-center gap-6">
          <Phone active={active} />
          <div className="flex gap-2" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.n} className="h-1.5 rounded-full transition-all duration-500" style={{ width: active === i ? 36 : 10, background: active === i ? s.color : "#e3e1ea" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
