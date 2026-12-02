import HomePrototype from "@/components/prototype/HomePrototype"
import { frameworkPlans, tomorrowsTopic, topicForDate } from "@/data/today"

export const revalidate = 3600

export default function Page() {
  const today = topicForDate()
  const tomorrow = tomorrowsTopic()
  return (
    <HomePrototype
      today={{ slug: today.slug, title: today.title, category: today.category, take: today.take, framework: frameworkPlans[today.framework].name }}
      tomorrow={{ title: tomorrow.title, question: tomorrow.question }}
    />
  )
}
