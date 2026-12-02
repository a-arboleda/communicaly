import LoginPrototype from "@/components/prototype/LoginPrototype"
import { topics } from "@/data/today"

export default function Page() {
  return <LoginPrototype takes={topics.slice(0, 8).map(t => t.take)} />
}
