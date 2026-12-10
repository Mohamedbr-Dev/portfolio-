// ─── Personal Info ────────────────────────────────────────────
export const ME = {
  name: "Mohamed Ben Romdhane",
  initials: "MBR",
  firstName: "Mohamed",
  lastName: "Ben Romdhane",
  role: "Full-Stack & AI Engineer",
  roleDetail: "Python · Java · React · Applied AI",
  location: "Tunisia",
  email: "tn.mn121@gmail.com",
  github: "github.com/Mohamedbr-Dev",
  linkedin: "linkedin.com/in/med-br",
  resume: "/cv.pdf",
  bio: "I build complete products — APIs, web and mobile apps, and the AI inside them — and I measure whether they actually work before I call them done.",
  stack: ["Python", "Django", "FastAPI", "Java", "Spring Boot", "React", "Next.js", "React Native", "PostgreSQL", "Docker"],
}

// ─── Projects ─────────────────────────────────────────────────
// Every number below comes from the project's own README, docs or test suite.
export const PROJECTS = [
  {
    id: "cedarline",
    name: "Cedarline",
    subtitle: "Full-stack e-commerce platform",
    desc: "A complete online store — catalogue, cart, card or cash-on-delivery checkout, order tracking and an admin back office — built as three services behind nginx.",
    problem: "An online store has to stay correct when it matters most: two people buying the last item at once, a payment that never completes, a browser sending a fake price.",
    solution: "React storefront, a Node.js gateway (JWT, validation, rate limits, Stripe) and a Spring Boot API on PostgreSQL. Stock is reserved with one atomic SQL update per product, prices are computed only on the server, and Stripe webhooks are signature-verified and idempotent. The API is reachable only through the gateway.",
    impact: "110 automated tests across the three layers, including a concurrency test: 10 simultaneous checkouts for 3 units on real PostgreSQL — exactly 3 succeed. An earlier lock-based version passed on H2 but oversold on PostgreSQL; that bug is why integration tests run on the real database.",
    tags: ["Spring Boot", "Node.js", "React", "PostgreSQL", "Stripe", "Docker"],
    github: "#", // private repository: code shown on request
    demo: "https://cedarline-jet.vercel.app",
    year: 2026,
    featured: true,
    color: "coral",
    icon: "cart",
  },
  {
    id: "emka-fixpro",
    name: "Emka FixPro",
    subtitle: "Industrial maintenance platform · final-year project",
    desc: "Maintenance management for a factory: machines, breakdowns, tasks, spare-parts stock and reports — on the web and on the phone, in three languages.",
    problem: "Breakdowns were reported by word of mouth, spare parts were tracked by hand, and nobody could say how often a machine failed or how long it took to repair.",
    solution: "Django REST API with role permissions, cookie sessions with CSRF and an authenticated WebSocket for live notifications. Reported problems are sent in the background (Celery) to a separate FastAPI analysis service that asks an LLM for a diagnosis written for the operator and another for the technician, with a local Ollama model as fallback. Next.js web app and an Expo mobile app share the same API.",
    impact: "Deployed for free on Render, Vercel and Neon with a public demo whose data resets every night. The dashboard computes MTBF and MTTR per machine; 334 backend tests cover stock quantities, assignments, reports and security rules.",
    tags: ["Django", "FastAPI", "Next.js", "React Native", "Celery", "LLM"],
    github: "https://github.com/Mohamedbr-Dev/emka-fixPro",
    demo: "https://emka-fixpro.vercel.app",
    year: 2025,
    color: "teal",
    icon: "wrench",
  },
  {
    id: "first-week",
    name: "Your First Week",
    subtitle: "A junior developer's first week, as a browser game",
    desc: "You join Kangaroo Express, a small delivery startup, for five days: customer bugs, PR reviews, a production incident, small features and vague requests, with real JavaScript you write and run in the browser. In English or Arabic.",
    problem: "Juniors learn syntax from courses, then freeze at work: a bug report names no file, a green PR still hides a mistake, an incident needs a decision now. Courses rarely let you practise that.",
    solution: "Every mission is generated from a seed: a healthy project, a known human mistake planted in it, and hidden checks that must fail before the fix and pass after it. A quality gate proves this for every mission. The player's code runs in a Web Worker inside a sandboxed iframe with no network. React 19 + Vite on Vercel; optional accounts on a small FastAPI + PostgreSQL API with synced saves and conflict handling.",
    impact: "Live with zero running cost and no AI at runtime. 529 unit tests, 78 browser tests in both languages and 34 API tests. A security pass found that the login rate limit never fired behind Cloudflare; it now keys on the real client address, verified on the live site.",
    tags: ["React", "Vite", "FastAPI", "PostgreSQL", "Playwright", "i18n"],
    github: "https://github.com/Mohamedbr-Dev/first-week",
    demo: "https://first-week-demo.vercel.app",
    year: 2026,
    color: "coral",
    icon: "code",
  },
  {
    id: "voxdb",
    name: "VoxDB",
    subtitle: "Run a small business by talking to it",
    desc: "A voice-first app where a shop owner designs their database and records sales, payments and expenses by speaking Tunisian Arabic — no forms, no tables, no SQL.",
    problem: "Small shops in Tunisia keep their accounts on paper. Spreadsheets and business software expect people to think in tables, columns and relations.",
    solution: "Speech goes through Whisper, a language model extracts only the meaning, and code checks every part of it — the model never writes SQL. Nothing is saved without a confirmation card, every change is logged and can be undone. FastAPI backend, Expo mobile app.",
    impact: "On a 385-sentence test set, correct actions rose from 47.5% to 80% and wrong actions fell from 30 to zero. Real phone sessions still reveal 5–10 new mistakes each, so the evaluation now measures unseen sentences, not just old regressions.",
    tags: ["FastAPI", "Whisper", "LLM", "PostgreSQL", "Expo"],
    github: "#",
    demo: "#",
    year: 2026,
    color: "blue",
    icon: "mic",
  },
  {
    id: "sada",
    name: "Sada · صدى",
    subtitle: "Arabic sentiment analysis with fine-tuned AraBERT",
    desc: "Classifies Arabic tweets and reviews as positive, negative, or neutral — and says when it isn't sure.",
    problem: "The first version learned from 48 made-up sentences and got only 51% of real tweets right.",
    solution: "Retrained AraBERT on 17,000 real tweets and reviews with de-duplicated splits, then merged two fine-tuned models to handle reviews while still recognizing most neutral sentences. Served with FastAPI and an Arabic web page.",
    impact: "On held-out data: 87% accuracy on tweets and 89% on hotel reviews; 83% on restaurant reviews, a domain it never trained on. Weakest on company reviews (60%), neutral reviews, and mixed opinions. Covered by 69 automated tests.",
    tags: ["AraBERT", "PyTorch", "FastAPI", "NLP"],
    github: "https://github.com/Mohamedbr-Dev/arabic-sentiment-analysis",
    demo: "https://medtn12-arabic-sentiment-analysis.static.hf.space",
    year: 2026,
    color: "purple",
    icon: "chat",
  },
  {
    id: "devpath",
    name: "DevPath",
    subtitle: "Gamified, adaptive learning path for developers",
    desc: "An RPG-style career app: developers take a placement quiz, get a mission board and earn XP and ranks — and the next missions adapt to how they perform.",
    problem: "Self-taught developers don't know what to learn next, and fixed curricula ignore what each person already knows.",
    solution: "FastAPI backend on PostgreSQL computes a skill-gap profile from quiz results and progress. A decision-tree model picks the difficulty of the next mission, and missions are ranked by how well they close the learner's gaps, with at most 3 per difficulty tier. React frontend with an RPG dashboard.",
    impact: "MVP with onboarding quiz, adaptive 12-mission board, notifications and an admin panel. The adaptive model is trained on synthetic data for now — real learner data is the next step.",
    tags: ["FastAPI", "React", "scikit-learn", "PostgreSQL"],
    github: "#", // private repository: code shown on request
    demo: "#",
    year: 2026,
    color: "purple",
    icon: "layers",
  },
]

// ─── Skills ───────────────────────────────────────────────────
export const SKILLS = [
  {
    group: "Backend",
    items: ["Python", "Django / DRF", "FastAPI", "Java", "Spring Boot", "Node.js / Express", "PostgreSQL", "Celery"],
  },
  {
    group: "Frontend & Mobile",
    items: ["React", "Next.js", "TypeScript", "React Native / Expo", "Redux Toolkit", "Tailwind CSS"],
  },
  {
    group: "AI / ML",
    items: ["PyTorch", "Hugging Face", "AraBERT", "Whisper", "LLM integration", "Ollama", "scikit-learn"],
  },
  {
    group: "Quality & DevOps",
    items: ["Docker Compose", "nginx", "GitHub Actions", "JUnit + Testcontainers", "Jest / Vitest", "Render · Vercel · Neon"],
  },
]

// ─── Experience ───────────────────────────────────────────────
export const EXPERIENCE = [
  {
    role: "Full-Stack Developer — Client projects",
    company: "Independent / Freelance · Remote",
    period: "Jul 2025 — Present",
    description: "Delivering business applications end to end — scoping, architecture, development, deployment and direct client iteration — alongside my own products: an e-commerce platform, a voice-driven business app, an Arabic NLP model and an adaptive learning app.",
    highlights: ["Spring Boot · FastAPI · Node.js", "LLMs & speech", "Tests at every layer"],
  },
  {
    role: "Full-Stack Developer — Internship (PFE)",
    company: "Emka Med · AI-powered maintenance platform",
    period: "Jan 2025 — Jun 2025",
    description: "Built a maintenance platform end to end: Django API, Next.js web app, Expo mobile app, background AI analysis of breakdowns, and a free cloud deployment with a public demo.",
    highlights: ["Django · FastAPI · Next.js · Expo", "AI breakdown analysis", "MTBF / MTTR dashboard"],
  },
  {
    role: "B.Sc. Computer Science",
    company: "ISIMAK — Institut Supérieur de Mathématiques Appliquées et d'Informatique de Kairouan",
    period: "2022 — 2025",
    description: "Bachelor's degree in computer science, completed with the Emka Med internship as the final-year project.",
    highlights: ["Education"],
  },
]

// ─── Stats ────────────────────────────────────────────────────
export const STATS = [
  { number: 6,   suffix: "",  label: "Products built end to end" },
  { number: 4,   suffix: "",  label: "Live demos online" },
  { number: 500, suffix: "+", label: "Automated tests written" },
  { number: 3,   suffix: "",  label: "Languages spoken" },
]
