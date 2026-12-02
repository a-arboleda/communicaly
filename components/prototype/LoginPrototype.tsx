"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

/** Sign in / sign up, passwordless: an email link or Google. In the prototype nothing is sent. */
export default function LoginPrototype({ takes }: { takes: string[] }) {
  const [mode, setMode] = useState<"signin" | "signup">("signin")
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const [sent, setSent] = useState(false)
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setI(n => (n + 1) % takes.length), 3800)
    return () => window.clearInterval(id)
  }, [takes.length])

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      {/* left: the feeling */}
      <aside className="lp-grain relative hidden overflow-hidden bg-[#3a1fc9] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Link href="/" className="relative text-lg">Communicaly</Link>
        <span className="absolute -right-20 top-24 h-72 w-72 rounded-full bg-[#f28cc0]" aria-hidden="true" />
        <span className="absolute -bottom-28 -right-16 h-64 w-64 rounded-full bg-[#f6c945]" aria-hidden="true" />
        <svg className="lp-float absolute left-[12%] top-[26%] w-40" viewBox="0 0 200 190" aria-hidden="true">
          <path d="M100 8c50 0 92 36 92 82s-42 82-92 82c-12 0-23-2-34-6l-38 18 10-34C21 135 8 114 8 90 8 44 50 8 100 8z" fill="#b9c3ff" />
          <circle cx="76" cy="78" r="6" fill="#1b1530" /><circle cx="124" cy="78" r="6" fill="#1b1530" />
          <path d="M62 104c20 30 56 30 76 0" stroke="#1b1530" strokeWidth="5" strokeLinecap="round" fill="none" />
        </svg>
        <div className="relative max-w-md">
          <p className="lp-hand text-[30px] text-[#f6c945]">today someone said…</p>
          <p key={i} className="lp-pop-in mt-3 min-h-[7.5rem] text-[2.1rem] font-light leading-[1.15] tracking-[-.03em]">“{takes[i]}”</p>
          <p className="mt-4 text-white/75">What would you say?</p>
        </div>
      </aside>

      {/* right: the form */}
      <main className="flex flex-col px-6 pb-28 pt-8 sm:px-12">
        <Link href="/" className="text-lg lg:hidden">Communicaly</Link>
        <div className="mx-auto my-auto w-full max-w-sm pt-12">
          {sent ? (
            <div className="lp-pop-in">
              <span className="lp-grain flex h-16 w-16 items-center justify-center rounded-full bg-[#f6c945]" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1b1530" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
              </span>
              <h1 className="mt-6 text-4xl font-light tracking-[-.04em]">Check your email</h1>
              <p className="mt-3 text-[#4a4760]">We sent a sign-in link to <strong className="font-medium text-[#1b1530]">{email || "you@example.com"}</strong>. It works for 15 minutes.</p>
              <Link href="/prototype/home" className="mt-8 block rounded-full bg-[#3a1fc9] px-6 py-3.5 text-center font-medium text-white">(Prototype) Open the link →</Link>
              <button type="button" onClick={() => setSent(false)} className="mt-4 w-full text-sm text-[#6b6880] hover:text-[#1b1530]">Use a different email</button>
            </div>
          ) : (
            <>
              <p className="lp-hand text-[26px] text-[#3a1fc9]">{mode === "signin" ? "welcome back" : "hi there"}</p>
              <h1 className="mt-1 text-[2.6rem] font-light leading-[1.02] tracking-[-.045em]">
                {mode === "signin" ? "Sign in to your practice" : "Start keeping your voice"}
              </h1>
              <p className="mt-3 text-[#4a4760]">
                {mode === "signin" ? "No password. We’ll email you a link." : "Free to start. Your recordings, your progress, all in one place."}
              </p>

              <button type="button" className="mt-8 flex w-full items-center justify-center gap-3 rounded-full border border-[#d9d6e3] px-6 py-3.5 font-medium transition-colors hover:border-[#1b1530]">
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-8z" /><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23z" /><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7H2.1a11 11 0 0 0 0 10z" /><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z" /></svg>
                Continue with Google
              </button>

              <div className="my-6 flex items-center gap-4 text-sm text-[#9b97ad]"><span className="h-px flex-1 bg-[#ebe9f1]" />or<span className="h-px flex-1 bg-[#ebe9f1]" /></div>

              <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="flex flex-col gap-3">
                {mode === "signup" && (
                  <label className="flex flex-col gap-1.5 text-sm text-[#4a4760]">
                    What should we call you?
                    <input value={name} onChange={e => setName(e.target.value)} className="rounded-2xl border border-[#d9d6e3] px-4 py-3.5 text-base text-[#1b1530] outline-none focus:border-[#3a1fc9]" placeholder="Your first name" autoComplete="given-name" />
                  </label>
                )}
                <label className="flex flex-col gap-1.5 text-sm text-[#4a4760]">
                  Email
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="rounded-2xl border border-[#d9d6e3] px-4 py-3.5 text-base text-[#1b1530] outline-none focus:border-[#3a1fc9]" placeholder="you@example.com" autoComplete="email" />
                </label>
                <button type="submit" className="mt-2 rounded-full bg-[#3a1fc9] px-6 py-3.5 font-medium text-white transition-transform hover:-translate-y-0.5">
                  {mode === "signin" ? "Email me a sign-in link" : "Create my account"}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-[#4a4760]">
                {mode === "signin" ? "New here? " : "Already have an account? "}
                <button type="button" onClick={() => setMode(m => (m === "signin" ? "signup" : "signin"))} className="font-medium text-[#3a1fc9] hover:underline">
                  {mode === "signin" ? "Create an account" : "Sign in"}
                </button>
              </p>
              <p className="mt-8 text-center text-xs leading-relaxed text-[#9b97ad]">
                By continuing you agree to our <Link href="/terms" className="underline">terms</Link> and <Link href="/privacy" className="underline">privacy policy</Link>.
              </p>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
