"use client"

import { useState } from "react"

const R = 36 // ring radius, % of the circle box

const steps = [
  {
    name: "Input",
    cue: "What do real speakers say?",
    why: "Real conversations show you how people actually talk. Spotting a couple of useful expressions gives you something concrete to learn, instead of a long list you’ll forget.",
    action: "Listen to a short part of I Finally Did My Laundry. Pick out 2 interesting expressions, like “put off,” and notice how the speaker uses them.",
  },
  {
    name: "Recall",
    cue: "Can I remember it without looking?",
    why: "Pulling a word out of memory is what makes it stick. Rereading feels easy, but remembering on your own is what you’ll need when you speak.",
    action: "Without looking at your notes, write down the 2 expressions. Then make your own example for each one about your life, like “I always put off answering emails.”",
  },
  {
    name: "Speaking practice",
    cue: "Can I use it out loud?",
    why: "Knowing a word and saying it in a real answer are different skills. Speaking builds your own sentences, in real time, the way a conversation needs.",
    action: "Answer an open question out loud or record yourself: “What’s something you keep putting off, and why?” Try to use both expressions.",
  },
  {
    name: "Feedback",
    cue: "How did I sound?",
    why: "Good communication means the other person gets your message, and you feel confident saying it. Listening back shows you how you really come across.",
    action: "Play your answer back and ask yourself three questions: Would the other person understand me? Did I sound natural? Did I sound confident? Choose one thing to improve next time.",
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
      <p className="mt-2 max-w-2xl text-slate-600">Become an active learner: listen, notice patterns, recall what you learned, build your own answers, get feedback and use it again. Four steps. No teacher needed.</p>
      <div className="mx-auto mb-14 mt-6 w-full max-w-[440px]">
        <div className="relative aspect-square" role="group" aria-label="Explore the four active learning steps" onPointerLeave={() => setHovered(null)}>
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
