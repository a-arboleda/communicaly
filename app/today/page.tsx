import type { Metadata } from "next"
import TodayPractice from "@/components/today/TodayPractice"
import { tomorrowsTopic, topicForDate } from "@/data/today"
import { getTranscript } from "@/utils/transcripts"

export const metadata: Metadata = {
  title: "Today’s pick",
  description: "One short listen, one question, one minute of speaking. Then check whether your answer was easy to follow.",
}

// Re-render hourly so the topic rolls over each day without a rebuild.
export const revalidate = 3600

export default function TodayPage() {
  const topic = topicForDate()
  const transcript = getTranscript(topic.transcriptSlug)?.cues.map(cue => cue.text).join(" ") ?? ""
  return <TodayPractice topic={topic} transcript={transcript} next={tomorrowsTopic()} isPick />
}
