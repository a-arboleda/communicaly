import type { Metadata } from "next"
import LegalPage from "@/components/landing/LegalPage"
import { refunds } from "@/data/legal"

export const metadata: Metadata = { title: "Refund policy", description: refunds.lead }

export default function Page() {
  return <LegalPage doc={refunds} />
}
