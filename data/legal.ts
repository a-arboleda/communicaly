// Terms, privacy and refund policy. Plain language on purpose.
// Fill in the two placeholders in `business` before Communicaly Plus goes on sale.

import { plusPrice } from "@/data/plans"

export const business = {
  name: "Communicaly",
  /** Your legal name or company name, as registered with Paddle. */
  operator: "[legal name of the person or company that runs Communicaly]",
  /** Country whose law governs the terms. */
  country: "[country]",
  email: "hello@communicaly.com",
  updated: "2 December 2026",
}

export type LegalBlock = string | { list: string[] }
export type LegalSection = { heading: string; body: LegalBlock[] }
export type LegalDoc = { slug: "terms" | "privacy" | "refunds"; title: string; lead: string; note: string; sections: LegalSection[] }

const { name, operator, country, email } = business

export const terms: LegalDoc = {
  slug: "terms",
  title: "Terms of service",
  lead: `The rules for using ${name}. We’ve kept them short and readable.`,
  note: "the short version: be kind, don’t copy our content, cancel whenever you like.",
  sections: [
    {
      heading: "Who we are",
      body: [
        `${name} is run by ${operator} (“we”, “us”). By using communicaly.com you agree to these terms. If you don’t agree, please don’t use the site.`,
      ],
    },
    {
      heading: "What Communicaly is",
      body: [
        `${name} is an English speaking practice site. You listen to short stories, answer questions out loud and get an automatic check of how your answer is organised. The check is made by software, not by a teacher. It’s a guide to help you practise, not a grade, a certificate or a language test.`,
      ],
    },
    {
      heading: "Free and Plus",
      body: [
        "Practising with the stories is free and doesn’t need an account.",
        `Communicaly Plus is a paid subscription (currently US$${plusPrice.monthly} a month, plus any taxes that apply where you live). It adds the features listed on the pricing page. We may change what’s included or the price; if the price of your subscription changes, we’ll tell you by email at least 30 days before your next payment, and you can cancel before it applies.`,
      ],
    },
    {
      heading: "Payments",
      body: [
        "Our order process is handled by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle provides all customer service enquiries and handles returns.",
        "Plus renews automatically each month until you cancel. You can cancel at any time from your account or from the link in your payment receipt. You keep Plus until the end of the period you’ve paid for. Refunds are explained in our refund policy.",
      ],
    },
    {
      heading: "Your account",
      body: [
        "If you create an account, keep your login details to yourself and tell us if you think someone else is using it. You need to be at least 13 years old to create an account, or have permission from a parent or guardian.",
      ],
    },
    {
      heading: "Using the site fairly",
      body: [
        "Please don’t:",
        { list: [
          "copy, resell or republish our stories, audio, transcripts, videos or PDFs, except for your own personal practice;",
          "share a Plus account with other people;",
          "try to break, overload or get around the security of the site;",
          "use the site to harass anyone or to break the law.",
        ] },
        "We may suspend accounts that do these things.",
      ],
    },
    {
      heading: "Your recordings and answers",
      body: [
        "What you say and write belongs to you. On the free plan, recordings stay on your device. On Plus, we store them only so you can play them back and track your progress. You can delete them at any time. Our privacy policy explains the details.",
      ],
    },
    {
      heading: "Our content",
      body: [
        `The stories, audio, transcripts, frameworks pages, videos, PDFs and design of ${name} belong to us or to the people who licensed them to us.`,
      ],
    },
    {
      heading: "No guarantees",
      body: [
        "We work hard to keep the site useful and online, but we provide it “as is”. We can’t promise it will always be available or free of mistakes, and we can’t promise a particular result in your English. To the extent the law allows, we aren’t liable for indirect losses, and our total liability to you is limited to what you paid us in the last 12 months. Nothing here limits rights you have under consumer law that can’t be limited.",
      ],
    },
    {
      heading: "Changes and law",
      body: [
        `If we change these terms, we’ll update the date at the top and, for important changes, tell Plus members by email. These terms are governed by the laws of ${country}.`,
      ],
    },
    {
      heading: "Contact",
      body: [`Questions about these terms: ${email}.`],
    },
  ],
}

export const privacy: LegalDoc = {
  slug: "privacy",
  title: "Privacy policy",
  lead: "What we collect, why, and what we never do with it.",
  note: "the short version: your voice stays on your phone unless you choose Plus.",
  sections: [
    {
      heading: "Who is responsible",
      body: [`${operator} runs ${name} and is responsible for your data. Contact: ${email}.`],
    },
    {
      heading: "Your voice",
      body: [
        "When you record an answer, the recording is transcribed on your own device by a speech model that runs in your browser. The model files are downloaded once from Hugging Face’s servers; your audio is not sent to them or to us.",
        "On the free plan, recordings and transcripts are kept only in your browser’s memory and disappear when you leave the page.",
        "On Plus, your recordings, transcripts and the results of each check are stored privately in your account so you can play them back and see your progress. Nobody at Communicaly listens to them unless you ask us to, for example to help with a problem.",
      ],
    },
    {
      heading: "What we store in your browser",
      body: [
        "Some things are saved in your browser’s local storage so the site remembers them between visits: your answers to practice questions, your practice journal, and which days you practised. They stay on your device. You can clear them at any time by clearing your browser’s site data.",
        "We don’t use advertising cookies.",
      ],
    },
    {
      heading: "Analytics",
      body: [
        "We use Vercel Web Analytics and Speed Insights to count visits and measure how fast pages load. They don’t use cookies and don’t identify you personally.",
      ],
    },
    {
      heading: "If you subscribe to Plus",
      body: [
        "We collect:",
        { list: [
          "your email address and name, to create your account and contact you about it;",
          "your recordings, transcripts and practice results, to give you the Plus features;",
          "your subscription status, so we know which features to show.",
        ] },
        "Payments are handled by Paddle, our Merchant of Record. Paddle collects your payment details and billing address directly; we never see your full card number. Paddle’s own privacy policy applies to that data.",
      ],
    },
    {
      heading: "Who else handles your data",
      body: [
        "We only share data with services that help us run the site:",
        { list: [
          "Paddle, for payments, taxes and receipts;",
          "Cloudflare, for hosting the site and storing Plus accounts and recordings;",
          "Vercel, for analytics as described above.",
        ] },
        "We don’t sell your data, and we don’t use your recordings to train AI models.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "Plus data is kept while your account is open. If you delete a recording, it’s gone from your account straight away and from our backups within 30 days. If you close your account, we delete your recordings and practice data within 30 days. Paddle keeps payment records for as long as tax law requires.",
      ],
    },
    {
      heading: "Your rights",
      body: [
        "You can ask us to show you, correct, export or delete the personal data we hold about you, or object to how we use it. Write to us and we’ll reply within 30 days. If you’re not happy with our answer, you can complain to the data protection authority where you live.",
      ],
    },
    {
      heading: "Children",
      body: ["Accounts are for people aged 13 and over, or younger with a parent’s or guardian’s permission."],
    },
    {
      heading: "Changes",
      body: ["If we change this policy, we’ll update the date at the top and, for important changes, tell Plus members by email."],
    },
  ],
}

export const refunds: LegalDoc = {
  slug: "refunds",
  title: "Refund policy",
  lead: "If Plus isn’t right for you, you shouldn’t have to pay for it.",
  note: "the short version: 14 days, no questions asked.",
  sections: [
    {
      heading: "14-day refund",
      body: [
        "If you’re not happy with Communicaly Plus, ask for a refund within 14 days of your first payment and you’ll get all of it back. You don’t need to give a reason.",
      ],
    },
    {
      heading: "After 14 days",
      body: [
        "You can cancel at any time and you won’t be charged again. You keep Plus until the end of the month you’ve already paid for. We don’t refund partial months, unless the law where you live says we must or something on our side stopped Plus from working.",
      ],
    },
    {
      heading: "How to ask",
      body: [
        `Our payments are handled by Paddle, our Merchant of Record. You can ask for a refund through the link in your Paddle receipt or at paddle.net, or write to us at ${email} and we’ll arrange it with Paddle.`,
        "Refunds go back to the payment method you used. They usually arrive within 5 to 10 working days, depending on your bank.",
      ],
    },
    {
      heading: "Your legal rights",
      body: ["This policy adds to any rights you have under consumer law where you live. It doesn’t take any of them away."],
    },
  ],
}

export const legalDocs = { terms, privacy, refunds }
