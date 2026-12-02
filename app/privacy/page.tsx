import type { Metadata } from "next"
import LegalPage from "@/components/landing/LegalPage"
import { privacy } from "@/data/legal"

export const metadata: Metadata = { title: "Privacy policy", description: privacy.lead }

export default function Page() {
  return <LegalPage doc={privacy} />
}
