import type { CSSProperties } from "react"
import { plusBenefits } from "@/data/plans"

const waveA = [20, 35, 15, 40, 25, 10, 30, 18, 12, 28, 8, 22, 14, 30, 10, 16]
const waveB = [40, 65, 55, 80, 70, 60, 85, 75, 68, 90, 72, 64, 82, 70, 76, 60]

function Picture({ kind }: { kind: (typeof plusBenefits)[number]["key"] }) {
  if (kind === "frameworks") return (
    <div className="relative h-full">
      {[
        { t: "PARA", bg: "#f6c945", r: "-10deg", x: "6%" },
        { t: "RASE", bg: "#f28cc0", r: "-2deg", x: "32%" },
        { t: "4 Cs", bg: "#8193ec", r: "8deg", x: "58%" },
      ].map((c, i) => (
        <span key={c.t} className="lp-plus-fan lp-grain absolute bottom-3 flex h-[78%] w-[36%] flex-col justify-between rounded-2xl p-3 text-[#1b1530]" style={{ left: c.x, background: c.bg, "--r": c.r, "--d": `${0.2 + i * 0.12}s` } as CSSProperties}>
          <span className="text-xs">role-play</span>
          <span className="text-2xl tracking-[-.03em]">{c.t}</span>
        </span>
      ))}
    </div>
  )
  if (kind === "recordings") return (
    <div className="flex h-full flex-col justify-center gap-4">
      {[{ label: "Day 1", wave: waveA, c: "rgba(255,255,255,.35)" }, { label: "Day 30", wave: waveB, c: "#f6c945" }].map((row, r) => (
        <div key={row.label} className="flex items-center gap-3">
          <span className="w-14 text-xs text-white/70">{row.label}</span>
          <span className="flex h-10 flex-1 items-center gap-[3px]">
            {row.wave.map((h, i) => <span key={i} className="lp-plus-bar flex-1 rounded-full" style={{ height: `${h}%`, background: row.c, "--d": `${0.2 + r * 0.4 + i * 0.03}s` } as CSSProperties} />)}
          </span>
        </div>
      ))}
    </div>
  )
  if (kind === "progress") return (
    <div className="relative h-full">
      <svg viewBox="0 0 300 120" className="h-full w-full" fill="none" preserveAspectRatio="none">
        <path d="M0 30H300M0 70H300M0 110H300" stroke="rgba(255,255,255,.12)" />
        <path className="lp-plus-line" d="M10 22 C 50 30, 70 60, 110 58 S 170 88, 210 92 S 270 104, 290 102" stroke="#8193ec" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="absolute left-[2%] top-[4%] rounded-full bg-white px-2 py-0.5 text-[11px] text-[#1b1530]">18s</span>
      <span className="lp-plus-tag absolute bottom-[4%] right-[2%] rounded-full bg-[#f6c945] px-2 py-0.5 text-[11px] text-[#1b1530]">4s to your point</span>
    </div>
  )
  return (
    <div className="relative h-full">
      {[
        { t: "Work", bg: "#f08a3c", r: "-5deg", y: "8%" },
        { t: "Identity", bg: "#f28cc0", r: "4deg", y: "30%" },
        { t: "Feelings", bg: "#f6c945", r: "-3deg", y: "52%" },
      ].map((c, i) => (
        <span key={c.t} className="lp-plus-fan lp-grain absolute left-[16%] right-[16%] flex h-[40%] items-center justify-between rounded-2xl px-4 text-[#1b1530]" style={{ top: c.y, background: c.bg, "--r": c.r, "--d": `${0.2 + i * 0.12}s` } as CSSProperties}>
          <span className="text-lg tracking-[-.02em]">{c.t}</span><span className="text-xs">collection</span>
        </span>
      ))}
    </div>
  )
}

/** Why people pay: four benefits, each with a small moving picture. */
export default function PlusBenefits() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {plusBenefits.map((b, i) => (
        <article key={b.key} className="lp-card flex flex-col gap-5 rounded-[30px] bg-white/[.06] p-4 sm:p-5" style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
          <div className="h-44 overflow-hidden rounded-[22px] bg-white/[.05] p-3">
            <Picture kind={b.key} />
          </div>
          <div className="px-1 pb-2">
            <h3 className="flex items-center gap-3 text-2xl font-light tracking-[-.03em]">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: b.tone }} aria-hidden="true" />{b.title}
            </h3>
            <p className="mt-2 leading-relaxed text-white/70">{b.body}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
