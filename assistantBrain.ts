export type Action =
  | { type: "link"; label: string; href: string }
  | { type: "book"; label: string }
  | { type: "copy"; label: string }
  | { type: "scroll"; label: string; target: string }
  | { type: "game"; label: string }

export type Answer = { text: string; actions?: Action[]; suggestions?: string[] }

type Intent = {
  id: string
  keys: Record<string, number>
  phrases?: string[]
  answer: Answer
  more?: Answer
}

export const EMAIL = "alxdept@gmail.com"

const INTENTS: Intent[] = [
  {
    id: "role",
    keys: { builder: 3, role: 2, mean: 2, define: 2, does: 1, job: 1, manager: 2, lead: 1 },
    phrases: ["community builder", "what does a community", "what is a community", "what do you do", "what does he do", "community manager"],
    answer: {
      text: "As a community builder, Alex brings people together around a product or mission and keeps them coming back. That means: launching spaces on Discord, Slack or Circle; welcoming and onboarding new members; hosting events, AMAs and meetups; running ambassador programs; creating content and newsletters; moderating so the space feels safe; and feeding member insights back to the product team.",
      actions: [{ type: "book", label: "Talk about your community" }],
      suggestions: ["What are his skills?", "Which companies?", "How does he work?"],
    },
  },
  {
    id: "greet",
    keys: { hi: 2, hello: 2, hey: 2, yo: 2, sup: 2, morning: 1, evening: 1, howdy: 2 },
    answer: {
      text: "Hey! I’m Alex’s assistant. I can tell you how he builds communities, the companies he’s worked with, his projects, or help you book a call.",
      suggestions: ["What does a community builder do?", "Is he available?", "Book a call"],
    },
  },
  {
    id: "thanks",
    keys: { thanks: 3, thank: 3, thx: 3, cheers: 2, appreciate: 2, great: 1, awesome: 1, cool: 1 },
    answer: { text: "Anytime! Anything else you’d like to know about Alex?", suggestions: ["How can I hire him?", "What has he built?"] },
  },
  {
    id: "bye",
    keys: { bye: 3, goodbye: 3, later: 1, cya: 3 },
    answer: { text: "Thanks for stopping by! If you have something in mind, Alex is one email away — tap below to copy it.", actions: [{ type: "copy", label: "Copy email" }] },
  },
  {
    id: "projects",
    keys: { project: 3, projects: 3, built: 3, build: 2, portfolio: 3, work: 2, apps: 2, app: 1, products: 2, shipped: 2, examples: 2, made: 2, case: 1 },
    phrases: ["what has he built", "what did he build", "show me", "his work"],
    answer: {
      text: "Alex’s featured projects:\n• CarbonSight — a carbon-footprint tracker. Log meals, scan food and products with on-device AI, and stay under a daily CO₂e budget.\n• Inhala — “Breathe healthy and safer”, an AI-powered breathing and respiratory wellbeing companion.\n• NurseFlow — “Less charting. More caring.” A workflow tool that cuts admin time for nurses.",
      actions: [
        { type: "link", label: "Open CarbonSight", href: "https://carbonsight.xyz" },
        { type: "scroll", label: "See project cards", target: "work" },
      ],
      suggestions: ["Tell me about CarbonSight", "What is NurseFlow?", "Which companies?"],
    },
  },
  {
    id: "carbonsight",
    keys: { carbonsight: 5, carbon: 4, footprint: 4, co2: 4, emissions: 3, sustainability: 3, climate: 3 },
    answer: {
      text: "CarbonSight (carbonsight.xyz) — tagline “See. Scan. Get Healthy.” It helps people understand the impact of what they eat and buy: log meals and activities, scan food, gadgets and clothing with on-device AI, and track a daily CO₂e footprint budget to make healthier, lower-impact choices.",
      actions: [{ type: "link", label: "Visit carbonsight.xyz", href: "https://carbonsight.xyz" }],
      suggestions: ["What is Inhala?", "What is NurseFlow?"],
    },
  },
  {
    id: "inhala",
    keys: { inhala: 5, breathe: 4, breathing: 4, respiratory: 4, air: 2, lungs: 3, asthma: 3 },
    answer: {
      text: "Inhala — “Breathe healthy and safer.” An AI-powered companion focused on healthier, safer breathing and respiratory wellbeing.",
      actions: [{ type: "link", label: "Open Inhala", href: "https://inhala.onbraveon.tech" }],
      suggestions: ["What is NurseFlow?", "Tell me about CarbonSight"],
    },
  },
  {
    id: "nurseflow",
    keys: { nurseflow: 5, nurse: 4, nurses: 4, nursing: 4, hospital: 3, healthcare: 3, charting: 3, patients: 2 },
    answer: {
      text: "NurseFlow — “Less charting. More caring.” It streamlines nursing workflows so care teams spend less time on admin and more time with patients.",
      actions: [{ type: "link", label: "Open NurseFlow", href: "https://nurseflow.onbraveon.tech" }],
      suggestions: ["What is Inhala?", "What’s his tech stack?"],
    },
  },
  {
    id: "companies",
    keys: { company: 3, companies: 3, clients: 3, client: 3, worked: 3, brands: 2, partners: 2, clay: 3, tableau: 3, notion: 3, adobe: 3, github: 2, aws: 3, amazon: 2, lvlup: 3, braveon: 3, ventures: 2 },
    phrases: ["worked with", "work with", "who has he"],
    answer: {
      text: "Alex has worked with Clay, Tableau, Notion, Adobe, LvlUp Ventures, GitHub, AWS and Braveon AI — growing a builder community around AI products at Braveon AI, running the founder community across LvlUp Ventures’ portfolio, and contributing to user and developer communities around platforms like Notion, GitHub and AWS.",
      suggestions: ["Tell me about his experience", "What has he built?"],
    },
  },
  {
    id: "experience",
    keys: { experience: 4, career: 3, background: 3, history: 2, years: 2, roles: 3, role: 2, job: 2, jobs: 2, resume: 3, cv: 3, senior: 2, level: 1 },
    answer: {
      text: "Selected contributions — current roles first:\n• Venture Capital Scout, LvlUp Ventures (Dec 2026 — now) — finding early and growing startups and connecting them with LvlUp Ventures.\n• Clay Campus Ambassador (Dec 2026 — now) — representing Clay on campus and building a community of early adopters.\n• Notion Official Leader (Aug 2026 — now) — helping young people centralize their tasks, notes and plans in one place.\n• Braveon AI (Jan 2026 — now) — a startup studio building AI-native tools for companies.\n\nPast:\n• Judge, MIT Solve 2027 Global Challenges (Nov — Dec 2026) — reviewed and evaluated applications from innovators worldwide.\n• Venture Scout, Boston Square Ventures (Nov — Dec 2026).\n• Lead Organizer, Hacktoberfest Hack Day × Braveon AI, with Major League Hacking (Oct 2026) — as host, helped young builders make their first open-source contribution.\n• Tableau Ambassador 2025 (Sep 2025 — Aug 2026) — mentored his community on data literacy as one of only 386 ambassadors worldwide.\n• NASA International Space Apps Challenge (Oct 2025) — formed a team to research and build a solution to NASA’s climate challenges.\n• McKinsey Forward Program (Apr — Jul 2025) — a 10-week program on core business, leadership and digital skills.",
      actions: [
        { type: "scroll", label: "View experience", target: "experience" },
        { type: "link", label: "LinkedIn", href: "https://linkedin.com/in/alexajuniorr" },
      ],
      suggestions: ["What are his skills?", "Is he available?"],
    },
  },
  {
    id: "stack",
    keys: { stack: 3, tech: 2, skills: 4, skill: 3, strengths: 3, tools: 3, discord: 3, slack: 3, circle: 2, events: 2, moderation: 3, engagement: 3, growth: 3, content: 2, ambassador: 3, ambassadors: 3, devrel: 4, advocacy: 3, metrics: 3 },
    phrases: ["tech stack", "what does he use", "good at"],
    answer: {
      text: "Alex’s community toolkit: community strategy and launch, member onboarding and engagement, events and meetups (online and IRL), ambassador and champion programs, content and newsletters, moderation and safe-space guidelines, and measuring community health. He works across Discord, Slack, Circle, Luma and Notion — and his tech background (CarbonSight, Inhala, NurseFlow) means he speaks builders’ language.",
      suggestions: ["What has he built?", "How does he work?"],
    },
  },
  {
    id: "services",
    keys: { services: 4, service: 3, offer: 3, help: 2, do: 1, freelance: 3, contract: 3, consulting: 3, community: 4, communities: 4, launch: 2, startup: 2, grow: 3, members: 3, events: 3, meetup: 3, meetups: 3 },
    phrases: ["what can he do", "can he help", "do you do", "build a community", "grow my community"],
    answer: {
      text: "Alex can help with: launching a community from zero, growing and re-energising an existing one, running events and meetups, designing ambassador and member programs, onboarding flows, and turning member feedback into product wins. He’s happiest owning a community end to end.",
      actions: [{ type: "book", label: "Book a call" }],
      suggestions: ["How long until a community grows?", "How much does he charge?"],
    },
  },
  {
    id: "pricing",
    keys: { price: 4, pricing: 4, cost: 4, rate: 4, rates: 4, charge: 4, budget: 4, fee: 3, quote: 3, expensive: 2, hourly: 3 },
    answer: {
      text: "Pricing depends on scope — Alex usually quotes per engagement after a quick call to understand your community, goals and timeline. Book a call or email Alex with a short brief and he’ll come back with an estimate.",
      actions: [{ type: "book", label: "Book a call" }, { type: "copy", label: "Copy email" }],
    },
  },
  {
    id: "timeline",
    keys: { timeline: 4, long: 2, weeks: 3, time: 1, fast: 2, deadline: 3, duration: 3, quickly: 2, soon: 1 },
    phrases: ["how long"],
    answer: {
      text: "It depends on your goals, but as a rough guide: a community launch plan takes a couple of weeks, and real momentum usually shows within the first few months of consistent events and programs. Alex will give you a concrete plan after a short call.",
      actions: [{ type: "book", label: "Book a call" }],
    },
  },
  {
    id: "availability",
    keys: { available: 4, availability: 4, hire: 4, hiring: 3, open: 2, free: 1, opportunities: 3, opportunity: 3, job: 1, booked: 2 },
    phrases: ["open to work", "can i hire", "is he available"],
    answer: {
      text: "Yes — Alex is open to new projects and roles. The quickest way to start is to book a call or send a short email (tap Copy email below). He usually replies within a day.",
      actions: [{ type: "book", label: "Book a call" }, { type: "copy", label: "Copy email" }],
    },
  },
  {
    id: "contact",
    keys: { contact: 4, email: 4, mail: 3, reach: 3, touch: 3, message: 2, call: 3, meeting: 3, meet: 3, book: 3, schedule: 3, talk: 2, chat: 1, phone: 2 },
    phrases: ["get in touch", "book a call", "set up a call"],
    answer: {
      text: "You can email Alex (tap Copy email below), or book a meeting call — pick any day and any hour (IST) that suits you.",
      actions: [{ type: "book", label: "Book a call" }, { type: "copy", label: "Copy email" }],
    },
  },
  {
    id: "social",
    keys: { social: 4, socials: 4, linkedin: 4, twitter: 4, x: 1, github: 3, profile: 2, profiles: 2, code: 1, repos: 3, repo: 3, open: 1 },
    answer: {
      text: "Find Alex online:\n• GitHub — github.com/alexajunior\n• LinkedIn — linkedin.com/in/alexajuniorr",
      actions: [
        { type: "link", label: "GitHub", href: "https://github.com/alexajunior" },
        { type: "link", label: "LinkedIn", href: "https://linkedin.com/in/alexajuniorr" },
      ],
    },
  },
  {
    id: "timezone",
    keys: { timezone: 4, zone: 3, ist: 4, india: 3, hours: 2, remote: 3, location: 3, where: 2, based: 3, live: 2, country: 3 },
    answer: {
      text: "Alex works remotely on India Standard Time (IST) and is flexible with hours — the booking form lets you pick any time, 24/7, so you can find a slot that fits your timezone.",
      actions: [{ type: "book", label: "Pick a time" }],
    },
  },
  {
    id: "about",
    keys: { who: 3, about: 3, yourself: 2, alex: 2, junior: 2, person: 2, bio: 4, story: 2, introduce: 3, hobbies: 3, hobby: 3, art: 3, paper: 3, mentor: 3, offline: 3, awards: 3, award: 3, fun: 2 },
    phrases: ["who is", "tell me about him", "about alex"],
    answer: {
      text: "Alex A. Junior is an innovator who builds technology that works where internet access is limited — mainly offline-first tools that help underserved communities access climate data and education without reliable connectivity. As founder of Braveon AI, his multi-venture startup studio, he mentors 200+ people on technology and entrepreneurship and works across a global network of Leadership and Vocational Orientation centres to make sure builders from underserved communities aren’t left out of emerging technology. When he founded CarbonSight, he shipped a carbon footprint tracker used by 1,000+ people in low-resource environments, and has been at AWS re:Invent 2025 and the World Bank Summit 2026 (online). He’s been a Google Cloud Innovator and Tableau Ambassador, and is a Silver Award winner in the Queen’s Commonwealth Essay Competition. When he’s not building, he’s making paper art.",
      actions: [{ type: "scroll", label: "Read more", target: "about" }],
      suggestions: ["How does he work?", "What has he built?"],
    },
  },
  {
    id: "process",
    keys: { process: 4, approach: 4, philosophy: 4, principles: 4, think: 3, method: 3, values: 3, style: 2, workflow: 2, quality: 2 },
    phrases: ["how does he work", "how he works", "how do you work"],
    answer: {
      text: "How Alex works:\n• People first — members aren’t numbers; know names, stories and goals.\n• Show up consistently — communication builds trust; keep members in the loop, always.\n• Give members the mic — the best communities are led by their members.\n• Listen, then act — feedback loops turn member ideas into real product wins.",
      suggestions: ["How long until a community grows?", "Book a call"],
    },
  },
  {
    id: "writing",
    keys: { writing: 4, write: 3, blog: 4, articles: 4, article: 4, posts: 3, read: 2 },
    answer: {
      text: "Coming soon: “The first 100 members matter most” and “Turning members into champions”.",
      actions: [{ type: "scroll", label: "Go to Writing", target: "writing" }],
    },
  },
  {
    id: "game",
    keys: { game: 4, play: 4, bug: 2, runner: 3, bored: 2 },
    answer: {
      text: "There’s a mini game called Bug Runner — jump over the bugs and chase a high score. Tap the black Play pill at the top of the page.",
      actions: [{ type: "game", label: "Play now" }],
    },
  },
  {
    id: "site",
    keys: { site: 3, website: 2, portfolio: 1, made: 1, built: 1, design: 2, designed: 2 },
    phrases: ["this site", "this website", "how was this"],
    answer: { text: "This portfolio is built with React, TypeScript, Tailwind CSS and Framer Motion — with a few easter eggs like the Bug Runner game and draggable desk." },
  },
]

const MORE_RE = /\b(more|elaborate|details|expand|explain|go on|continue|and\?)\b/

function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9₂\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
}

function scoreIntent(intent: Intent, text: string, tokens: string[]) {
  let score = 0
  for (const [key, weight] of Object.entries(intent.keys)) {
    for (const t of tokens) {
      if (t === key || (key.length > 3 && t.startsWith(key)) || (t.length > 4 && key.startsWith(t))) {
        score += weight
        break
      }
    }
  }
  for (const p of intent.phrases ?? []) if (text.includes(p)) score += 4
  return score
}

export function getReply(question: string, lastIntent: string | null): { answer: Answer; intent: string | null } {
  const text = normalize(question)
  const tokens = text.split(" ").filter(Boolean)

  if (lastIntent && tokens.length <= 4 && MORE_RE.test(text)) {
    const prev = INTENTS.find((i) => i.id === lastIntent)
    if (prev) return { answer: prev.more ?? { ...prev.answer, text: prev.answer.text + "\n\nWant me to open a call so you can ask Alex directly?", actions: [...(prev.answer.actions ?? []), { type: "book", label: "Book a call" }] }, intent: prev.id }
  }

  const ranked = INTENTS.map((i) => ({ i, s: scoreIntent(i, text, tokens) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s)

  if (!ranked.length) {
    return {
      intent: null,
      answer: {
        text: "I don’t have that detail yet — but Alex can answer directly by email. Here’s what I can help with right now:",
        actions: [{ type: "copy", label: "Copy email" }],
        suggestions: ["What has he built?", "Which companies?", "What’s his tech stack?", "Is he available?"],
      },
    }
  }

  const top = ranked[0]
  const second = ranked[1]
  const social = new Set(["greet", "thanks", "bye"])
  if (second && !social.has(second.i.id) && !social.has(top.i.id) && second.s >= top.s * 0.75 && second.s >= 3) {
    return {
      intent: top.i.id,
      answer: {
        text: `${top.i.answer.text}\n\n${second.i.answer.text}`,
        actions: [...(top.i.answer.actions ?? []), ...(second.i.answer.actions ?? [])].slice(0, 3),
        suggestions: top.i.answer.suggestions,
      },
    }
  }
  if (social.has(top.i.id) && second && !social.has(second.i.id)) {
    return { intent: second.i.id, answer: second.i.answer }
  }
  return { intent: top.i.id, answer: top.i.answer }
}
