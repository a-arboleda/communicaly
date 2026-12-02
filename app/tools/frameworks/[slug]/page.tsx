import type { Metadata } from "next"
import { notFound } from "next/navigation"
import FrameworkPageClient from "@/components/conversation-frameworks/FrameworkPageClient"
import { frameworks } from "@/components/conversation-frameworks/frameworkData"

export const dynamicParams = false

export function generateStaticParams() {
  return frameworks.map(framework => ({ slug: framework.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const framework = frameworks.find(f => f.slug === slug)
  return framework ? { title: `${framework.name} · ${framework.subtitle}`, description: framework.summary } : {}
}

export default async function FrameworkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const framework = frameworks.find(f => f.slug === slug)
  if (!framework) notFound()
  return <FrameworkPageClient framework={framework} />
}
