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
  site: "#", // TODO: Ruxip website URL
  caseStudy: "#", // TODO: case study page or blog post
  stack: ["C# / .NET 8", "WPF", "ASP.NET", "Next.js", "Supabase", "Razorpay"],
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
  text: string;
  tags: string[];
  href: string;
  visual: { kind: "flow"; steps: [string, string, string] } | { kind: "bars" };
};

export const projects: Project[] = [
  {
    name: "AI Avatar Interview",
    text: "Real-time voice interviews with Whisper and a streaming LLM over WebSockets.",
    tags: ["FastAPI", "WebSockets", "Next.js"],
    href: "https://github.com/KillerHeller6203/Ai-Avatar-Interaction",
    visual: { kind: "flow", steps: ["STT", "LLM", "TTS"] },
  },
  {
    name: "RAG Retrieval Benchmark",
    text: "Vector search vs reranking vs HyDE, backed by a 25-test pytest suite.",
    tags: ["FAISS", "HyDE", "pytest"],
    href: "https://github.com/KillerHeller6203/Teleport-Sementic-RAG-Vector-Search",
    visual: { kind: "bars" },
  },
  {
    name: "SAP O2C Graph Explorer",
    text: "Plain-English questions over 19 SAP tables, with injection guardrails.",
    tags: ["Gemini", "D3.js", "Live demo"],
    href: "https://sap-o2c-graph-explorer-2nd1.onrender.com/",
    visual: { kind: "flow", steps: ["question", "SQL", "graph"] },
  },
];

export const tech = [
  "Python",
  "FastAPI",
  "Celery",
  "PostgreSQL",
  "Redis",
  "LangGraph",
  "MCP",
  "C# / .NET",
  "Spring Boot",
  "Docker",
  "Next.js",
];

export const experience = [
  {
    period: "Jun 2026 — Present",
    role: "Platform / Backend Engineer",
    company: "Mentoria",
    text: "Found and fixed a silent Celery Beat outage, stopped silent task loss with new queue routing, fixed Redis eviction of locks, and set up CI/CD and staging from zero.",
    current: true,
  },
  {
    period: "Mar — May 2026",
    role: "AI Engineer",
    company: "CubeStaX",
    text: "Built multi-step LangGraph agents, grounded RAG pipelines and MCP servers for production apps.",
    current: false,
  },
];

export const education = {
  degree: "B.Tech",
  school: "Vellore Institute of Technology",
  period: "2022 — Present",
  detail: "CGPA 8.77",
};
