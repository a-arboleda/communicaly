"use client"

import { useRef, type ReactNode } from "react"
import { frameworkPlans, pieces, type CoherencePiece, type TodayFramework } from "@/data/today"
import { analyze, findConnectors, isLate, locatePieces, nextPiece, splitSentences, type PieceMark, type TimedSegment } from "@/utils/coherence"

export type Attempt = { id: string; url: string; duration: number; transcript?: string; segments?: TimedSegment[] }

/** Where each piece showed up in this attempt, worked out from the timed transcript. */
export function attemptMarks(a: Attempt, framework: TodayFramework): PieceMark[] {
  return a.transcript && a.segments ? locatePieces(a.transcript, a.segments, framework) : []
}

export const tone: Record<CoherencePiece, { dot: string; text: string }> = {
  point: { dot: "bg-[#3a1fc9]", text: "bg-[#e3defc] text-[#1b1530]" },
  reason: { dot: "bg-[#f6c945]", text: "bg-[#fdf0c4] text-[#1b1530]" },
  example: { dot: "bg-[#f28cc0]", text: "bg-[#fcdcec] text-[#1b1530]" },
  contrast: { dot: "bg-[#8193ec]", text: "bg-[#e1e6fb] text-[#1b1530]" },
  closing: { dot: "bg-[#f08a3c]", text: "bg-[#fde2cc] text-[#1b1530]" },
  what: { dot: "bg-[#f28cc0]", text: "bg-[#fcdcec] text-[#1b1530]" },
  sowhat: { dot: "bg-[#f6c945]", text: "bg-[#fdf0c4] text-[#1b1530]" },
  nowwhat: { dot: "bg-[#3a1fc9]", text: "bg-[#e3defc] text-[#1b1530]" },
}

export function CoherenceCheck({ attempt, framework, focus, transcriber }: {
  attempt: Attempt
  framework: TodayFramework
  focus: CoherencePiece
  transcriber: ReactNode
}) {
  return (
    <div className="space-y-10">
      <AutoTimeline attempt={attempt} framework={framework} transcriber={transcriber} />
      <TranscriptSignals attempt={attempt} framework={framework} />
      <NextTry attempt={attempt} framework={framework} focus={focus} />
    </div>
  )
}

function Sub({ letter, title, children }: { letter: string; title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="flex items-baseline gap-3 text-2xl font-light tracking-[-.03em]"><span className="text-sm text-[#3a1fc9]">{letter}</span>{title}</h3>
      <div className="mt-3">{children}</div>
    </div>
  )
}

/* A. Where each piece showed up, found automatically */
function AutoTimeline({ attempt, framework, transcriber }: { attempt: Attempt; framework: TodayFramework; transcriber: ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null)
  const plan = frameworkPlans[framework]
  const marks = attemptMarks(attempt, framework)
  const ready = !!attempt.transcript && !!attempt.segments
  const firstOf = (piece: CoherencePiece) => marks.find(m => m.piece === piece)
  const leadPiece = plan.steps[0]
  const lead = firstOf(leadPiece)
  const missing = plan.steps.filter(p => p !== "contrast" && !firstOf(p))

  function playFrom(t: number) {
    const el = audio.current
    if (!el) return
    el.currentTime = Math.max(0, t - 0.3)
    void el.play()
  }

  return (
    <Sub letter="A" title="Where each piece showed up">
      <div className="rounded-[24px] bg-[#f5f4f8] p-4 sm:p-5">
      <p className="text-sm text-[#4a4760]">Your answer is mapped for you. Tap any piece to hear that moment again.</p>
      <audio ref={audio} controls src={attempt.url} className="mt-3 w-full" />
      <div className="mt-2">{transcriber}</div>

      {ready ? (
        <>
          <div className="mt-4">
            <div className="relative h-8" role="img" aria-label={`Timeline: ${marks.map(m => `${pieces[m.piece].short} at ${Math.round(m.t)} seconds`).join(", ") || "no pieces found"}`}>
              <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 rounded bg-[#d9d6e3]" />
              {marks.map(m => (
                <button
                  key={m.piece}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  onClick={() => playFrom(m.t)}
                  className={`lp-pop-in absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-[3px] ring-[#f5f4f8] transition-transform hover:scale-125 ${tone[m.piece].dot}`}
                  style={{ left: `${Math.min(100, (m.t / Math.max(attempt.duration, 1)) * 100)}%` }}
                  title={`${pieces[m.piece].short} · ${Math.round(m.t)}s`}
                />
              ))}
            </div>
            <div className="flex justify-between text-xs tabular-nums text-[#9b97ad]"><span>0s</span><span>{Math.round(attempt.duration)}s</span></div>
          </div>

          <ul className="mt-3 divide-y divide-[#e3e1ea] text-sm">
            {plan.steps.map(piece => {
              const m = firstOf(piece)
              return (
                <li key={piece}>
                  {m ? (
                    <button type="button" onClick={() => playFrom(m.t)} className="flex w-full items-baseline gap-3 rounded-lg py-2.5 text-left hover:bg-white">
                      <span className={`h-2.5 w-2.5 shrink-0 translate-y-[-1px] rounded-full ${tone[piece].dot}`} aria-hidden="true" />
                      <span className="w-36 shrink-0 font-medium">{pieces[piece].label}</span>
                      <span className="text-xs tabular-nums text-[#6b6880]">{Math.round(m.t)}s</span>
                      <span className="truncate text-[#4a4760]">“{m.text}”</span>
                    </button>
                  ) : (
                    <div className="flex items-baseline gap-3 py-2.5 text-[#9b97ad]">
                      <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-dashed border-[#9b97ad]" aria-hidden="true" />
                      <span className="w-36 shrink-0">{pieces[piece].label}</span>
                      <span className="text-xs">not this time</span>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>

          <div className="mt-3 space-y-1 text-[15px] text-[#1b1530]">
            {framework === "prep" ? (
              lead
                ? <p>Your point arrived at <strong>{Math.round(lead.t)}s</strong>{isLate(lead.t, attempt.duration) ? ", which is a long wait for your listener." : ". Nice and early."}</p>
                : <p>I couldn’t find a clear point. Did you say what you think?</p>
            ) : (
              lead
                ? <p>Your story started at <strong>{Math.round(lead.t)}s</strong>{isLate(lead.t, attempt.duration) ? ". Try jumping into the moment sooner." : ". Straight into it, nice."}</p>
                : <p>I couldn’t find the moment itself. Did you say what happened?</p>
            )}
            {framework === "prep" && (!lead || isLate(lead.t, attempt.duration)) && attempt.transcript && (
              <p className="text-[#6b6880]">The first thing your listener heard: <span className="italic">“{splitSentences(attempt.transcript)[0]}”</span></p>
            )}
            {missing.length > 0 && lead && <p>Not found: {missing.map(p => pieces[p].label.toLowerCase()).join(", ")}.</p>}
          </div>
        </>
      ) : attempt.transcript ? (
        <p className="mt-3 text-sm text-[#4a4760]">This answer was transcribed without timings. Tap “Transcribe to text” again to map it.</p>
      ) : null}
      </div>
    </Sub>
  )
}

/* B. Signals from the transcript */
function TranscriptSignals({ attempt, framework }: { attempt: Attempt; framework: TodayFramework }) {
  const text = attempt.transcript ?? ""
  if (!text) return null
  const plan = frameworkPlans[framework]
  const result = analyze(text, framework)
  return (
    <Sub letter="B" title="See how you linked your ideas">
      <p className="text-sm text-[#4a4760]">The words that connect your ideas light up. These are hints, not grades.</p>
      <p className="mt-4 rounded-[24px] border border-[#e3e1ea] p-5 text-[17px] leading-relaxed">
        <Highlighted text={text} framework={framework} />
      </p>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {plan.highlight.map(p => (
          <span key={p} className={`rounded-full px-3 py-1.5 ${tone[p].text}`}>{pieces[p].short} · {result.counts[p] ?? 0}</span>
        ))}
      </div>
      <ul className="mt-4 space-y-2 text-[15px] text-[#1b1530]">
        {result.signals.map(s => <Signal key={s.text} ok={s.ok}>{s.text}</Signal>)}
      </ul>
      <p className="mt-3 text-xs text-[#6b6880]">The speech model sometimes drops small words or pauses, so trust your own ear over these hints.</p>
    </Sub>
  )
}

function Signal({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <li className="flex gap-2">
      <span aria-hidden="true" className={ok ? "text-[#3a1fc9]" : "text-[#f08a3c]"}>{ok ? "✓" : "→"}</span>
      <span><span className="sr-only">{ok ? "Done: " : "Try: "}</span>{children}</span>
    </li>
  )
}

function Highlighted({ text, framework }: { text: string; framework: TodayFramework }) {
  const parts: ReactNode[] = []
  let cursor = 0
  for (const m of findConnectors(text, frameworkPlans[framework].highlight)) {
    if (m.start > cursor) parts.push(text.slice(cursor, m.start))
    parts.push(<mark key={m.start} className={`rounded px-0.5 ${tone[m.piece].text}`} title={pieces[m.piece].short}>{m.text}</mark>)
    cursor = m.end
  }
  parts.push(text.slice(cursor))
  return <>{parts}</>
}

/* What to try on the next attempt */
function NextTry({ attempt, framework, focus }: { attempt: Attempt; framework: TodayFramework; focus: CoherencePiece }) {
  if (!attempt.transcript) return null
  const result = analyze(attempt.transcript, framework)
  const marks = attemptMarks(attempt, framework)
  const next = nextPiece(result, marks, attempt.duration, marks.length > 0 || !!attempt.segments)
  const piece = next ? pieces[next] : null
  const thread = frameworkPlans[framework].steps.filter(p => p !== "contrast").map(p => pieces[p].label.toLowerCase()).join(", ")
  return (
    <div className="rounded-[24px] border-2 border-dashed border-[#3a1fc9] p-5 sm:p-6">
      <p className="lp-hand text-[26px] leading-none text-[#3a1fc9]">for your next try…</p>
      {piece ? (
        <>
          <p className="mt-3 text-xl font-light tracking-[-.02em]">{piece.cue}</p>
          <p className="mt-2 text-[#4a4760]">Try starting with: {piece.starters.map(s => <em key={s} className="mr-2 not-italic font-medium">“{s}”</em>)}</p>
          {next !== focus && <p className="mt-3 text-xs text-[#6b6880]">(Today’s focus was {pieces[focus].label.toLowerCase()}, but this is what your answer needs most.)</p>}
        </>
      ) : (
        <p className="mt-3 text-xl font-light tracking-[-.02em]">{thread[0].toUpperCase() + thread.slice(1)}. That answer had a clear thread. Want to try it once more, a bit faster?</p>
      )}
    </div>
  )
}
