import type { Metadata } from "next"
import LegalPage from "@/components/landing/LegalPage"
import { terms } from "@/data/legal"

export const metadata: Metadata = { title: "Terms of service", description: terms.lead }

export default function Page() {
  return <LegalPage doc={terms} />
}
