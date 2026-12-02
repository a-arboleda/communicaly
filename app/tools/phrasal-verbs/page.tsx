import type { Metadata } from "next"
import { Suspense } from "react"
import PracticeLabClient from "./PracticeLabClient"

export const metadata: Metadata = {
  title: "Phrasal Verbs Practice",
  description: "Practise everyday English phrasal verbs by particle (off, up, out, in and more) with fill-in-the-blank exercises and a mock test.",
}

export default function PhrasalVerbsPage() {
  return (
    <Suspense fallback={<div className="py-10 text-center text-sm text-gray-600">Loading phrasal verbs practice…</div>}>
      <PracticeLabClient />
    </Suspense>
  )
}
