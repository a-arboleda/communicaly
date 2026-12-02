// Daily topics for /today. Each topic is one short listen, one take to react to,
// one question, and the framework that fits the question.
// Add a topic: append it to `topics`. The weekly rhythm below decides which day it shows up.

export type TodayFramework = "prep" | "what-so-what-now-what"

export type CoherencePiece =
  // PREP
  | "point" | "reason" | "example" | "contrast" | "closing"
  // What / So What / Now What
  | "what" | "sowhat" | "nowwhat"

export type TodayTopic = {
  slug: string
  /** Episode slug whose transcript JSON lives in content/transcripts. */
  transcriptSlug: string
  audioUrl: string
  title: string
  category: string
  framework: TodayFramework
  /** The debatable statement learners react to. */
  take: string
  question: string
  /** The one piece of the framework this topic trains. */
  focus: CoherencePiece
  /** Optional sentence starters. Shown only when the learner asks for them. */
  skeleton: string[]
}

export const pieces: Record<CoherencePiece, { label: string; short: string; cue: string; hint: string; starters: string[] }> = {
  point: {
    label: "Your point", short: "Point",
    cue: "Say what you think in your first sentence.",
    hint: "Start with your answer, then explain it. Your listener shouldn’t have to wait 20 seconds to find out what you think.",
    starters: ["Honestly, I think…", "For me, it’s…", "I’d say…"],
  },
  reason: {
    label: "A reason", short: "Reason",
    cue: "Tell them why.",
    hint: "One clear reason beats three half-reasons.",
    starters: ["The thing is…", "Mainly because…", "That’s because…"],
  },
  example: {
    label: "An example", short: "Example",
    cue: "Give one real moment from your life.",
    hint: "A small, specific moment (yesterday, last week, at work) makes the point easy to follow.",
    starters: ["Like last week, I…", "For example, the other day…", "I remember once…"],
  },
  contrast: {
    label: "A ‘but’", short: "But",
    cue: "Show the other side.",
    hint: "One ‘that said’ makes you sound thoughtful, not unsure.",
    starters: ["That said…", "But it depends on…", "Then again…"],
  },
  closing: {
    label: "Back to your point", short: "Close",
    cue: "Finish where you started.",
    hint: "Close the loop so your answer doesn’t just fade out.",
    starters: ["So yeah, that’s why I…", "Anyway, for me…", "So in the end…"],
  },
  what: {
    label: "What happened", short: "What",
    cue: "Start with the moment itself.",
    hint: "Where were you, who was there, what happened? Two or three sentences are enough.",
    starters: ["The other day, I…", "Last week, I was…", "I remember once…"],
  },
  sowhat: {
    label: "What it meant", short: "So what",
    cue: "Say why it mattered to you.",
    hint: "This is the part most people skip. What did you realise, feel or learn?",
    starters: ["I realised that…", "It made me think…", "Looking back, …"],
  },
  nowwhat: {
    label: "What you’ll do now", short: "Now what",
    cue: "End with what changes next time.",
    hint: "One small, concrete thing you do now, or will do next time.",
    starters: ["So now I…", "Next time, I’ll…", "These days, I try to…"],
  },
}

export const frameworkPlans: Record<TodayFramework, {
  name: string
  slug: string
  /** Pieces shown on the timeline, in order. */
  steps: readonly CoherencePiece[]
  /** Linking phrases highlighted in the transcript. */
  highlight: readonly CoherencePiece[]
  /** What kind of question it fits. */
  fits: string
}> = {
  prep: {
    name: "PREP", slug: "prep",
    steps: ["point", "reason", "example", "contrast", "closing"],
    highlight: ["point", "reason", "example", "contrast", "closing"],
    fits: "Giving your opinion",
  },
  "what-so-what-now-what": {
    name: "What / So What / Now What", slug: "what-so-what-now-what",
    steps: ["what", "sowhat", "nowwhat"],
    highlight: ["what", "sowhat", "nowwhat"],
    fits: "Telling something that happened",
  },
}

export const topics: TodayTopic[] = [
  // One topic per story episode. The slug matches the episode, so /episodes/<slug> and /today/<slug> belong together.
  {
    slug: "morning-coffee-1", transcriptSlug: "morning-coffee-1", audioUrl: "/audio/morning-coffee-1.mp3",
    title: "Morning Coffee", category: "Everyday habits", framework: "prep", focus: "point",
    take: "How you spend the first ten minutes of your day shapes the rest of it.",
    question: "Do your morning habits really change how your day goes? Why or why not?",
    skeleton: ["Honestly, I think…", "The thing is…", "Like this morning…", "So for me…"],
  },
  {
    slug: "cooking-dinner-2", transcriptSlug: "cooking-dinner-2", audioUrl: "/audio/cooking-dinner-2.mp3",
    title: "Cooking Dinner", category: "Home life", framework: "what-so-what-now-what", focus: "sowhat",
    take: "Sitting down to eat together matters more than what’s on the plate.",
    question: "Tell me about a meal you shared with people that stayed with you. Why did it matter?",
    skeleton: ["I remember once…", "Looking back, I realised…", "These days, I try to…"],
  },
  {
    slug: "decisions-decisions-3", transcriptSlug: "decisions-decisions-3", audioUrl: "/audio/decisions-decisions-3.mp3",
    title: "Decisions… Decisions…", category: "Mind & feelings", framework: "what-so-what-now-what", focus: "nowwhat",
    take: "Making the wrong decision is better than not deciding at all.",
    question: "Tell me about a decision you kept putting off. What did you learn from it?",
    skeleton: ["A while ago, I had to decide…", "I realised that…", "So now I…"],
  },
  {
    slug: "one-bus-an-hour-4", transcriptSlug: "one-bus-an-hour-4", audioUrl: "/audio/one-bus-an-hour-4.mp3",
    title: "One Bus an Hour", category: "Places & travel", framework: "prep", focus: "reason",
    take: "Living somewhere quiet is worth the extra hassle.",
    question: "Would you rather live somewhere quiet or somewhere convenient? Why?",
    skeleton: ["I’d rather live…", "Mainly because…", "For example…", "So yeah…"],
  },
  {
    slug: "a-budget-dilemma-5", transcriptSlug: "a-budget-dilemma-5", audioUrl: "/audio/a-budget-dilemma-5.mp3",
    title: "Making a House a Home", category: "Home life", framework: "prep", focus: "example",
    take: "It’s worth spending money to make your home feel like yours.",
    question: "Is it worth spending money to make your home feel nice? Why or why not?",
    skeleton: ["For me, it’s…", "The thing is…", "Like when I…", "So in the end…"],
  },
  {
    slug: "where-are-my-keys-6", transcriptSlug: "where-are-my-keys-6", audioUrl: "/audio/where-are-my-keys-6.mp3",
    title: "Where Are My Keys?", category: "Everyday habits", framework: "what-so-what-now-what", focus: "nowwhat",
    take: "Some people are just naturally disorganised, and that’s fine.",
    question: "Tell me about a time you lost something at the worst possible moment. What did you do differently after?",
    skeleton: ["Last week, I was about to leave and…", "It made me realise…", "Now I always…"],
  },
  {
    slug: "small-surprises-7", transcriptSlug: "small-surprises-7", audioUrl: "/audio/small-surprises-7.mp3",
    title: "Small Surprises", category: "Everyday habits", framework: "what-so-what-now-what", focus: "sowhat",
    take: "Ordinary days are better than exciting ones.",
    question: "Tell me about a small, unexpected moment that made an ordinary day better. Why did it stick with you?",
    skeleton: ["The other day, I…", "I think it stuck with me because…", "Since then, I…"],
  },
  {
    slug: "tools-plans-patience-8", transcriptSlug: "tools-plans-patience-8", audioUrl: "/audio/tools-plans-patience-8.mp3",
    title: "Tools, Plans and a Little Patience", category: "Home life", framework: "prep", focus: "contrast",
    take: "Everyone should know how to fix basic things at home.",
    question: "Should everyone learn to fix small things themselves, or is it smarter to pay someone? Why?",
    skeleton: ["I’d say…", "Mainly because…", "For example…", "That said…"],
  },
  {
    slug: "trust-takes-time-9", transcriptSlug: "trust-takes-time-9", audioUrl: "/audio/trust-takes-time-9.mp3",
    title: "Trust Takes Time", category: "People", framework: "prep", focus: "example",
    take: "Trust should be earned, not given.",
    question: "Do you trust people quickly or slowly? Why?",
    skeleton: ["Honestly, I trust people…", "The thing is…", "Like once, a friend…", "So for me…"],
  },
  {
    slug: "when-meetings-run-long-10", transcriptSlug: "when-meetings-run-long-10", audioUrl: "/audio/when-meetings-run-long-10.mp3",
    title: "When Meetings Run Long", category: "Work", framework: "prep", focus: "point",
    take: "Most meetings could have been an email.",
    question: "Should every meeting have a strict time limit? Why or why not?",
    skeleton: ["Honestly, I think…", "The thing is…", "Like last week at work…", "So yeah…"],
  },
  {
    slug: "catching-up-11", transcriptSlug: "catching-up-11", audioUrl: "/audio/catching-up-11.mp3",
    title: "Catching Up", category: "People", framework: "what-so-what-now-what", focus: "sowhat",
    take: "Old friendships never really go away.",
    question: "Tell me about a time you reconnected with someone from your past. What did it make you realise?",
    skeleton: ["A while ago, I ran into…", "It made me realise…", "So now I try to…"],
  },
  {
    slug: "when-you-hit-your-toe-12", transcriptSlug: "when-you-hit-your-toe-12", audioUrl: "/audio/When-You-Hit-Your-Toe-12.mp3",
    title: "When You Hit Your Toe", category: "Everyday habits", framework: "what-so-what-now-what", focus: "what",
    take: "Laughing at yourself is the best way to handle small accidents.",
    question: "Tell me about a small, silly accident you had. How did you react, and would you react the same way now?",
    skeleton: ["The other day, I…", "Looking back, it was…", "Next time, I’ll…"],
  },
  {
    slug: "my-mind-was-racing-13", transcriptSlug: "My-Mind-Was-Racing-13", audioUrl: "/audio/My-Mind-Was-Racing-13.mp3",
    title: "My Mind Was Racing", category: "Mind & feelings", framework: "what-so-what-now-what", focus: "nowwhat",
    take: "Trying to stop your thoughts only makes them louder.",
    question: "Tell me about a night you couldn’t switch your mind off. What helped, or what would you try next time?",
    skeleton: ["Last night, I couldn’t sleep because…", "I noticed that…", "Next time, I’ll…"],
  },
  {
    slug: "laundry-day-thoughts-14", transcriptSlug: "Laundry-Day-Thoughts-14", audioUrl: "/audio/Laundry-Day-Thoughts-14.mp3",
    title: "Laundry Day Thoughts", category: "Mind & feelings", framework: "prep", focus: "closing",
    take: "Boring chores are actually good for your mind.",
    question: "Can boring chores actually be good for you? Why or why not?",
    skeleton: ["For me, they are…", "The thing is…", "Like when I’m folding clothes…", "So in the end…"],
  },
  {
    slug: "waiting-in-line-15", transcriptSlug: "Waiting-in-Line-15", audioUrl: "/audio/Waiting-in-Line-15.mp3",
    title: "Waiting in Line", category: "People", framework: "prep", focus: "point",
    take: "Talking to strangers makes everyday life better.",
    question: "Do you enjoy small talk with strangers, or would you rather be left alone? Why?",
    skeleton: ["Honestly, I…", "The thing is…", "Like the other day in a queue…", "So yeah…"],
  },
  {
    slug: "arguments-16", transcriptSlug: "arguments-16", audioUrl: "/audio/arguments-16.mp3",
    title: "Arguments", category: "People", framework: "prep", focus: "contrast",
    take: "With people you love, keeping the peace matters more than being right.",
    question: "Is it more important to be right or to keep the peace? Does it depend on who it’s with?",
    skeleton: ["I’d say…", "Mainly because…", "For example, with my family…", "But it depends on…"],
  },
  {
    slug: "the-one-that-got-away-17", transcriptSlug: "The-One-That-Got-Away-17", audioUrl: "/audio/The-One-That-Got-Away-17.mp3",
    title: "The One That Got Away", category: "Mind & feelings", framework: "what-so-what-now-what", focus: "sowhat",
    take: "The chances we don’t take stay with us longer than our mistakes.",
    question: "Tell me about an opportunity you let pass. What did it teach you about how you decide?",
    skeleton: ["A few years ago, I had the chance to…", "Looking back, I learned…", "These days, I…"],
  },
  {
    slug: "forgot-what-i-was-saying-18", transcriptSlug: "Forgot-What-I-Was-Saying-18", audioUrl: "/audio/Forgot-What-I-Was-Saying-18.mp3",
    title: "Forgot What I Was Saying", category: "Speaking", framework: "what-so-what-now-what", focus: "sowhat",
    take: "Forgetting what you were going to say is normal, not embarrassing.",
    question: "Tell me about a time your mind went blank while you were talking. What did it teach you?",
    skeleton: ["The other day, I was…", "I realised that…", "So now I…"],
  },
  {
    slug: "sunday-mornings-19", transcriptSlug: "Sunday-Mornings-19", audioUrl: "/audio/Sunday-Mornings-19.mp3",
    title: "Sunday Mornings", category: "Everyday habits", framework: "prep", focus: "reason",
    take: "Doing nothing on a Sunday is self-care, not laziness.",
    question: "Is a lazy day self-care or just wasted time? Why?",
    skeleton: ["For me, it’s…", "The thing is…", "Like last Sunday…", "So yeah…"],
  },
  {
    slug: "did-i-flush-the-toilet-20", transcriptSlug: "Did-I-Flush-the-Toilet-20", audioUrl: "/audio/Did-I-Flush-the-Toilet-20.mp3",
    title: "Did I Flush the Toilet?", category: "Mind & feelings", framework: "what-so-what-now-what", focus: "sowhat",
    take: "We worry far more about what others think than they ever notice.",
    question: "Tell me about a time you worried about something small that nobody else noticed. What did you realise afterwards?",
    skeleton: ["I was at a friend’s place and…", "Afterwards, I realised…", "Now I try to…"],
  },
  {
    slug: "the-lost-remote-21", transcriptSlug: "The-Lost-Remote-21", audioUrl: "/audio/The-Lost-Remote-21.mp3",
    title: "The Lost Remote", category: "Home life", framework: "prep", focus: "example",
    take: "Losing small things means you’re doing too much at once.",
    question: "Why do you think people lose small things like keys and remotes so often?",
    skeleton: ["I think it’s because…", "The thing is…", "For example, I always…", "So basically…"],
  },
  {
    slug: "the-fridge-stare-22", transcriptSlug: "The-Fridge-Stare-22", audioUrl: "/audio/The-Fridge-Stare-22.mp3",
    title: "The Fridge Stare", category: "Everyday habits", framework: "prep", focus: "closing",
    take: "Small, pointless habits are harmless, even good for us.",
    question: "Are small, pointless habits harmless, or a sign of something else? Why?",
    skeleton: ["Honestly, I think…", "Mainly because…", "Like my late-night fridge check…", "So in the end…"],
  },
  {
    slug: "canceling-plans-23", transcriptSlug: "Canceling-Plans-23", audioUrl: "/audio/Canceling-Plans-23.mp3",
    title: "Canceling Plans", category: "People", framework: "prep", focus: "reason",
    take: "It’s fine to secretly hope your plans get cancelled.",
    question: "Is it OK to feel relieved when plans get cancelled? Why or why not?",
    skeleton: ["For me, it’s…", "The thing is…", "Like last Friday…", "So in the end…"],
  },
  {
    slug: "doing-the-dishes-24", transcriptSlug: "Doing-the-Dishes-24", audioUrl: "/audio/Doing-the-Dishes-24.mp3",
    title: "Doing the Dishes", category: "Home life", framework: "prep", focus: "point",
    take: "Finish the job tonight: tomorrow’s you deserves a clean kitchen.",
    question: "Do you finish chores straight away, or leave them for later? Which is better?",
    skeleton: ["Honestly, I…", "The thing is…", "Like last night…", "So yeah…"],
  },
  {
    slug: "packing-for-a-trip-25", transcriptSlug: "Packing-for-a-Trip-25", audioUrl: "/audio/Packing-for-a-Trip-25.mp3",
    title: "Packing for a Trip", category: "Places & travel", framework: "prep", focus: "example",
    take: "It’s better to pack too much than too little.",
    question: "Are you an over-packer or a light packer? Which is smarter?",
    skeleton: ["I’m definitely…", "Mainly because…", "Like on my last trip…", "So for me…"],
  },
  {
    slug: "the-voice-message-26", transcriptSlug: "The-Voice-Message-26", audioUrl: "/audio/The-Voice-Message-26.mp3",
    title: "The Voice Message", category: "Modern life", framework: "prep", focus: "point",
    take: "A text is almost always better than a voice message.",
    question: "Voice message or text: which do you prefer, and why?",
    skeleton: ["Honestly, I prefer…", "The thing is…", "Like the other day…", "So yeah…"],
  },
  {
    slug: "the-snooze-button-27", transcriptSlug: "The-Snooze-Button-27", audioUrl: "/audio/The-Snooze-Button-27.mp3",
    title: "The Snooze Button", category: "Everyday habits", framework: "prep", focus: "contrast",
    take: "The snooze button does more harm than good.",
    question: "Is hitting snooze a harmless habit or a bad start to the day? Why?",
    skeleton: ["I’d say…", "The thing is…", "Like this morning…", "Then again…"],
  },
  {
    slug: "i-couldnt-be-bothered-28", transcriptSlug: "I-Couldnt-Be-Bothered-28", audioUrl: "/audio/I-Couldnt-Be-Bothered-28.mp3",
    title: "I Couldn’t Be Bothered", category: "Everyday habits", framework: "what-so-what-now-what", focus: "nowwhat",
    take: "Small shortcuts usually cost you more later.",
    question: "Tell me about a time you skipped a small task and regretted it. What would you do differently now?",
    skeleton: ["One morning, I didn’t bother to…", "It made me realise…", "Now I…"],
  },
  {
    slug: "i-finally-did-my-laundry-29", transcriptSlug: "i-finally-did-my-laundry-29", audioUrl: "/audio/i-finally-did-my-laundry-29.mp3",
    title: "I Finally Did My Laundry", category: "Home life", framework: "prep", focus: "closing",
    take: "Putting small jobs off isn’t laziness, it’s just being human.",
    question: "Why do you think we put off small jobs, like putting clothes away?",
    skeleton: ["I think it’s because…", "The thing is…", "Like with my laundry…", "So in the end…"],
  },
]

// Weekly rhythm: opinions on Mon / Wed / Fri, stories on Tue / Thu, either at the weekend.
// (A third framework, like PARA for asking for what you need, can take Wednesday later.)
const WEEK: Array<TodayFramework | null> = [null, "prep", "what-so-what-now-what", "prep", "what-so-what-now-what", "prep", null]

const dayNumber = (date: Date) => Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000)

/**
 * One topic per calendar day. The weekday picks the framework; then each framework
 * steps through its own topics one slot at a time (Mon → Wed → Fri → next Mon…),
 * so the same topic doesn't come back every other day.
 */
export function topicForDate(date = new Date()): TodayTopic {
  const day = date.getDay()
  const wanted = WEEK[day]
  const slots = WEEK.flatMap((f, i) => (f === wanted ? [i] : []))
  const pool = topics.filter(t => !wanted || t.framework === wanted)
  const list = pool.length ? pool : topics
  const week = Math.floor((dayNumber(date) + 4) / 7) // weeks since 1970, starting on Sunday
  return list[(week * slots.length + slots.indexOf(day)) % list.length]
}

export function topicBySlug(slug: string): TodayTopic | undefined {
  return topics.find(t => t.slug === slug)
}

export function tomorrowsTopic(date = new Date()): TodayTopic {
  const next = new Date(date)
  next.setDate(next.getDate() + 1)
  return topicForDate(next)
}
