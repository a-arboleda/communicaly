import type { Metadata } from "next"
import Link from "next/link"
import VideoSeriesCard from "@/components/VideoSeriesCard"
import { frameworks } from "@/components/conversation-frameworks/frameworkData"
import { YOUTUBE_CHANNEL_URL, pad, videoSeries } from "@/data/videos"
import { frameworkPlans, topicForDate } from "@/data/today"

// Re-render hourly so the "Today" badge follows the day's framework.
export const revalidate = 3600

export const metadata: Metadata = {
  title: "Tools · Frameworks, phrasal verbs and videos",
  description:
    "Simple frameworks to organise what you say, phrasal verbs practice, and a free video series on coaching yourself when you speak English.",
  openGraph: {
    title: "Communicaly tools · Frameworks, phrasal verbs and videos",
    description: "Frameworks to organise what you say, phrasal verbs practice, and free self-coaching videos and PDFs.",
    images: ["/images/coach/ep01-10-minute-daily-routine.jpg"],
  },
}

const blue = "text-[#2852d6]"
const button = "inline-flex items-center gap-3 rounded-lg bg-[#2852d6] px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-800"

export default function ToolsPage() {
  const pdfs = videoSeries.flatMap(series =>
    series.episodes.filter(e => e.released && e.pdf).map(e => ({ series, episode: e, pdf: e.pdf! })),
  )

  const todaysFramework = frameworkPlans[topicForDate().framework].slug

  return (
    <article className="mx-auto max-w-6xl space-y-14 bg-white font-sans text-[#182021]">
      <header className="max-w-3xl space-y-4">
        <p className={`font-mono text-xs tracking-widest ${blue}`}>TOOLS</p>
        <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl">The tools behind the practice</h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
          Short frameworks to put your ideas in order, phrasal verbs to practise, and videos on coaching yourself when you speak. Use them when you want to go deeper than today’s minute.
        </p>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-6 gap-y-2 pt-1 font-medium">
          <a href="#frameworks" className={`${blue} hover:underline`}>Frameworks ↓</a>
          <a href="#phrasal-verbs" className={`${blue} hover:underline`}>Phrasal verbs ↓</a>
          <a href="#videos" className={`${blue} hover:underline`}>Videos ↓</a>
          {pdfs.length > 0 && <a href="#free-pdfs" className={`${blue} hover:underline`}>Free PDFs ↓</a>}
        </nav>
      </header>

      <section id="frameworks" aria-labelledby="frameworks-title" className="scroll-mt-32 space-y-5 border-t border-[#d9dfdf] pt-10">
        <div className="space-y-1">
          <h2 id="frameworks-title" className="text-3xl font-semibold tracking-tight">Frameworks</h2>
          <p className="text-slate-600">Pick the moment you’re in. Each one gives you a simple order for what to say, with questions to practise it.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {frameworks.map(framework => (
            <Link
              key={framework.id}
              href={`/tools/frameworks/${framework.slug}`}
              className="group flex flex-col rounded-2xl border border-[#d9dfdf] bg-white p-5 transition-colors hover:border-[#2852d6] hover:bg-[#f6f8ff]"
            >
              <span className="flex items-center justify-between gap-3">
                <span className={`text-[11px] font-bold uppercase tracking-[0.24em] ${blue}`}>{framework.name}</span>
                {framework.slug === todaysFramework && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-900">Today’s framework</span>}
              </span>
              <span className="mt-2 text-lg font-medium">{framework.situationLabel}</span>
              <span className="mt-1 text-sm leading-relaxed text-slate-600">{framework.summary}</span>
              <span className={`mt-3 text-sm font-semibold ${blue}`}>Practise it <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="phrasal-verbs" aria-labelledby="phrasal-title" className="scroll-mt-32 space-y-5 border-t border-[#d9dfdf] pt-10">
        <div className="space-y-1">
          <h2 id="phrasal-title" className="text-3xl font-semibold tracking-tight">Phrasal verbs practice</h2>
          <p className="max-w-2xl text-slate-600">The small words that make English sound natural. Practise them by particle, then try the mock test.</p>
        </div>
        <Link
          href="/tools/phrasal-verbs"
          className="group grid gap-5 rounded-3xl border border-[#d9dfdf] bg-white p-6 transition-colors hover:border-[#2852d6] hover:bg-[#f6f8ff] sm:grid-cols-[1fr_auto] sm:items-center sm:p-8"
        >
          <span className="flex flex-col gap-3">
            <span className="flex flex-wrap gap-2" aria-hidden="true">
              {["off", "up", "out", "in", "back", "through", "over", "…"].map(particle => (
                <span key={particle} className="rounded-full bg-[#eff3ff] px-3 py-1 font-mono text-sm text-[#162852]">{particle}</span>
              ))}
            </span>
            <span className="text-xl font-medium">Choose a particle, fill in the blanks, check your answers.</span>
            <span className="text-sm text-slate-600">28 particles and multi-word verbs, plus a mock test to see what stuck.</span>
          </span>
          <span className={`text-sm font-semibold ${blue}`}>Start practising <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-0.5">→</span></span>
        </Link>
      </section>

      <section id="videos" aria-labelledby="videos-title" className="scroll-mt-32 space-y-5 border-t border-[#d9dfdf] pt-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 id="videos-title" className="text-3xl font-semibold tracking-tight">Videos</h2>
            <p className="max-w-2xl text-slate-600">Free series on coaching yourself when you speak English. Every tool comes with a free PDF.</p>
          </div>
          {YOUTUBE_CHANNEL_URL && <a href={YOUTUBE_CHANNEL_URL} className={button} target="_blank" rel="noopener noreferrer">Subscribe on YouTube ↗</a>}
        </div>
        <div className="space-y-6">
          {videoSeries.map(series => <VideoSeriesCard key={series.slug} series={series} />)}
        </div>
      </section>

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
          <h2 className="text-2xl font-semibold tracking-tight">Try it on today’s topic</h2>
          <p className="mt-1 text-slate-600">One short listen, one question, one minute of speaking.</p>
        </div>
        <Link href="/today" className={button}>Go to Today ↗</Link>
      </section>
    </article>
  )
}
