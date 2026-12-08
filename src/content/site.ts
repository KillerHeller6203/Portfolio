// All the words and links on the site live in this one file.
// Edit here; the sections read from it.

export const site = {
  name: "Sounak Dutta",
  domain: "sounak.dev", // TODO: your real domain once you have one
  role: "Backend & AI Engineer",
  location: "Kolkata, India · IST",
  availability: "Open to backend & AI engineering roles",
  headline: {
    intro: "Hi, I'm Sounak Dutta.",
    main: "I build backends that stay up and",
    accent: "AI agents you can trust.",
  },
  summary:
    "Platform engineer at Mentoria. Solo creator of Ruxip, a Windows AI agent with real users and real payments.",
  description:
    "Sounak Dutta — backend and AI engineer. Platform reliability at Mentoria, creator of Ruxip, LangGraph agents and RAG systems.",
  links: {
    email: "duttarick2030@gmail.com", // TODO: confirm which email you want public
    phone: "+91 8100279796",
    github: "https://github.com/KillerHeller6203",
    linkedin: "https://www.linkedin.com/in/dutta-sounak",
    leetcode: "https://leetcode.com/u/RickDutta1966/",
    // TODO: replace with /resume.pdf after you put the PDF in the public folder
    resume:
      "https://drive.google.com/file/d/17zlF9jG0NdnWQb1k2WaEb7qVRrOmo9HX/view?usp=sharing",
  },
};

export const focusAreas = [
  {
    label: "Backend & platform",
    title: "Systems that stay up",
    text: "Python, FastAPI, Celery, PostgreSQL and Redis running in production.",
  },
  {
    label: "AI agents & RAG",
    title: "AI that does real work",
    text: "LangGraph agents, MCP servers and retrieval grounded in real data.",
  },
  {
    label: "End-to-end products",
    title: "From idea to paying users",
    text: "Ruxip: desktop app, server, website and payments, built solo.",
  },
];

export const ruxip = {
  title: "Ruxip — an AI agent that asks first.",
  summary:
    "The AI never runs commands on its own. It picks from a fixed menu of actions; my code validates, previews, runs and logs every one. I built the desktop app, server, website and billing alone.",
  site: "https://ruxip.site",
  caseStudy: "/ruxip",
  // Optional: a screen recording at public/ruxip-demo.mp4 ("/ruxip-demo.mp4")
  // replaces the animated demo at the top of the case study page.
  video: "",
  stack: ["C# / .NET 8", "WPF", "ASP.NET Core", "xUnit", "Next.js", "Supabase", "Razorpay"],
  architecture: {
    app: { name: "WPF app", note: ".NET 8" },
    server: { name: "ASP.NET server", note: "credits · relay" },
    services: ["AI models", "Supabase · Razorpay"],
  },
  points: [
    {
      title: "Safety by design",
      text: "Preview → approve → run. PowerShell is shown in full and refused if dangerous.",
    },
    {
      title: "Billing that can't lose money",
      text: "Credits priced per real token cost, with tests that keep every pack profitable.",
    },
    {
      title: "Shipped to real users",
      text: "Live website, Windows installer on GitHub Releases and working Razorpay checkout.",
    },
  ],
};

export type Project = {
  name: string;
  category: "AI" | "Backend" | "Full-stack";
  text: string;
  tags: string[];
  live?: string; // live demo
  code?: string; // source on GitHub
  visual: { kind: "flow"; steps: [string, string, string] } | { kind: "bars" };
};

export const projects: Project[] = [
  {
    name: "AI Avatar Interview",
    category: "AI",
    text: "Real-time voice interviews with Whisper and a streaming LLM over WebSockets, with separate STT, LLM and TTS services.",
    tags: ["FastAPI", "WebSockets", "Whisper", "Next.js"],
    live: "https://frontend-nine-zeta-70.vercel.app/",
    code: "https://github.com/KillerHeller6203/Ai-Avatar-Interaction",
    visual: { kind: "flow", steps: ["STT", "LLM", "TTS"] },
  },
  {
    name: "RAG Retrieval Benchmark",
    category: "AI",
    text: "Vector search vs reranking vs HyDE, measured on MRR, Hit@3 and latency, backed by a 25-test pytest suite.",
    tags: ["FAISS", "HyDE", "Cross-encoder", "pytest"],
    live: "https://teleport-sementic-rag-vector-search-psi.vercel.app/",
    code: "https://github.com/KillerHeller6203/Teleport-Sementic-RAG-Vector-Search",
    visual: { kind: "bars" },
  },
  {
    name: "SAP O2C Graph Explorer",
    category: "AI",
    text: "Plain-English questions over 19 SAP tables: NL→SQL, grounded answers, injection guardrails and a live D3 graph.",
    tags: ["Gemini", "SQLAlchemy", "D3.js"],
    live: "https://sap-o2c-graph-explorer-2nd1.onrender.com/",
    code: "https://github.com/KillerHeller6203/sap_o2c_graph_explorer",
    visual: { kind: "flow", steps: ["question", "SQL", "graph"] },
  },
  {
    name: "Microservices Blog Platform",
    category: "Backend",
    text: "A monolith split into user, post, category and auth services behind a Spring Cloud Gateway, secured with JWT and run in Docker.",
    tags: ["Java", "Spring Boot", "Spring Cloud Gateway", "JWT", "Docker"],
    code: "https://github.com/KillerHeller6203/blog-microservices-backend",
    visual: { kind: "flow", steps: ["gateway", "services", "Postgres"] },
  },
  {
    name: "Support Ticket System",
    category: "Full-stack",
    text: "Django REST + React ticketing with search, status workflows, analytics and an LLM that suggests category and priority.",
    tags: ["Django REST", "React", "PostgreSQL", "Docker"],
    code: "https://github.com/KillerHeller6203/Improved-Support-Ticket-System",
    visual: { kind: "flow", steps: ["ticket", "LLM", "priority"] },
  },
  {
    name: "Real-Time Chat Backend",
    category: "Backend",
    text: "Spring Boot WebSocket chat with JWT auth, role-based access, chat rooms and message history, tested with 100+ sessions.",
    tags: ["Java", "Spring Boot", "WebSockets", "Spring Security"],
    code: "https://github.com/KillerHeller6203/Chat-Application",
    visual: { kind: "flow", steps: ["client", "WebSocket", "rooms"] },
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "Java", "C#", "TypeScript", "JavaScript", "SQL"] },
  { group: "Backend", items: ["FastAPI", "Celery", "SQLAlchemy", "Django REST", "Spring Boot", "ASP.NET Core", "REST APIs", "WebSockets"] },
  { group: "AI & LLMs", items: ["LangGraph", "MCP servers", "RAG", "FAISS", "Qdrant", "OpenAI & Anthropic APIs", "Prompt caching", "Whisper"] },
  { group: "Data", items: ["PostgreSQL", "Redis", "Supabase", "SQLite", "ChromaDB"] },
  { group: "Desktop (Ruxip)", items: [".NET 8", "WPF", "Windows APIs", "PowerShell", "Inno Setup installer"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "D3.js"] },
  { group: "Cloud & DevOps", items: ["Docker", "GitHub Actions", "Render", "Vercel", "Cloudflare", "Razorpay"] },
  { group: "Testing", items: ["pytest", "xUnit", "Vitest"] },
];

export type Job = {
  period: string;
  role: string;
  company: string;
  current: boolean;
  highlights?: { value: string; label: string }[];
  bullets: string[];
};

export const experience: Job[] = [
  {
    period: "Jun 2026 — Present",
    role: "Platform / Backend Engineer",
    company: "Mentoria",
    current: true,
    highlights: [
      { value: "130+", label: "merged PRs on Arya 2.0" },
      { value: "−50%", label: "peak memory, job-sync worker" },
      { value: "12×", label: "faster hot analytics query" },
    ],
    bullets: [
      "Conceived and built an AI-powered LaTeX resume editor (Overleaf-style) end to end: a sandboxed LaTeX/XeLaTeX compile service, 60+ templates with a font picker, and an LLM chat assistant with plan-based limits that rewrites resumes with preview, apply and undo.",
      "Shipped 130+ merged PRs to Arya 2.0, the production FastAPI + Next.js platform, over its last 3 months, spanning the email outreach engine, the job-data pipeline, observability and frontend performance.",
      "Hardened the automated email outreach and follow-up engine: crash recovery for stuck sends, mailbox reconnect handling, deadlock fixes, and correct sequence stops, using Celery, PostgreSQL row locking and idempotent claims.",
      "Cut the daily job-sync worker's peak memory by ~50% (3.7 GB to 1.8 GB) with paged loading, and sped up a hot analytics query 12× (32.5 s to 2.6 s).",
      "Built A/B testing infrastructure for outreach emails (randomized, sticky assignment, recorded at send time) and ran experiments on follow-up timing and subject lines.",
      "Set up production observability: Sentry across the API and 4 Celery workers, PostHog analytics, log secret redaction, and Metabase dashboards tracking key product metrics.",
      "Found and fixed a silent Celery Beat outage, stopped silent task loss with new queue routing, fixed Redis eviction of locks, and set up CI/CD and staging from zero.",
    ],
  },
  {
    period: "Mar — May 2026",
    role: "AI Engineer",
    company: "CubeStaX",
    current: false,
    bullets: [
      "Built production-grade AI agent systems, designing and developing multi-step autonomous agents with LangGraph.",
      "Built grounded RAG pipelines for document-aware AI applications, so answers stay tied to the source documents.",
      "Created MCP (Model Context Protocol) servers that expose tools and context to LLMs in a standardized way.",
      "Integrated these agentic workflows into full-stack applications, with a focus on reliability and real-world usability.",
    ],
  },
];

export const education = {
  degree: "B.Tech",
  school: "Vellore Institute of Technology",
  period: "2022 — Present",
  detail: "CGPA 8.77",
};

export const about = {
  photo: "/profile.jpg",
  paragraphs: [
    "I'm a backend-focused engineer from Kolkata who likes the unglamorous part of software: keeping it running. At Mentoria I work across a production FastAPI + Next.js platform: I built its AI-powered LaTeX resume editor, hardened the email outreach engine, and look after reliability from Celery workers and Postgres to observability.",
    "On the side I built Ruxip on my own, end to end: a Windows desktop app, its server, its website, and billing with real payments. Before Mentoria I built LangGraph agents, RAG pipelines and MCP servers at CubeStaX.",
    "I'm finishing my B.Tech at VIT and looking for backend or AI engineering roles where reliability matters.",
  ],
  facts: [
    { label: "Based in", value: "Kolkata, India" },
    { label: "Studying", value: "B.Tech, VIT · CGPA 8.77" },
    { label: "Focus", value: "Backend, platform, AI agents" },
    { label: "Open to", value: "Backend & AI engineering roles" },
  ],
};

// The Ruxip case study page (/ruxip)
export const caseStudy = {
  intro:
    "Ruxip is a local AI agent for Windows. You type what you want in plain English, like “move all PDFs from Downloads into Documents\\PDFs”. Ruxip turns it into a plan of concrete actions, shows you a preview, and runs it only after you approve. Every action is logged.",
  role: "Solo — design, desktop app, server, website, billing and release",
  links: [
    { label: "Visit ruxip.site", href: "https://ruxip.site" },
  ],
  sections: [
    {
      title: "The problem",
      body: [
        "Most AI assistants can talk about your files but can't safely act on them. Letting a model run shell commands directly is risky: one bad command can delete or move the wrong things.",
        "I wanted an assistant that does real work on a PC while the user stays in control of every change.",
      ],
    },
    {
      title: "The one safety rule",
      body: [
        "The AI never runs commands on its own. It can only choose from a fixed menu of actions, such as listing, moving or renaming files. My own code validates each action, shows a preview, executes it and logs it.",
        "Read-only actions run straight away. Anything that changes the system waits for approval. The single exception, running a PowerShell script, shows the whole script first, never runs with admin rights, and refuses dangerous scripts outright.",
      ],
    },
    {
      title: "What I built",
      body: [
        "A WPF desktop app on .NET 8 with a chat window and a terminal mode. An ASP.NET Core server that handles accounts with email-code sign-in, relays AI requests with daily allowances, takes payments, and collects support tickets and crash reports. A Next.js website for download, pricing, sign-in and account pages.",
      ],
    },
    {
      title: "Credits and billing",
      body: [
        "Every request is charged in credits for what it really cost: new prompt tokens, cached tokens, reply tokens and images, each at its model's price. Users get free daily credits, can buy credit packs, or go Pro.",
        "Payments run through Razorpay. A test suite checks that every pack and plan stays profitable even if every credit is used, so a price change can't quietly lose money.",
      ],
    },
    {
      title: "Shipping it",
      body: [
        "The installer is built with Inno Setup and published through GitHub Releases. The server runs on Render with a Supabase Postgres database, the website runs on Vercel, and the domain and support email run through Cloudflare. GitHub Actions runs the checks.",
      ],
    },
    {
      title: "Testing",
      body: [
        "The desktop app and core have 860+ xUnit tests that run without any API key, and the website has Vitest tests. They include the checks that keep pricing profitable.",
      ],
    },
  ],
};
