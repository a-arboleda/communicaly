// Everything from the Communicaly YouTube channel shown on /videos.
// Add a series: append an object to `videoSeries`. Publish an episode: set `released: true`,
// its `youtubeId` (the part after watch?v=) and, if it has one, its `pdf`.
// Links: the series is /videos#<slug>, an episode is /videos#<slug>-ep-01.

export type CoachStep = "Notice" | "Choose" | "Check" | "All three"

export type VideoEpisode = {
  number: number
  title: string
  step?: CoachStep
  tool: string
  summary?: string
  youtubeId?: string
  thumbnail?: string
  pdf?: { href: string; label: string; pages: number }
  practice?: { href: string; label: string }
  released: boolean
}

export type VideoSeries = {
  slug: string
  title: string
  description: string
  playlistUrl?: string
  cadence?: string
  episodes: VideoEpisode[]
}

export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@communicaly?sub_confirmation=1" // the Subscribe button shows when this is set

export const videoSeries: VideoSeries[] = [
  {
    slug: "coach",
    title: "Be Your Own English Speaking Coach",
    description: "One self-coaching tool per episode, and a free PDF to practise it. Notice how you speak, choose what to change, check it next time.",
    playlistUrl: "",
    cadence: "A new episode every Sunday.",
    episodes: [
      {
        number: 1,
        title: "The 10-Minute Daily Routine",
        step: "Check",
        tool: "Answer a few questions about your day out loud, in English: at night before you sleep or first thing in the morning.",
        summary:
          "Podcasts, videos and notebooks help you understand English. Speaking needs a different effort: finding the words and saying them. This routine adds that effort in ten minutes a day.",
        youtubeId: "uVT8xGwcxk4",
        thumbnail: "/images/coach/ep01-10-minute-daily-routine.jpg",
        pdf: { href: "/pdfs/communicaly-10-minute-self-coaching.pdf", label: "Night and morning questions", pages: 3 },
        practice: { href: "/episodes/i-finally-did-my-laundry-29", label: "Practice with today’s story" },
        released: true,
      },
      {
        number: 2,
        title: "Record Yourself Without Cringing",
        step: "Notice",
        tool: "Listen back like a coach: three things to listen for, one thing to change.",
        summary:
          "Your recorded voice sounds strange because you usually hear yourself through your bones as well as the air. Listen back like a coach, not a judge: notice one thing, choose one change, and check it in a second take.",
        thumbnail: "/images/coach/ep02-record-yourself-without-cringing.jpg",
        pdf: { href: "/pdfs/communicaly-listen-back-like-a-coach.pdf", label: "Listening-back checklist", pages: 1 },
        released: true,
      },
      { number: 3, title: "Your Saved Words Never Show Up When You Speak?", step: "All three", tool: "Choose two or three saved expressions a week and say them out loud in your own sentences.", released: false },
      { number: 4, title: "When Your Mind Goes Blank", step: "Choose", tool: "The first five seconds: breathe out, buy time, start simple.", released: false },
      { number: 5, title: "Stop Translating in Your Head", step: "Choose", tool: "Say it simply first, then add one detail.", released: false },
      { number: 6, title: "Your Body Speaks First", step: "Notice", tool: "A 60-second body check before you speak.", released: false },
      { number: 7, title: "When You Don’t Understand Someone", step: "Choose", tool: "Ask instead of guessing: five calm ways to check meaning.", released: false },
      { number: 8, title: "Mistakes Without Panic", step: "All three", tool: "Keep going now, fix it later with a mistake log.", released: false },
      { number: 9, title: "Rehearse Real Conversations", step: "All three", tool: "Prepare a meeting, an interview or small talk in ten minutes.", released: false },
    ],
  },
]

export const pad = (n: number) => String(n).padStart(2, "0")
export const episodeAnchor = (series: VideoSeries, episode: VideoEpisode) => `${series.slug}-ep-${pad(episode.number)}`
