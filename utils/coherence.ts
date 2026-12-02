// Rule-based coherence signals for a spoken answer's transcript.
// These are observations, not grades: the learner can always disagree.
// Each framework (PREP, What / So What / Now What) has its own pieces and its own checks.

import type { CoherencePiece, TodayFramework } from "@/data/today"
import { frameworkPlans } from "@/data/today"

// Order matters inside a framework: longer phrases first so "that's why" wins over "so".
const PATTERNS: Record<CoherencePiece, RegExp> = {
  point: /\b(?:in my opinion|personally|honestly|for me|i (?:really |honestly |kind of |sort of )?(?:think|believe|feel like|prefer)|i'?d (?:say|rather)|i would (?:say|rather)|i (?:totally |completely |partly |kind of )?(?:agree|disagree))\b/gi,
  reason: /\b(?:the thing is|the reason is|that'?s because|mainly because|because|'cause|since)\b/gi,
  example: /\b(?:for example|for instance|like when|like last (?:week|time|month|year|night)|the other day|last (?:week|time|month|year|night)|one time|i remember)\b/gi,
  contrast: /\b(?:that said|on the other hand|then again|it depends|even so|although|though|however|unless|but)\b/gi,
  closing: /\b(?:at the end of the day|that'?s why|in the end|so yeah|anyway|overall|basically|so)\b/gi,
  what: /\b(?:the other day|last (?:week|weekend|month|year|night|time|summer)|yesterday|this morning|a (?:few|couple of) (?:days|weeks|months) ago|recently|one time|once|i remember)\b/gi,
  sowhat: /\b(?:which means|that means|it made me (?:realise|realize|think|feel)|i (?:realised|realized|learned|learnt|noticed)|what i learned|the lesson|it (?:showed|taught) me|looking back|the point is|that'?s when)\b/gi,
  nowwhat: /\b(?:next time|from now on|these days|now i|so now|i'?m going to|i'?ll|i will|i'?ve started|i try to|i'?m trying to|in the future)\b/gi,
}

const PAST = /\b(?:was|were|had|went|did|got|said|told|came|left|felt|made|tried|\w+ed)\b/i

const STOPWORDS = new Set("a an the and or but so to of in on at for with is are was were be been it its it's i i'm i'd me my you your we they he she this that these those do does did not no yes just really very like think about than then there here have has had what which who when how why because if as from by up out can could would should will".split(" "))

export type Match = { start: number; end: number; piece: CoherencePiece; text: string }

/** Linking phrases for the given pieces (default: PREP's), without overlaps. */
export function findConnectors(text: string, pieceList: readonly CoherencePiece[] = frameworkPlans.prep.highlight): Match[] {
  const taken: Array<[number, number]> = []
  const matches: Match[] = []
  for (const piece of pieceList) {
    for (const m of text.matchAll(PATTERNS[piece])) {
      const start = m.index ?? 0
      const end = start + m[0].length
      if (taken.some(([s, e]) => start < e && end > s)) continue
      taken.push([start, end])
      matches.push({ start, end, piece, text: m[0] })
    }
  }
  return matches.sort((a, b) => a.start - b.start)
}

export function splitSentences(text: string): string[] {
  return text.replace(/\s+/g, " ").split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(Boolean)
}

function contentWords(text: string): Set<string> {
  return new Set(
    text.toLowerCase().replace(/[’]/g, "'").match(/[a-z']+/g)?.filter(w => w.length > 2 && !STOPWORDS.has(w)).map(w => w.replace(/(?:'s|s)$/, "")) ?? []
  )
}

function overlap(a: string, b: string): number {
  const wa = contentWords(a)
  const wb = contentWords(b)
  if (!wa.size || !wb.size) return 0
  let shared = 0
  for (const w of wa) if (wb.has(w)) shared++
  // One shared word ("message") is coincidence, not an echo of the point.
  if (shared < 2) return 0
  return shared / Math.min(wa.size, wb.size)
}

const has = (text: string, piece: CoherencePiece) => new RegExp(PATTERNS[piece].source, "i").test(text)

export type Signal = { ok: boolean; text: string }

export type Analysis = {
  framework: TodayFramework
  words: number
  sentences: string[]
  connectors: Match[]
  counts: Partial<Record<CoherencePiece, number>>
  andCount: number
  runOns: string[]
  /** Framework-specific observations, already worded for the learner. */
  signals: Signal[]
  // PREP
  pointFirst: boolean
  closes: boolean
  // What / So What / Now What
  storyFirst: boolean
  endsWithNext: boolean
}

export function analyze(transcript: string, framework: TodayFramework = "prep"): Analysis {
  const plan = frameworkPlans[framework]
  const text = transcript.replace(/\s+/g, " ").trim()
  const sentences = splitSentences(text)
  const connectors = findConnectors(text, plan.highlight)
  const counts: Partial<Record<CoherencePiece, number>> = Object.fromEntries(plan.highlight.map(p => [p, 0]))
  for (const c of connectors) counts[c.piece] = (counts[c.piece] ?? 0) + 1
  const first = sentences[0] ?? ""
  const last = sentences.length > 1 ? sentences[sentences.length - 1] : ""
  const tail = sentences.slice(-2).join(" ")

  const pointFirst = has(first, "point")
  const closes = !!last && (/^(?:so|anyway|that'?s why|in the end|overall|at the end of the day|basically)\b/i.test(last) || overlap(last, first) >= 0.4)
  const storyFirst = has(first, "what") || PAST.test(first)
  const endsWithNext = has(tail, "nowwhat")

  const signals: Signal[] = framework === "prep"
    ? [
        { ok: pointFirst, text: pointFirst ? "Your first sentence states a view." : "Your first sentence doesn’t seem to state a view yet." },
        { ok: (counts.reason ?? 0) > 0, text: (counts.reason ?? 0) > 0 ? "You gave a reason." : "No ‘because’ or ‘the thing is’ — was there a reason?" },
        { ok: closes, text: closes ? "You came back to your point at the end." : "Looks like the answer ended without coming back to your point." },
      ]
    : [
        { ok: storyFirst, text: storyFirst ? "You started with what happened." : "Your first sentence doesn’t tell us what happened yet." },
        { ok: (counts.sowhat ?? 0) > 0, text: (counts.sowhat ?? 0) > 0 ? "You said what it meant to you." : "No ‘I realised’ or ‘it taught me’ — what did it mean to you?" },
        { ok: endsWithNext, text: endsWithNext ? "You ended with what you’ll do now." : "Try ending with what you’ll do next time." },
      ]

  const andCount = text.match(/\band\b/gi)?.length ?? 0
  const linkers = connectors.filter(c => c.piece !== "point" && c.piece !== "what").length
  const runOns = sentences.filter(s => (s.match(/\band\b/gi)?.length ?? 0) >= 3)
  const words = text ? text.split(" ").length : 0
  if (andCount >= 6 && andCount > 2 * linkers) signals.push({ ok: false, text: `You used “and” ${andCount} times. Try swapping a couple for “so”, “but” or “because”: they tell the listener how ideas connect.` })
  if (runOns.length) signals.push({ ok: false, text: "One sentence chains three or more “and”s. Try breaking it in two." })
  if (words && words < 25) signals.push({ ok: false, text: `That was short (${words} words). Try adding ${framework === "prep" ? "an example" : "one more detail about what happened"}.` })

  return { framework, words, sentences, connectors, counts, andCount, runOns, signals, pointFirst, closes, storyFirst, endsWithNext }
}

/* ---------- Timing: where each piece shows up in the recording ---------- */

export type TimedSegment = { from: number; to: number; start: number; end: number }
export type PieceMark = { piece: CoherencePiece; t: number; text: string }

/** Joins phrase chunks into one transcript and remembers which characters belong to which time span. */
export function buildTimedText(chunks: Array<{ text: string; start: number; end: number | null }>, duration: number) {
  let text = ""
  const segments: TimedSegment[] = []
  chunks.forEach((chunk, i) => {
    const piece = chunk.text.replace(/\s+/g, " ").trim()
    if (!piece) return
    if (text) text += " "
    const from = text.length
    text += piece
    const next = chunks[i + 1]?.start
    const end = chunk.end ?? next ?? duration
    segments.push({ from, to: text.length, start: Math.max(0, chunk.start), end: Math.max(chunk.start, end) })
  })
  return { text, segments }
}

/** Estimates when a character in the transcript was spoken, interpolating inside its phrase. */
export function timeAt(index: number, segments: TimedSegment[]): number {
  const seg = segments.find(s => index < s.to) ?? segments[segments.length - 1]
  if (!seg) return 0
  const share = seg.to > seg.from ? Math.min(1, Math.max(0, (index - seg.from) / (seg.to - seg.from))) : 0
  return seg.start + (seg.end - seg.start) * share
}

function sentenceSpans(text: string) {
  const spans: Array<{ from: number; to: number; text: string }> = []
  const re = /[^.!?]+(?:[.!?]+|$)/g
  for (const m of text.matchAll(re)) {
    const raw = m[0]
    const lead = raw.length - raw.trimStart().length
    const trimmed = raw.trim()
    if (trimmed) spans.push({ from: (m.index ?? 0) + lead, to: (m.index ?? 0) + lead + trimmed.length, text: trimmed })
  }
  return spans
}

/** Finds the first moment each piece of the framework appears in the recording. */
export function locatePieces(text: string, segments: TimedSegment[], framework: TodayFramework = "prep"): PieceMark[] {
  if (!text || !segments.length) return []
  const plan = frameworkPlans[framework]
  const marks: PieceMark[] = []
  const connectors = findConnectors(text, plan.highlight)
  const sentences = sentenceSpans(text)
  const sentenceAt = (i: number) => ({ t: timeAt(sentences[i].from, segments), text: sentences[i].text })
  const firstConnector = (piece: CoherencePiece) => {
    const c = connectors.find(m => m.piece === piece)
    if (c) marks.push({ piece, t: timeAt(c.start, segments), text: c.text })
  }

  if (framework === "prep") {
    // Point: the first sentence that states a view. Closing: the last sentence, when it returns to the point.
    const pointSentence = sentences.findIndex(s => has(s.text, "point"))
    if (pointSentence >= 0) marks.push({ piece: "point", ...sentenceAt(pointSentence) })
    ;(["reason", "example", "contrast"] as const).forEach(firstConnector)
    const lastIndex = sentences.length - 1
    if (lastIndex > 0 && lastIndex !== pointSentence && analyze(text, framework).closes) marks.push({ piece: "closing", ...sentenceAt(lastIndex) })
  } else {
    // What: the first sentence that tells a moment (a time marker, or simply the past tense).
    const storySentence = sentences.findIndex(s => has(s.text, "what") || PAST.test(s.text))
    if (storySentence >= 0) marks.push({ piece: "what", ...sentenceAt(storySentence) })
    ;(["sowhat", "nowwhat"] as const).forEach(firstConnector)
  }
  return marks.sort((a, b) => a.t - b.t)
}

const isLate = (t: number, duration: number) => t > Math.max(8, duration * 0.25)

/** The one piece worth working on in the next attempt, or null when the answer had a clear thread. */
export function nextPiece(result: Analysis, marks: PieceMark[], duration: number, timed: boolean): CoherencePiece | null {
  const found = new Set(marks.map(m => m.piece))
  if (result.framework === "prep") {
    const point = marks.find(m => m.piece === "point")
    if (!result.pointFirst || (point && isLate(point.t, duration)) || (timed && !point)) return "point"
    if ((result.counts.reason ?? 0) === 0) return "reason"
    if (timed && !found.has("example")) return "example"
    if (!result.closes) return "closing"
    return null
  }
  if (!result.storyFirst) return "what"
  if ((result.counts.sowhat ?? 0) === 0) return "sowhat"
  if (!result.endsWithNext) return "nowwhat"
  return null
}

export { isLate }
