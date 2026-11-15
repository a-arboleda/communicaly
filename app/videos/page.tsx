import type { Metadata } from "next"
import Link from "next/link"
import VideoSeriesCard from "@/components/VideoSeriesCard"
import { YOUTUBE_CHANNEL_URL, pad, videoSeries } from "@/data/videos"

export const dynamic = "force-static"

export const metadata: Metadata = {
  title: "Videos · Free English self-coaching series",
  description:
    "Free video series from Communicaly: self-coaching tools for spoken English, each with a free PDF to practise it.",
  openGraph: {
    title: "Communicaly videos · Free English self-coaching series",
    description: "Self-coaching tools for spoken English, each with a free PDF to practise it.",
    images: ["/images/coach/ep01-10-minute-daily-routine.jpg"],
  },
}

const blue = "text-[#2852d6]"
const button = "inline-flex items-center gap-3 rounded-lg bg-[#2852d6] px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-800"

export default function Videos() {
  const pdfs = videoSeries.flatMap(series =>
    series.episodes.filter(e => e.released && e.pdf).map(e => ({ series, episode: e, pdf: e.pdf! })),
  )
  return (
    <article className="mx-auto max-w-6xl space-y-12 bg-white font-sans text-[#182021]">
      <header className="max-w-3xl space-y-4">
        <p className={`font-mono text-xs tracking-widest ${blue}`}>COMMUNICALY ON YOUTUBE</p>
        <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl">Videos</h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Free video series to coach yourself when you speak English. Every tool comes with a free PDF, so you can practise it on your own.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
          {YOUTUBE_CHANNEL_URL && <a href={YOUTUBE_CHANNEL_URL} className={button} target="_blank" rel="noopener noreferrer">Subscribe on YouTube ↗</a>}
          {pdfs.length > 0 && <a href="#free-pdfs" className={`font-medium ${blue} hover:underline`}>All free PDFs ↓</a>}
        </div>
      </header>

      <div className="space-y-6">
        <h2 className="sr-only">Series</h2>
        {videoSeries.map(series => <VideoSeriesCard key={series.slug} series={series} />)}
      </div>

      {pdfs.length > 0 && (
        <section id="free-pdfs" aria-labelledby="pdfs-title" className="scroll-mt-32 border-t border-[#d9dfdf] pt-10">
          <h2 id="pdfs-title" className="mb-1 text-3xl font-semibold tracking-tight">Free PDFs</h2>
          <p className="mb-4 text-slate-600">Every worksheet from the videos, in one place.</p>
          <ul>
            {pdfs.map(({ series, episode, pdf }) => (
              <li key={pdf.href} className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e3e7ea] py-4">
                <span className="flex flex-col gap-1">
                  <strong className="text-lg font-medium">{pdf.label}</strong>
                  <span className="text-sm text-slate-600">{series.title} · Episode {pad(episode.number)}: {episode.title} · {pdf.pages} pages</span>
                </span>
                <a href={pdf.href} download className={`font-medium ${blue} hover:underline`}>Download ↓</a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col items-start gap-4 rounded-3xl bg-[#eff3ff] p-6 text-[#162852] sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Try a tool on a real story</h2>
          <p className="mt-1 text-slate-600">Listen, record your answer, then notice, choose and check.</p>
        </div>
        <Link href="/episodes" className={button}>Browse the story library ↗</Link>
      </section>
    </article>
  )
}
