"use client"

import { useState } from "react"

const R = 36 // ring radius, % of the circle box

// The same four steps run through every practice on the site: Today, the episodes and the videos.
const steps = [
  {
    name: "Listen",
    cue: "What does a real speaker think?",
    why: "A short, real story gives you something to react to, plus the words people actually use. You can’t say what you think about nothing.",
    action: "Play today’s audio once, all the way through. Notice the speaker’s opinion, and one expression you’d like to borrow.",
  },
  {
    name: "Decide",
    cue: "Where do I stand, and how will I build it?",
    why: "Most answers fall apart because we start talking before we know our point. Ten seconds of deciding saves a minute of wandering.",
    action: "Agree, disagree or “it depends”. Then pick the shape: PREP for an opinion (point, reason, example, point), or What / So What / Now What for a story.",
  },
  {
    name: "Say it",
    cue: "Can I say it out loud, in one go?",
    why: "Knowing what you think and saying it in English, in real time, are different skills. Only speaking trains the second one.",
    action: "Record one answer, up to a minute. Don’t stop to fix mistakes: finish the thought.",
  },
  {
    name: "Check & try again",
    cue: "Was it easy to follow?",
    why: "Listening back shows you how you really come across. Changing one thing, then trying again, is where the progress happens.",
    action: "Notice where each piece showed up, choose one thing to change, and record again. Then pick another story whenever you like.",
  },
] as const

export default function HomePracticeMap() {
  const [selected, setSelected] = useState(0)
  const [hovered, setHovered] = useState<number | null>(null)
  const current = hovered ?? selected
  const step = steps[current]

  return (
    <section aria-labelledby="method-title" className="border-t border-slate-200 py-10 sm:py-14">
      <h2 id="method-title" className="scroll-mt-28 text-4xl font-semibold tracking-[-0.05em]">How to coach yourself</h2>
      <p className="mt-2 max-w-2xl text-slate-600">Every practice here follows the same four steps: today’s topic, the story episodes and the videos. About five minutes a day. No teacher needed.</p>
      <div className="mx-auto mb-14 mt-6 w-full max-w-[440px]">
        <div className="relative aspect-square" role="group" aria-label="Explore the four practice steps" onPointerLeave={() => setHovered(null)}>
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full text-[#2852d6]" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="50" cy="50" r={R} strokeWidth="0.5" className="text-blue-200" stroke="currentColor" />
            {[45, 135, 225, 315].map(deg => {
              const rad = (deg * Math.PI) / 180
              return <path key={deg} d="M -1.4 -1.5 L 1.4 0 L -1.4 1.5 Z" fill="currentColor" stroke="none" transform={`translate(${50 + R * Math.sin(rad)} ${50 - R * Math.cos(rad)}) rotate(${deg})`} />
            })}
          </svg>
          <div aria-live="polite" className="absolute left-1/2 top-1/2 flex w-[44%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
            <span className="font-mono text-xs tracking-wider text-[#2852d6]">0{current + 1} · {step.name.toUpperCase()}</span>
            <span className="mt-2 text-lg font-semibold leading-snug tracking-tight text-[#182021] sm:text-xl">{step.cue}</span>
          </div>
          {steps.map((item, i) => {
            const rad = (i * Math.PI) / 2
            return (
              <button key={item.name} type="button" aria-pressed={current === i} aria-controls="practice-step"
                style={{ left: `${50 + R * Math.sin(rad)}%`, top: `${50 - R * Math.cos(rad)}%` }}
                onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(i) }}
                onFocus={() => { setHovered(null); setSelected(i) }}
                onClick={() => { setSelected(i); setHovered(null) }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2852d6]">
                <span className="grid size-11 place-items-center rounded-full border border-blue-200 bg-white font-mono text-sm text-[#2852d6] transition-colors group-hover:border-[#2852d6] group-aria-pressed:border-[#2852d6] group-aria-pressed:bg-[#2852d6] group-aria-pressed:text-white">0{i + 1}</span>
                <span className="absolute left-1/2 top-full mt-1.5 w-[5.5rem] -translate-x-1/2 text-center text-sm font-semibold leading-tight text-[#182021] group-aria-pressed:text-[#2852d6]">{item.name}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div id="practice-step" className="grid gap-5 rounded-2xl bg-[#eff3ff] p-5 text-[#162852] sm:grid-cols-2 sm:p-7">
        <div><h3 className="font-mono text-xs tracking-wider text-[#2852d6]">WHY IT HELPS</h3><p className="mt-2">{step.why}</p></div>
        <div>
          <h3 className="font-mono text-xs tracking-wider text-[#2852d6]">TRY IT</h3>
          <p className="mt-2">{step.action}</p>
        </div>
      </div>
    </section>
  )
}
