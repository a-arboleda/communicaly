"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import RecordingTranscription from "@/components/RecordingTranscription"
import { CoherenceCheck, attemptMarks, type Attempt } from "@/components/today/CoherenceCheck"
import { buildTimedText, splitSentences } from "@/utils/coherence"
import { frameworkPlans, pieces, type TodayTopic } from "@/data/today"
import StoryPlayer from "@/components/today/StoryPlayer"
import { MotionRoot, Reveal, MaskLines } from "@/components/landing/motion"
import LandingFooter from "@/components/landing/LandingFooter"
import { landingFonts } from "@/components/landing/fonts"
import "@/components/landing/landing.css"

const MAX_SECONDS = 90
const HISTORY_KEY = "communicaly-today-history"

type HistoryEntry = { date: string; slug: string; title: string; stance: string | null; point: string }

const stances = ["I agree", "I disagree", "It depends", "Not sure yet"]

export default function TodayPractice({ topic, transcript, next, isPick = false }: { topic: TodayTopic; transcript: string; next?: TodayTopic; isPick?: boolean }) {
  const focus = pieces[topic.focus]
  const plan = frameworkPlans[topic.framework]
  const [stance, setStance] = useState<string | null>(null)
  const [showSkeleton, setShowSkeleton] = useState(false)
  const [attempts, setAttempts] = useState<Attempt[]>([])
  const [finished, setFinished] = useState(false)
  const [previous, setPrevious] = useState<HistoryEntry | null>(null)
  const [listened, setListened] = useState(false)
  const current = attempts[attempts.length - 1]
  // The line worth keeping: where the learner's view (PREP) or the meaning of the story (What / So What / Now What) showed up.
  const detectedPoint = current ? keyLine(current, topic) : ""

  useEffect(() => {
    try {
      const history: HistoryEntry[] = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]")
      const today = new Date().toDateString()
      const last = history.find(entry => entry.date !== today)
      if (last) setPrevious(last)
    } catch {}
  }, [])

  // Release recorded audio when the page closes.
  const attemptsRef = useRef(attempts)
  attemptsRef.current = attempts
  useEffect(() => () => attemptsRef.current.forEach(a => URL.revokeObjectURL(a.url)), [])

  function updateCurrent(patch: Partial<Attempt>) {
    setAttempts(list => list.map((a, i) => (i === list.length - 1 ? { ...a, ...patch } : a)))
  }

  function finish() {
    try {
      const history: HistoryEntry[] = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]")
      const entry: HistoryEntry = { date: new Date().toDateString(), slug: topic.slug, title: topic.title, stance, point: detectedPoint }
      localStorage.setItem(HISTORY_KEY, JSON.stringify([entry, ...history.filter(h => h.date !== entry.date)].slice(0, 60)))
    } catch {}
    setFinished(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const done = [listened, !!stance, attempts.length > 0, !!current?.transcript]
  const stepTone = ["#f6c945", "#f28cc0", "#f08a3c", "#8193ec"]

  if (finished) {
    return (
      <Page>
        <div className="lp-grain relative overflow-hidden rounded-[32px] bg-[#3a1fc9] px-6 py-12 text-white sm:px-10">
          <span className="absolute -bottom-12 -right-10 h-44 w-44 rounded-full bg-[#f6c945]" aria-hidden="true" />
          <span className="absolute -left-8 top-8 h-20 w-20 rounded-full bg-[#f28cc0]" aria-hidden="true" />
          <p className="lp-hand text-[30px] text-[#f6c945]">nice one ✓</p>
          <h1 className="mt-2 text-[clamp(2.4rem,7vw,3.6rem)] font-light leading-[1] tracking-[-.045em]">That was you, in English.</h1>
          {detectedPoint && (
            <blockquote className="mt-8 max-w-lg">
              <p className="text-2xl font-light leading-snug">“{detectedPoint}”</p>
              <footer className="mt-2 text-sm text-white/70">{topic.framework === "prep" ? "What you think, in your words" : "What it meant to you"}</footer>
            </blockquote>
          )}
        </div>
        {next && next.slug !== topic.slug && (
          <Link href={`/today/${next.slug}`} className="group mt-4 block rounded-[28px] bg-[#f1effa] p-6 transition-colors hover:bg-[#e8e4f8]">
            <p className="lp-hand text-[26px] text-[#3a1fc9]">fancy another one?</p>
            <p className="mt-1 text-sm font-medium uppercase tracking-[.16em] text-[#6b6880]">Up next · {next.title} · {frameworkPlans[next.framework].fits}</p>
            <p className="mt-3 text-2xl font-light leading-snug tracking-[-.02em]">{next.question}</p>
            <span className="mt-4 inline-flex items-center gap-2 font-medium text-[#3a1fc9]">Practise this one <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
          </Link>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="rounded-full border border-[#d9d6e3] px-6 py-3 font-medium transition-colors hover:border-[#1b1530]" onClick={() => setFinished(false)}>← Back to my answer</button>
          <Link className="rounded-full bg-[#1b1530] px-6 py-3 font-medium text-white" href="/episodes">Browse all stories</Link>
        </div>
      </Page>
    )
  }

  return (
    <Page>
      <header>
        <Reveal className="lp-fade inline-flex items-center gap-2 rounded-full bg-[#f5f4f8] px-4 py-2 text-sm text-[#4a4760]">
          <span className="h-2 w-2 rounded-full bg-[#f08a3c]" /> {isPick ? "Today’s pick" : "Story practice"} · {topic.category}
        </Reveal>
        <MaskLines as="h1" lines={[topic.title]} className="mt-5 text-[clamp(2.8rem,9vw,4.6rem)] font-light leading-[.98] tracking-[-.05em]" />
        <Reveal as="p" className="lp-fade lp-hand mt-3 text-[26px] text-[#3a1fc9]">listen · decide · say it · hear yourself</Reveal>
        {previous && (
          <p className="mt-5 rounded-2xl bg-[#f5f4f8] px-4 py-3 text-sm text-[#4a4760]">Last time ({previous.title}) you said: <span className="italic">“{previous.point || previous.stance || "…"}”</span></p>
        )}
      </header>

      <ol className="sticky top-[88px] z-20 -mx-5 mt-8 grid grid-cols-4 gap-1.5 bg-white/90 px-5 py-3 backdrop-blur-md" aria-label="Your progress">
        {["Listen", "Decide", "Say it", "Check"].map((label, i) => (
          <li key={label}>
            <a href={`#step-${i + 1}`} className="block">
              <span className="block h-1.5 rounded-full transition-colors duration-500" style={{ background: done[i] ? stepTone[i] : "#ebe9f1" }} />
              <span className={`mt-1.5 block text-xs ${done[i] ? "text-[#1b1530]" : "text-[#6b6880]"}`}>{label}{done[i] ? " ✓" : ""}</span>
            </a>
          </li>
        ))}
      </ol>

      <Step n={1} title="Listen" color={stepTone[0]}>
        <StoryPlayer src={topic.audioUrl} caption={topic.title} onPlayed={() => setListened(true)} />
        {transcript && (
          <details className="group mt-3 rounded-2xl bg-[#f5f4f8] px-4 py-3 text-[#4a4760]">
            <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-[#1b1530]">
              Read along <span className="text-xl text-[#3a1fc9] transition-transform group-open:rotate-45" aria-hidden="true">+</span>
            </summary>
            <p className="mt-3 leading-relaxed">{transcript}</p>
          </details>
        )}
      </Step>

      <Step n={2} title="Decide" color={stepTone[1]}>
        <p className="text-[clamp(1.6rem,5vw,2.1rem)] font-light leading-[1.2] tracking-[-.025em]">“{topic.take}”</p>
        <p className="lp-hand mt-2 text-[22px] text-[#3a1fc9]">no right answer. only yours.</p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {stances.map(s => (
            <button
              key={s}
              type="button"
              aria-pressed={stance === s}
              onClick={() => setStance(s)}
              className={`rounded-2xl border px-4 py-3.5 text-left font-medium transition-all ${stance === s ? "scale-[1.02] border-[#3a1fc9] bg-[#3a1fc9] text-white" : "border-[#e3e1ea] hover:border-[#3a1fc9]"}`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="mt-6 rounded-[24px] bg-[#f1effa] p-5">
          <p className="text-sm text-[#6b6880]">A shape for your answer · <span className="text-[#1b1530]">{plan.name}</span></p>
          <ol className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-2 text-sm">
            {plan.steps.filter(p => p !== "contrast").map((p, i) => (
              <li key={p} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true" className="text-[#9b97ad]">→</span>}
                <span className={`rounded-full px-3 py-1.5 ${p === topic.focus ? "bg-[#f6c945] font-medium" : "bg-white"}`}>{pieces[p].label}</span>
              </li>
            ))}
          </ol>
          <p className="lp-hand mt-3 text-[22px] leading-tight text-[#3a1fc9]">today: {focus.cue.charAt(0).toLowerCase() + focus.cue.slice(1)}</p>
          <Link href={`/tools/frameworks/${plan.slug}`} className="mt-2 inline-block text-sm text-[#4a4760] underline decoration-[#c9c5d6] underline-offset-4 hover:text-[#1b1530]">How {plan.name} works</Link>
        </div>
      </Step>

      <Step n={3} title="Say it" color={stepTone[2]}>
        <p className="text-xl leading-snug">{topic.question}</p>
        <p className="mt-3 text-[#4a4760]">{focus.hint}</p>
        <button type="button" className="mt-3 text-sm font-medium text-[#3a1fc9] hover:underline" aria-expanded={showSkeleton} onClick={() => setShowSkeleton(v => !v)}>
          {showSkeleton ? "Hide the starters" : "Need a way in?"}
        </button>
        {showSkeleton && (
          <ol className="mt-3 flex flex-wrap gap-2">
            {topic.skeleton.map(line => <li key={line} className="rounded-full border border-dashed border-[#c9c5d6] px-4 py-2 text-[#4a4760]">{line}</li>)}
          </ol>
        )}
        <Recorder
          key={attempts.length}
          label={attempts.length ? `Say it again (try ${attempts.length + 1})` : "Tap and say it"}
          onDone={(url, duration) => setAttempts(list => [...list, { id: crypto.randomUUID(), url, duration }])}
        />
      </Step>

      {current && (
        <Step n={4} title="Hear yourself & try again" color={stepTone[3]}>
          <CoherenceCheck
            key={current.id}
            attempt={current}
            framework={topic.framework}
            focus={topic.focus}
            transcriber={
              <RecordingTranscription
                autoStart
                withTimestamps
                dataUrl={current.url}
                transcript={current.transcript}
                onTranscribed={(text, chunks) => {
                  // "Restore text" calls back without chunks: keep the timings we already have.
                  if (!chunks?.length) return updateCurrent({ transcript: text })
                  const timed = buildTimedText(chunks, current.duration)
                  updateCurrent({ transcript: timed.text || text, segments: timed.segments })
                }}
              />
            }
          />
          {attempts.length > 1 && <Comparison attempts={attempts} topic={topic} />}
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" className="rounded-full border border-[#1b1530] px-6 py-3.5 font-medium transition-colors hover:bg-[#1b1530] hover:text-white" onClick={() => document.getElementById("step-3")?.scrollIntoView({ behavior: "smooth" })}>
              Try again ↑
            </button>
            <button type="button" className="rounded-full bg-[#3a1fc9] px-6 py-3.5 font-medium text-white transition-transform hover:-translate-y-0.5" onClick={finish}>
              I’m happy with this one
            </button>
          </div>
        </Step>
      )}
    </Page>
  )
}

function Page({ children }: { children: React.ReactNode }) {
  return (
    <MotionRoot className={`lp ${landingFonts} bg-white text-[#1b1530]`}>
      <div className="mx-auto max-w-2xl px-5 pb-24 pt-[120px]">{children}</div>
      <LandingFooter />
    </MotionRoot>
  )
}

function Step({ n, title, color, children }: { n: number; title: string; color: string; children: React.ReactNode }) {
  return (
    <section id={`step-${n}`} className="mt-12 scroll-mt-40" aria-labelledby={`step-${n}-title`}>
      <Reveal>
        <h2 id={`step-${n}-title`} className="lp-rise mb-5 flex items-center gap-3 text-sm font-medium uppercase tracking-[.16em] text-[#6b6880]">
          <span className="flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 text-sm text-[#1b1530]" style={{ background: color }}>0{n}</span>{title}
        </h2>
        <div className="lp-rise" style={{ "--d": ".1s" } as React.CSSProperties}>{children}</div>
      </Reveal>
    </section>
  )
}

function Recorder({ label, onDone }: { label: string; onDone: (url: string, duration: number) => void }) {
  const [state, setState] = useState<"idle" | "recording" | "error">("idle")
  const [elapsed, setElapsed] = useState(0)
  const [error, setError] = useState("")
  const recorder = useRef<MediaRecorder | null>(null)
  const startedAt = useRef(0)
  const timer = useRef<number | null>(null)

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current)
    recorder.current?.stream.getTracks().forEach(t => t.stop())
  }, [])

  async function start() {
    setError("")
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mimeType = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find(t => MediaRecorder.isTypeSupported(t))
      const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined)
      const chunks: Blob[] = []
      rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data) }
      rec.onstop = () => {
        stream.getTracks().forEach(t => t.stop())
        if (timer.current) window.clearInterval(timer.current)
        const duration = (Date.now() - startedAt.current) / 1000
        setState("idle")
        setElapsed(0)
        if (duration < 2) { setError("That was very short. Try again and say a bit more."); return }
        onDone(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })), duration)
      }
      recorder.current = rec
      startedAt.current = Date.now()
      rec.start()
      setState("recording")
      timer.current = window.setInterval(() => {
        const s = (Date.now() - startedAt.current) / 1000
        setElapsed(s)
        if (s >= MAX_SECONDS) stop()
      }, 250)
    } catch {
      setState("error")
      setError("I couldn’t reach your microphone. Check the browser permission and try again.")
    }
  }

  function stop() {
    if (recorder.current?.state === "recording") recorder.current.stop()
  }

  const recording = state === "recording"
  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={recording ? stop : start}
        className={`relative flex w-full items-center justify-center gap-3 rounded-full px-6 py-5 text-lg font-medium text-white transition-colors ${recording ? "bg-[#f08a3c] text-[#1b1530]" : "bg-[#1b1530] hover:bg-[#2a2245]"}`}
      >
        {recording && <span aria-hidden="true" className="lp-rec-ring absolute inset-0 rounded-full" />}
        <span aria-hidden="true" className={`h-3 w-3 rounded-full ${recording ? "animate-pulse bg-[#1b1530]" : "bg-[#f08a3c]"}`} />
        {recording ? `Stop · ${Math.floor(elapsed)}s` : label}
      </button>
      {recording && (
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#ebe9f1]" aria-hidden="true">
          <div className="h-full rounded-full bg-[#f08a3c]" style={{ width: `${Math.min(100, (elapsed / MAX_SECONDS) * 100)}%` }} />
        </div>
      )}
      <p className="mt-3 text-center text-sm text-[#6b6880]">Up to {MAX_SECONDS} seconds. Your recording stays on this phone.</p>
      {error && <p role="alert" className="mt-2 text-center text-sm text-[#c2412d]">{error}</p>}
    </div>
  )
}

/** The sentence worth keeping from an attempt: the point (PREP) or what the story meant (What / So What / Now What). */
function keyLine(attempt: Attempt, topic: TodayTopic): string {
  const marks = attemptMarks(attempt, topic.framework)
  if (topic.framework === "prep") return marks.find(m => m.piece === "point")?.text ?? ""
  const meaning = marks.find(m => m.piece === "sowhat")
  if (!meaning || !attempt.transcript) return ""
  return splitSentences(attempt.transcript).find(s => s.toLowerCase().includes(meaning.text.toLowerCase())) ?? ""
}

function Comparison({ attempts, topic }: { attempts: Attempt[]; topic: TodayTopic }) {
  const plan = frameworkPlans[topic.framework]
  const lead = plan.steps[0]
  const firstLead = (a: Attempt) => {
    const mark = attemptMarks(a, topic.framework).find(m => m.piece === lead)
    return mark ? `${Math.round(mark.t)}s` : "—"
  }
  const piecesFound = (a: Attempt) => new Set(attemptMarks(a, topic.framework).map(m => m.piece)).size
  return (
    <div className="mt-8 overflow-x-auto rounded-[24px] bg-[#f5f4f8] p-5">
      <h3 className="text-xl font-light tracking-[-.02em]">Your tries, side by side</h3>
      <table className="mt-2 w-full text-left text-sm">
        <thead className="text-[#6b6880]">
          <tr><th className="py-1 pr-3 font-medium"></th>{attempts.map((_, i) => <th key={i} className="py-1 pr-3 font-medium">#{i + 1}</th>)}</tr>
        </thead>
        <tbody>
          <tr className="border-t border-[#e3e1ea]"><td className="py-2 pr-3">{pieces[lead].label} at</td>{attempts.map(a => <td key={a.id} className="py-2 pr-3">{firstLead(a)}</td>)}</tr>
          <tr className="border-t border-[#e3e1ea]"><td className="py-2 pr-3">Pieces found</td>{attempts.map(a => <td key={a.id} className="py-2 pr-3">{piecesFound(a)} / {plan.steps.length}</td>)}</tr>
          <tr className="border-t border-[#e3e1ea]"><td className="py-2 pr-3">Length</td>{attempts.map(a => <td key={a.id} className="py-2 pr-3">{Math.round(a.duration)}s</td>)}</tr>
        </tbody>
      </table>
    </div>
  )
}
