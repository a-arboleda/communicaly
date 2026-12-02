import type { Metadata } from "next"
import { notFound } from "next/navigation"
import TodayPractice from "@/components/today/TodayPractice"
import { topicBySlug, topics } from "@/data/today"
import { getTranscript } from "@/utils/transcripts"

// Every daily topic also has its own page, so a past topic can be shared or practised again.
export const dynamicParams = false

export function generateStaticParams() {
  return topics.map(topic => ({ slug: topic.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const topic = topicBySlug(slug)
  return topic ? { title: topic.title, description: topic.question } : {}
}

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const topic = topicBySlug(slug)
  if (!topic) notFound()
  const transcript = getTranscript(topic.transcriptSlug)?.cues.map(cue => cue.text).join(" ") ?? ""
  const next = topics[(topics.indexOf(topic) + 1) % topics.length]
  return <TodayPractice topic={topic} transcript={transcript} next={next} />
}
