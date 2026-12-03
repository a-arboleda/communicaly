"use client"

import Image from "next/image"
import { useEffect, useId, useState } from "react"
import { episodeAnchor, pad, type VideoEpisode, type VideoSeries } from "@/data/videos"

const blue = "text-[#2852d6]"

function StepTag({ step }: { step?: VideoEpisode["step"] }) {
  if (!step) return null
  return <span className={`rounded-full border border-[#c9d4f5] px-2 py-0.5 font-mono text-[10px] tracking-widest ${blue}`}>{step.toUpperCase()}</span>
}

function ReleasedEpisode({ series, episode }: { series: VideoSeries; episode: VideoEpisode }) {
  return (
    <li id={episodeAnchor(series, episode)} className="scroll-mt-32 grid gap-1.5 border-b border-[#e3e7ea] py-4 sm:grid-cols-[110px_1fr_auto] sm:items-baseline sm:gap-6">
      <span className="font-mono text-[11px] tracking-widest text-slate-500">EPISODE {pad(episode.number)}</span>
      <span className="flex min-w-0 flex-col gap-1">
        <strong className="font-semibold">{episode.title}</strong>
        <span className="text-sm text-slate-600">{episode.tool}</span>
        <span className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          {episode.youtubeId ? (
            <a href={`https://www.youtube.com/watch?v=${episode.youtubeId}`} target="_blank" rel="noopener noreferrer" className={`font-semibold ${blue} hover:underline`}>▶ Watch on YouTube ↗</a>
          ) : (
            <span className="text-slate-500">▶ On YouTube soon</span>
          )}
          {episode.pdf && (
            <a href={episode.pdf.href} download className={`font-semibold ${blue} hover:underline`}>↓ Free PDF <span className="font-normal text-slate-500">· {episode.pdf.pages} {episode.pdf.pages === 1 ? "page" : "pages"}</span></a>
          )}
        </span>
      </span>
      <span className="justify-self-start sm:justify-self-end"><StepTag step={episode.step} /></span>
    </li>
  )
}

function UpcomingEpisode({ series, episode }: { series: VideoSeries; episode: VideoEpisode }) {
  return (
    <li id={episodeAnchor(series, episode)} className="scroll-mt-32 grid gap-1.5 border-b border-[#e3e7ea] py-4 sm:grid-cols-[110px_1fr_auto] sm:items-baseline sm:gap-6">
      <span className="font-mono text-[11px] tracking-widest text-slate-400">EPISODE {pad(episode.number)}</span>
      <span className="flex flex-col gap-0.5">
        <strong className="font-medium text-slate-700">{episode.title}</strong>
        <span className="text-sm text-slate-500">{episode.tool}</span>
      </span>
      <span className="flex items-center gap-2 justify-self-start sm:justify-self-end">
        <span className="font-mono text-[10px] tracking-widest text-slate-400">SOON</span>
        <StepTag step={episode.step} />
      </span>
    </li>
  )
}

export default function VideoSeriesCard({ series, defaultOpen = false }: { series: VideoSeries; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()
  const released = series.episodes.filter(e => e.released)
  const cover = series.episodes.find(e => e.thumbnail)?.thumbnail

  // Open automatically when the link points at this series or one of its episodes (/videos#coach, /videos#coach-ep-01)
  useEffect(() => {
    function fromHash() {
      const id = decodeURIComponent(window.location.hash.slice(1))
      if (id === series.slug || id.startsWith(`${series.slug}-ep-`)) {
        setOpen(true)
        requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }))
      }
    }
    fromHash()
    window.addEventListener("hashchange", fromHash)
    return () => window.removeEventListener("hashchange", fromHash)
  }, [series.slug])

  return (
    <section id={series.slug} aria-labelledby={`${series.slug}-title`} className="scroll-mt-32 overflow-hidden rounded-3xl border border-[#d9dfdf] bg-white">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group grid w-full gap-6 p-5 text-left transition-colors hover:bg-[#f7f9ff] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2852d6] sm:p-6 md:grid-cols-[320px_1fr] md:items-center md:gap-8"
      >
        {cover && (
          <span className="relative block aspect-video overflow-hidden rounded-xl bg-slate-100">
            <Image src={cover} alt="" fill sizes="(min-width: 768px) 320px, 100vw" className="object-cover" priority />
          </span>
        )}
        <span className="flex min-w-0 flex-col gap-2">
          <span className={`font-mono text-[11px] tracking-widest ${blue}`}>SERIES · {series.episodes.length} EPISODES · {released.length} OUT NOW</span>
          <span id={`${series.slug}-title`} className="text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">{series.title}</span>
          <span className="text-[15px] leading-relaxed text-slate-600">{series.description}</span>
          <span className={`mt-1 inline-flex items-center gap-2 text-sm font-semibold ${blue}`}>
            {open ? "Hide episodes" : "See the episodes"}
            <span aria-hidden="true" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}>⌄</span>
          </span>
        </span>
      </button>

      <div id={panelId} hidden={!open} className="border-t border-[#e3e7ea] px-5 pb-4 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3 pt-5">
          {series.cadence && <p className="text-sm text-slate-500">{series.cadence}</p>}
          {series.playlistUrl && <a href={series.playlistUrl} className={`text-sm font-medium ${blue} hover:underline`} target="_blank" rel="noopener noreferrer">Watch the playlist on YouTube ↗</a>}
        </div>
        <ol>
          {series.episodes.map(episode =>
            episode.released
              ? <ReleasedEpisode key={episode.number} series={series} episode={episode} />
              : <UpcomingEpisode key={episode.number} series={series} episode={episode} />,
          )}
        </ol>
      </div>
    </section>
  )
}
