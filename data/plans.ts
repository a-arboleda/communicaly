// Free and Plus plans. Shown on the home page and on /pricing.
// Plus isn't on sale yet: `plusAvailable` switches the buttons from "coming soon" to checkout.

export const plusAvailable = false
export const plusPrice = { monthly: 5, currency: "USD" }

export type PlanFeature = { text: string; soon?: boolean }

export const freeFeatures: PlanFeature[] = [
  { text: "Today’s pick and every story, as often as you like" },
  { text: "PREP and What / So what / Now what" },
  { text: "Automatic coherence check on your phone" },
  { text: "Every story with its transcript" },
  { text: "Phrasal verbs practice and videos" },
]

export const plusFeatures: PlanFeature[] = [
  { text: "Everything in Free" },
  { text: "PARA, RASE and 4 Cs, practised as role-plays" },
  { text: "Every recording saved, so you can hear yourself improve" },
  { text: "Progress tracking: how fast your point arrives, which pieces you use" },
  { text: "Deeper collections: work, identity, the harder things to say" },
  { text: "Your own phrase deck to review" },
]

/** The reasons to subscribe, each with a small picture on the landing page. */
export const plusBenefits = [
  {
    key: "frameworks", tone: "#f28cc0",
    title: "More ways to shape an answer",
    body: "PARA for solving a problem, RASE for a complaint, 4 Cs for a clear update. Each one practised as a short role-play: a job interview, a call with a landlord, a team meeting.",
  },
  {
    key: "recordings", tone: "#f6c945",
    title: "Hear yourself improve",
    body: "Every answer you record is kept. Play your first week next to this week and hear the difference for yourself.",
  },
  {
    key: "progress", tone: "#8193ec",
    title: "See your progress",
    body: "How many seconds until your point arrives, which pieces you use and which you skip, and how many days in a row you’ve shown up.",
  },
  {
    key: "collections", tone: "#f08a3c",
    title: "Talk about what matters",
    body: "Collections about work, identity and feelings: the topics that are harder to talk about, in any language.",
  },
] as const

export const pricingFaq = [
  { q: "Is the free plan really free?", a: "Yes. All the stories, the two main frameworks and the coherence check stay free. No card needed." },
  { q: "Can I cancel any time?", a: "Yes. Cancel from your account or from the link in your receipt, and you keep Plus until the end of the month you paid for." },
  { q: "Where do my recordings go?", a: "On Free, nowhere: they’re transcribed on your phone and gone when you leave. On Plus, they’re stored privately in your account so you can play them back. You can delete them whenever you want." },
  { q: "Do you offer refunds?", a: "If Plus isn’t for you, ask within 14 days of your first payment and you get all of it back. The refund policy has the details." },
]
