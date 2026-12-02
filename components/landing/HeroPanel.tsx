"use client"

import { useScrollVar } from "@/components/landing/motion"

const tags = [
  { text: "I think…", pos: { left: "7%", top: "12%" }, tone: "bg-white text-[#1b1530]", r: "-6deg", d: "0s" },
  { text: "the thing is…", pos: { right: "6%", top: "9%" }, tone: "bg-[#f6c945] text-[#1b1530]", r: "5deg", d: ".6s" },
  { text: "like last Friday…", pos: { right: "5%", top: "74%" }, tone: "bg-[#f28cc0] text-[#1b1530]", r: "-4deg", d: "1.2s" },
  { text: "so yeah, that’s why", pos: { left: "6%", top: "84%" }, tone: "bg-[#f08a3c] text-[#1b1530]", r: "4deg", d: ".3s" },
]

/** The tilted stack of coloured layers under the hero. It straightens and widens as you scroll. */
export default function HeroPanel() {
  const ref = useScrollVar<HTMLDivElement>("enter")
  return (
    <div ref={ref} className="lp-hero-stack relative mx-auto mt-14 w-full max-w-[1180px] sm:mt-20" aria-hidden="true">
      <div className="lp-layer lp-layer-yellow absolute inset-0 rounded-[36px] bg-[#f6c945]" />
      <div className="lp-layer lp-layer-pink absolute inset-0 rounded-[36px] bg-[#f28cc0]" />
      <div className="lp-layer lp-layer-main lp-grain relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[#3a1fc9] sm:aspect-[16/8]">
        {/* the thread of an answer */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 500" preserveAspectRatio="none" fill="none">
          <path className="lp-draw" d="M-20 380 C 160 250, 260 470, 420 330 S 640 120, 760 260 S 940 360, 1020 150" stroke="#fff" strokeOpacity=".75" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>

        {/* rings around the mic */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          {[1, 2, 3].map(n => (
            <span key={n} className="lp-ring absolute left-1/2 top-1/2 rounded-full border border-white/40" style={{ width: `${n * 9 + 8}rem`, height: `${n * 9 + 8}rem`, animationDelay: `${n * 0.5}s` }} />
          ))}
          <span className="lp-grain relative flex h-28 w-28 items-center justify-center rounded-full bg-[#f6c945] shadow-[inset_-10px_-14px_0_rgba(0,0,0,.12)] sm:h-36 sm:w-36">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#1b1530" strokeWidth="1.8" strokeLinecap="round"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
          </span>
        </div>

        {/* the speaker: a smiley speech bubble */}
        <div className="lp-float absolute -left-[12%] top-[30%] w-[52%] sm:-left-[4%] sm:top-[18%] sm:w-[30%]">
          <svg viewBox="0 0 200 190" className="w-full">
            <path d="M100 8c50 0 92 36 92 82s-42 82-92 82c-12 0-23-2-34-6l-38 18 10-34C21 135 8 114 8 90 8 44 50 8 100 8z" fill="#b9c3ff" />
            <circle cx="76" cy="78" r="6" fill="#1b1530" />
            <circle cx="124" cy="78" r="6" fill="#1b1530" />
            <path d="M62 104c20 30 56 30 76 0" stroke="#1b1530" strokeWidth="5" strokeLinecap="round" fill="none" />
          </svg>
        </div>

        {/* a big pink quote mark */}
        <div className="lp-float absolute right-[4%] top-[34%] w-[26%] sm:right-[10%] sm:top-[22%] sm:w-[15%]" style={{ animationDelay: "-2s" }}>
          <svg viewBox="0 0 120 100" className="w-full -rotate-12">
            <path d="M8 92V58C8 28 24 10 52 4l6 14C40 24 34 36 34 50h20v42zM64 92V58c0-30 16-48 44-54l6 14c-18 6-24 18-24 32h20v42z" fill="#e8742f" transform="translate(5 5)" />
            <path d="M8 92V58C8 28 24 10 52 4l6 14C40 24 34 36 34 50h20v42zM64 92V58c0-30 16-48 44-54l6 14c-18 6-24 18-24 32h20v42z" fill="#f28cc0" />
          </svg>
        </div>

        {/* little triangle and dot, for rhythm */}
        <svg className="lp-float absolute bottom-[12%] left-[44%] w-9" viewBox="0 0 36 30" style={{ animationDelay: "-1s" }}><path d="M18 0l18 30H0z" fill="#f08a3c" /></svg>
        <span className="absolute right-[30%] top-[12%] h-4 w-4 rounded-full bg-[#f6c945]" />

        {/* phrases that hold an answer together */}
        {tags.map(t => (
          <span key={t.text} className={`lp-tag absolute whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium sm:text-base ${t.tone}`} style={{ ...t.pos, "--r": t.r, "--delay": t.d } as unknown as React.CSSProperties}>
            {t.text}
          </span>
        ))}
      </div>
    </div>
  )
}
