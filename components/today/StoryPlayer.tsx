"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"

const bars = Array.from({ length: 40 }, (_, i) => Math.round(28 + 66 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.31))))
const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`

/** The day's story: an indigo card with a waveform that fills as it plays. Tap the bars to jump. */
export default function StoryPlayer({ src, caption, onPlayed }: { src: string; caption: string; onPlayed?: () => void }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const progress = duration ? time / duration : 0

  useEffect(() => {
    const el = audio.current
    if (!el) return
    const onTime = () => setTime(el.currentTime)
    const onMeta = () => setDuration(el.duration || 0)
    const onEnd = () => setPlaying(false)
    el.addEventListener("timeupdate", onTime)
    el.addEventListener("loadedmetadata", onMeta)
    el.addEventListener("ended", onEnd)
    if (el.readyState > 0) onMeta()
    return () => {
      el.removeEventListener("timeupdate", onTime)
      el.removeEventListener("loadedmetadata", onMeta)
      el.removeEventListener("ended", onEnd)
    }
  }, [])

  function toggle() {
    const el = audio.current
    if (!el) return
    if (el.paused) { void el.play(); setPlaying(true); onPlayed?.() } else { el.pause(); setPlaying(false) }
  }

  function seek(fraction: number) {
    const el = audio.current
    if (!el || !duration) return
    el.currentTime = fraction * duration
    setTime(el.currentTime)
  }

  return (
    <div className="lp-grain relative overflow-hidden rounded-[28px] bg-[#3a1fc9] p-5 text-white sm:p-6">
      <audio ref={audio} src={src} preload="metadata" />
      <span className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#f28cc0]" aria-hidden="true" />
      <div
        className="relative flex h-24 cursor-pointer items-center gap-[3px]"
        onClick={e => { const r = e.currentTarget.getBoundingClientRect(); seek((e.clientX - r.left) / r.width) }}
        aria-hidden="true"
      >
        {bars.map((h, i) => (
          <span
            key={i}
            className={`flex-1 rounded-full transition-colors duration-300 ${playing ? "lp-eq-live" : ""}`}
            style={{ height: `${h}%`, background: i / bars.length < progress ? "#f6c945" : "rgba(255,255,255,.28)", animationDelay: `${(i % 7) * -0.13}s` } as CSSProperties}
          />
        ))}
      </div>
      <div className="relative mt-5 flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause the story" : "Play the story"}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[#3a1fc9] transition-transform hover:scale-105"
        >
          {playing
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            : <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>}
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">{caption}</p>
          <p className="mt-0.5 text-sm tabular-nums text-white/75">{fmt(time)} / {duration ? fmt(duration) : "–:––"}</p>
        </div>
      </div>
    </div>
  )
}
