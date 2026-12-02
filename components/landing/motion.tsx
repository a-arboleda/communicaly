"use client"

import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type ElementType } from "react"

/** Adds `lp-motion` to the landing root when the visitor is fine with motion.
 *  Without it (no JS, or reduced motion) everything renders in its final state. */
export function MotionRoot({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = ref.current
    el?.classList.add("lp-motion")
    return () => el?.classList.remove("lp-motion")
  }, [])
  return <div ref={ref} className={className} style={style}>{children}</div>
}

/** Marks children as shown the first time they scroll into view. CSS does the animating. */
export function Reveal({ as: Tag = "div", id, className = "", style, children, threshold = 0.2 }: {
  as?: ElementType; id?: string; className?: string; style?: CSSProperties; children: ReactNode; threshold?: number
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.dataset.shown = "true"
      io.disconnect()
    }, { threshold, rootMargin: "0px 0px -8% 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return <Tag ref={ref} id={id} data-reveal="" className={className} style={style}>{children}</Tag>
}

/** A heading whose lines slide up out of a mask, one after another. */
export function MaskLines({ lines, as = "h2", id, className = "", delay = 0 }: { lines: ReactNode[]; as?: ElementType; id?: string; className?: string; delay?: number }) {
  return (
    <Reveal as={as} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="lp-line"><span style={{ "--d": `${delay + i * 0.09}s` } as CSSProperties}>{line}</span></span>
      ))}
    </Reveal>
  )
}

type Mode = "enter" | "read"

/** Writes the element's scroll progress (0 → 1) into the CSS variable --p, without re-rendering.
 *  enter: 0 when its top reaches the bottom of the screen, 1 when its top reaches the top.
 *  read:  0 when its top is 85% down the screen, 1 when its bottom passes 50%. */
export function useScrollVar<T extends HTMLElement>(mode: Mode) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const raw = mode === "enter" ? (vh - r.top) / vh : (vh * 0.85 - r.top) / (r.height + vh * 0.35)
      el.style.setProperty("--p", Math.min(1, Math.max(0, raw)).toFixed(4))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [mode])
  return ref
}

/** Paragraph whose words darken as you read down the page. */
export function ScrollText({ text, mark, className = "" }: { text: string; mark?: string; className?: string }) {
  const ref = useScrollVar<HTMLParagraphElement>("read")
  const words = text.split(" ")
  const markWords = mark ? mark.split(" ") : []
  const markStart = mark ? words.findIndex((_, i) => words.slice(i, i + markWords.length).join(" ") === mark) : -1
  return (
    <p ref={ref} className={`lp-read ${className}`} style={{ "--n": words.length } as CSSProperties}>
      {words.map((word, i) => {
        const inMark = markStart >= 0 && i >= markStart && i < markStart + markWords.length
        const markContinues = inMark && i < markStart + markWords.length - 1
        return (
          <span key={i}>
            <span className={inMark ? "lp-word lp-word-mark" : "lp-word"} style={{ "--i": i } as CSSProperties}>{word}{markContinues ? " " : ""}</span>{markContinues ? "" : " "}
          </span>
        )
      })}
    </p>
  )
}

/** Counts up to `to` the first time it's seen. */
export function CountUp({ to, suffix = "", className = "" }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1100)
        setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      setValue(0)
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [to])
  return <span ref={ref} className={className}>{value}{suffix}</span>
}

/** Writes two CSS variables for section transitions, without re-rendering:
 *  --in:  0 while the section's top is at the bottom of the screen, 1 once it reaches 15% from the top.
 *  --out: 0 until the section's bottom rises to 70% of the screen, 1 when it reaches 10%. */
export function useEdgeVars<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const clamp = (v: number) => Math.min(1, Math.max(0, v)).toFixed(4)
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      el.style.setProperty("--in", clamp((vh - r.top) / (vh * 0.85)))
      el.style.setProperty("--out", clamp((vh * 0.7 - r.bottom) / (vh * 0.6)))
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])
  return ref
}

/** A coloured section that rises over the previous one as a rounded card and opens up to full width,
 *  then closes back into a card as you leave it. */
export function Sheet({ id, labelledBy, label, className = "", children }: {
  id?: string; labelledBy?: string; label?: string; className?: string; children: ReactNode
}) {
  const ref = useEdgeVars<HTMLElement>()
  return (
    <section ref={ref} id={id} aria-labelledby={labelledBy} aria-label={label} className={`lp-sheet relative ${className}`}>
      {children}
    </section>
  )
}

/** Content that drifts up, fades and softens as its section scrolls away. */
export function Exit({ as: Tag = "div", className = "", children, ...rest }: {
  as?: ElementType; className?: string; children: ReactNode; [key: string]: unknown
}) {
  const ref = useEdgeVars<HTMLElement>()
  return <Tag ref={ref} className={`lp-exit ${className}`} {...rest}>{children}</Tag>
}
