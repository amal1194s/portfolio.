export interface SocialLinks {
  github: string;
  githubLabel: string;
  linkedin: string;
  linkedinLabel: string;
}

export interface ProfileData {
  name: string;
  fullName: string;
  brandSignal: string;
  role: string;
  eyebrow: string;
  badge: string;
  cityLabel: string;
  timezone: string;
  location: string;
  coordinates: string;
  degree: string;
  college: string;
  period: string;
  intro: string;
  email: string;
  phone: string;
  heroImage: string;
  faqImage: string;
  photo: string | null; // Drop photo into /public/images/ and set e.g. '/images/amal.jpg'
  photoAlt: string;
  languages: string[];
  socials: SocialLinks;
  aboutParagraphs: string[];
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  summary: string;
  description: string;
  challenge: string;
  highlights: string[];
  tags: string[];
  metrics: { label: string; value: string }[];
  image: string;
  visual: 'culturasync' | 'lending-ledger' | 'market-intelligence' | 'research-rag' | 'ai-safety';
  links: {
    github: string;
    live?: string;
  };
  featured: boolean;
}

export interface ServiceRow {
  index: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  accent: string;
  detail: string;
  deliverable: string;
}

export interface TimelineItem {
  index: string;
  period: string;
  title: string;
  org: string;
  detail: string;
}

export interface RecognitionItem {
  index: string;
  issuer: string;
  title: string;
  count: string;
  year: string;
  detail: string;
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export interface GalleryStill {
  index: string;
  title: string;
  caption: string;
  image: string;
  slug: string;
}

export const siteMeta = {
  title: 'Amal Krishna A S — Full-Stack Developer',
  description:
    'Noir-cinematic portfolio of Amal Krishna A S — Full-Stack Developer & Computer Science student building AI-powered web applications with Next.js, React, Node.js, and FastAPI.',
  siteUrl: 'https://amal-krishna.vercel.app',
  year: '2026',
};

export const profile: ProfileData = {
  name: 'AMAL',
  fullName: 'Amal Krishna A S',
  brandSignal: 'AMAL KRISHNA — NOIR SIGNAL',
  role: 'Full-Stack Developer',
  eyebrow: '(01) — PORTFOLIO MMXXVI',
  badge: 'OPEN TO INTERNSHIPS',
  cityLabel: 'COIMBATORE',
  timezone: 'Asia/Kolkata',
  location: 'Coimbatore',
  coordinates: '11.0168° N · 76.9558° E',
  degree: 'B.E. Computer Science & Technology',
  college: 'SNS College of Engineering, Coimbatore',
  period: '2024–2028',
  intro:
    'I build full-stack web apps and practical AI systems with Next.js, React, Node.js, and FastAPI — turning self-taught curiosity into shipped software.',
  email: 'amalkrishna1184@gmail.com',
  phone: '9629237833',
  heroImage: '/images/hero-noir.jpg',
  faqImage: '/images/safety-noir.jpg',
  photo: '/images/amal-portrait.jpg',
  photoAlt: 'Portrait of Amal Krishna A S',
  languages: ['English (Fluent)', 'Tamil (Native)'],
  socials: {
    github: 'https://github.com/amal1194s',
    githubLabel: 'github.com/amal1194s',
    linkedin: 'https://linkedin.com/in/amal-krishnaass',
    linkedinLabel: 'linkedin.com/in/amal-krishnaass',
  },
  aboutParagraphs: [
    "I'm a Computer Science & Technology student at SNS College of Engineering, Coimbatore (B.E. 2024–2028) who learns best by building real things, not just studying theory.",
    "Outside coursework, I taught myself Python, Linux, and full-stack web development — using that to ship a multi-agent AI market research platform, a 10-language video localization engine under 3 GB RAM, a grounded RAG paper Q&A system, a private lending ledger tested with 50+ Vitest tests, and an AI safety SaaS prototype.",
    "Approved for the NVIDIA 6G Developer Program (Dec 2026) and active around hackathons and developer events. Now seeking an internship to apply hands-on curiosity to real engineering problems alongside experienced teams.",
  ],
};

export const navLinks = [
  { index: '01', label: 'About', href: '/#about' },
  { index: '02', label: 'Work', href: '/#work' },
  { index: '03', label: 'Process', href: '/#process' },
  { index: '04', label: 'Timeline', href: '/#timeline' },
  { index: '05', label: 'Contact', href: '/#contact' },
];

export const marqueeRowOne = ['FULL-STACK', 'MERN STACK', 'NEXT.JS', 'REACT', 'NODE.JS', 'FASTAPI', 'PYTHON'];
export const marqueeRowTwo = ['AI AGENTS', 'RAG PIPELINES', 'CHROMADB', 'SQLITE', 'VITEST', 'WHISPER'];

export const stats: StatItem[] = [
  { value: 10, suffix: '', label: 'Languages in CulturaSync AI' },
  { value: 50, suffix: '+', label: 'Vitest tests written' },
  { value: 5, suffix: '', label: 'Shipped AI & web systems' },
  { value: 2028, suffix: '', label: 'B.E. graduating year' },
];

export const projects: ProjectItem[] = [
  {
    slug: 'culturasync-ai',
    index: '01',
    title: 'CulturaSync AI',
    subtitle: 'AI-Powered Regional Media Localization Platform',
    year: '2026',
    role: 'Full-Stack & ML Engineer',
    summary:
      'Dubs uploaded videos or YouTube/Instagram links into 10 Indian and global languages — tuned to run end-to-end in under 3 GB RAM on 8 GB laptops.',
    description:
      'Built a full-stack platform (Next.js, FastAPI, SQLite) that dubs an uploaded video or YouTube/Instagram link into 10 Indian and global languages using Whisper speech recognition, neural translation, gTTS voice synthesis, and FFmpeg.',
    challenge:
      'Regional video localization typically demands expensive cloud GPUs and blocking jobs. This platform had to ingest local files and social links, persist progress across reloads, and finish reliably inside consumer 8 GB CPU laptops.',
    highlights: [
      'Ingests uploaded video files or YouTube/Instagram URLs and dubs into 10 Indian and global languages.',
      'Combines Whisper speech recognition, neural translation, gTTS voice synthesis, and FFmpeg inside one pipeline.',
      'Engineered non-blocking background jobs with persistent SQLite job state and live WebSocket progress (REST-polling fallback).',
      'Tuned int8 CPU models to run end-to-end in under 3 GB RAM on 8 GB laptops.',
    ],
    tags: ['AI', 'Next.js', 'FastAPI', 'SQLite', 'Whisper', 'FFmpeg'],
    metrics: [
      { label: 'Languages', value: '10' },
      { label: 'Peak Memory', value: '< 3 GB' },
      { label: 'Hardware', value: '8 GB CPU' },
    ],
    image: '/images/culturasync-noir.jpg',
    visual: 'culturasync',
    links: { github: 'https://github.com/amal1194s/Culturasync-AI' },
    featured: true,
  },
  {
    slug: 'lending-ledger',
    index: '02',
    title: 'Sri Lakshmi Chit Funds',
    subtitle: 'Private Lending Ledger (React, Node.js, SQLite)',
    year: '2026',
    role: 'End-to-End Developer & Rollout',
    summary:
      'Localhost-only lending and repayment tracker secured with scrypt-hashed PIN, 50+ Vitest tests, and deployed on a real user’s laptop.',
    description:
      'Built a private, localhost-only lending and repayment tracker (React, Vite, Tailwind CSS, Express, SQLite) with borrower records, automatic interest and weekly late-penalty calculation, confirmed "Mark as Paid" receipts, and a live overdue/collected dashboard.',
    challenge:
      'A real lending workflow demanded exact financial arithmetic, strong privacy with zero cloud exposure, and frictionless startup for a non-technical Windows user.',
    highlights: [
      'Automated interest and weekly late-penalty calculations with a confirmed "Mark as Paid" receipt flow.',
      'Secured with a scrypt-hashed PIN, server-side lockout, recovery key, and auto-lock.',
      'Added versioned database migrations with automatic schema repair, daily backups, and 50+ Vitest tests covering shared calculation logic.',
      'Packaged as a single Express process with hidden Windows login auto-start; deployed on a second user’s laptop and fixed a migration bug discovered during rollout.',
    ],
    tags: ['React', 'Node.js', 'Express', 'SQLite', 'Vitest'],
    metrics: [
      { label: 'Vitest Suite', value: '50+' },
      { label: 'Security', value: 'scrypt PIN' },
      { label: 'Rollout', value: 'Live User' },
    ],
    image: '/images/ledger-noir.jpg',
    visual: 'lending-ledger',
    links: { github: 'https://github.com/amal1194s' },
    featured: true,
  },
  {
    slug: 'market-intelligence-platform',
    index: '03',
    title: 'Market Intelligence',
    subtitle: 'Multi-Agent SaaS System',
    year: '2026',
    role: 'Full-Stack & Agent Architect',
    summary:
      'Orchestrates Scout, Analyst, and Strategist agents across Next.js and FastAPI to deliver structured market research reports in real time.',
    description:
      'Architected a multi-agent SaaS platform (Scout, Analyst, Strategist agents) using Next.js and FastAPI, automating end-to-end market research workflows with REST APIs delivering structured intelligence reports to the frontend in real time.',
    challenge:
      'Turning fragmented research prompts into reliable, coordinated agent handoffs that return cleanly structured reports to a live UI.',
    highlights: [
      'Split market research into specialized Scout, Analyst, and Strategist agents.',
      'Designed REST APIs to coordinate agent communication and stream structured reports.',
      'Built a clean Next.js frontend presenting real-time intelligence briefs.',
    ],
    tags: ['Multi-Agent', 'Next.js', 'FastAPI', 'REST APIs'],
    metrics: [
      { label: 'Agents', value: '03' },
      { label: 'API Layer', value: 'REST' },
      { label: 'Stack', value: 'Next + FastAPI' },
    ],
    image: '/images/agents-noir.jpg',
    visual: 'market-intelligence',
    links: { github: 'https://github.com/amal1194s/marketing-ai' },
    featured: false,
  },
  {
    slug: 'research-paper-answer-bot',
    index: '04',
    title: 'Research Paper Bot',
    subtitle: 'RAG-Based Research Q&A System',
    year: '2026',
    role: 'ML & Retrieval Engineer',
    summary:
      'Grounded RAG pipeline returning answers with top-3 cited passages (paper title + page number), evaluated with RAGAS and DeepEval.',
    description:
      'Built a Retrieval-Augmented Generation (RAG) pipeline in Python with LangChain and ChromaDB over a corpus of GenAI research papers, benchmarking Hugging Face and OpenAI embeddings plus dense, hybrid BM25 + semantic, and cross-encoder reranking strategies.',
    challenge:
      'Reducing LLM hallucination over technical research papers while backing every claim with verifiable passages and quantitative benchmarks.',
    highlights: [
      'Built the RAG pipeline in Python with LangChain and ChromaDB.',
      'Benchmarked open-source Hugging Face and commercial OpenAI embeddings across dense, hybrid BM25 + semantic, and cross-encoder reranking.',
      'Engineered a grounded prompt returning top-3 cited source passages (paper title + page number).',
      'Evaluated output quality using RAGAS and DeepEval metrics.',
    ],
    tags: ['Python', 'LangChain', 'ChromaDB', 'RAGAS', 'DeepEval'],
    metrics: [
      { label: 'Citations', value: 'Top-3' },
      { label: 'Retrieval', value: 'Hybrid BM25' },
      { label: 'Metrics', value: 'RAGAS' },
    ],
    image: '/images/rag-noir.jpg',
    visual: 'research-rag',
    links: { github: 'https://github.com/amal1194s/researchpaper-bot-RAG' },
    featured: false,
  },
  {
    slug: 'ai-safety-saas-prototype',
    index: '05',
    title: 'AI Safety SaaS',
    subtitle: 'Safe LLM Integration Prototype',
    year: '2026',
    role: 'Full-Stack Prototype Developer',
    summary:
      'High-fidelity Next.js and Tailwind CSS dashboards paired with backend architecture for safe, domain-aware LLM workflows.',
    description:
      'Developed a high-fidelity SaaS prototype with a production-ready, responsive frontend using Next.js and Tailwind CSS (dashboards and landing pages), paired with backend architecture supporting safe, domain-aware LLM integration workflows.',
    challenge:
      'Making domain-aware LLM safety controls clear, responsive, and easy to reason about inside a cohesive SaaS interface.',
    highlights: [
      'Delivered high-fidelity responsive dashboards and landing pages in Next.js and Tailwind CSS.',
      'Built backend architecture supporting safe, domain-aware LLM integration workflows.',
    ],
    tags: ['Next.js', 'Tailwind CSS', 'AI Safety', 'LLM'],
    metrics: [
      { label: 'UI Fidelity', value: 'Production' },
      { label: 'Focus', value: 'LLM Safety' },
      { label: 'Layout', value: 'Responsive' },
    ],
    image: '/images/safety-noir.jpg',
    visual: 'ai-safety',
    links: { github: 'https://github.com/amal1194s' },
    featured: false,
  },
];

export const galleryStills: GalleryStill[] = [
  {
    index: 'STILL 01',
    title: 'CulturaSync Engine',
    caption: 'Whisper ASR + int8 CPU dubbing across 10 languages',
    image: '/images/culturasync-noir.jpg',
    slug: 'culturasync-ai',
  },
  {
    index: 'STILL 02',
    title: 'Private Lending Vault',
    caption: 'scrypt PIN lock, daily backups & 50+ Vitest tests',
    image: '/images/ledger-noir.jpg',
    slug: 'lending-ledger',
  },
  {
    index: 'STILL 03',
    title: 'Multi-Agent Signal',
    caption: 'Scout → Analyst → Strategist orchestration',
    image: '/images/agents-noir.jpg',
    slug: 'market-intelligence-platform',
  },
  {
    index: 'STILL 04',
    title: 'Grounded Citations',
    caption: 'Hybrid BM25 + cross-encoder reranking with RAGAS',
    image: '/images/rag-noir.jpg',
    slug: 'research-paper-answer-bot',
  },
  {
    index: 'STILL 05',
    title: 'Safety Guardrails',
    caption: 'Domain-aware LLM workflow SaaS prototype',
    image: '/images/safety-noir.jpg',
    slug: 'ai-safety-saas-prototype',
  },
  {
    index: 'STILL 06',
    title: 'Noir Frame',
    caption: 'Coimbatore, IN — building after hours',
    image: '/images/hero-noir.jpg',
    slug: 'culturasync-ai',
  },
];

export const serviceRows: ServiceRow[] = [
  {
    index: '01',
    title: 'FULL-STACK WEB APPS',
    summary: 'Responsive dashboards, landing pages, and complete MERN / Next.js product workflows built with React, Node.js, Express, MongoDB, and Tailwind CSS.',
    tags: ['MERN STACK', 'NEXT.JS', 'REACT'],
  },
  {
    index: '02',
    title: 'APIS & BACKENDS',
    summary: 'Structured REST services, background jobs, real-time WebSocket progress, and reliable SQLite storage.',
    tags: ['NODE.JS', 'FASTAPI', 'SQLITE'],
  },
  {
    index: '03',
    title: 'MULTI-AGENT & LLM SYSTEMS',
    summary: 'Coordinated AI agents and safe, domain-aware LLM integration pipelines designed for real products.',
    tags: ['FASTAPI', 'AGENTS', 'SAFETY'],
  },
  {
    index: '04',
    title: 'RAG & RETRIEVAL PIPELINES',
    summary: 'Grounded Q&A with ChromaDB, hybrid BM25 + semantic search, cross-encoder reranking, and RAGAS evaluation.',
    tags: ['LANGCHAIN', 'CHROMADB', 'RAGAS'],
  },
  {
    index: '05',
    title: 'TESTING & LOCAL ROLLOUT',
    summary: 'Versioned DB migrations, daily backups, scrypt security, 50+ Vitest tests, and non-technical user packaging.',
    tags: ['VITEST', 'MIGRATIONS', 'EXPRESS'],
  },
];

export const stackShowcase = [
  'MERN STACK',
  'NEXT.JS',
  'FASTAPI',
  'REACT',
  'NODE.JS',
  'MONGODB',
  'PYTHON',
  'LANGCHAIN',
  'CHROMADB',
  'SQLITE',
  'VITEST',
  'TAILWIND',
];

export const processSteps: ProcessStep[] = [
  {
    index: '01',
    title: 'DISCOVER &',
    accent: 'define',
    detail:
      'Break the real problem down into concrete constraints — memory budgets, data privacy, latency, and the exact user workflow — before writing a single line of code.',
    deliverable: 'Clear spec & data flow',
  },
  {
    index: '02',
    title: 'ARCHITECT &',
    accent: 'wire',
    detail:
      'Design clean REST APIs, persistent job queues, SQLite schemas, and retrieval strategies so frontend and backend move independently and reliably.',
    deliverable: 'API + schema blueprint',
  },
  {
    index: '03',
    title: 'BUILD &',
    accent: 'benchmark',
    detail:
      'Ship working vertical slices early, then measure rigorously — int8 RAM footprint in CulturaSync, RAGAS/DeepEval retrieval precision, and 50+ Vitest unit tests.',
    deliverable: 'Tested working build',
  },
  {
    index: '04',
    title: 'PACKAGE &',
    accent: 'deliver',
    detail:
      'Harden edge cases, automate backups and migrations, deploy for real users, and fix anything surfaced during rollout — because shipping teaches the most.',
    deliverable: 'Production-ready rollout',
  },
];

export const timeline: TimelineItem[] = [
  {
    index: '01',
    period: 'DEC 2026',
    title: 'NVIDIA 6G Developer Program',
    org: 'Approved Member',
    detail:
      'Approved for the NVIDIA 6G Developer Program, exploring next-generation AI and wireless systems alongside developer events.',
  },
  {
    index: '02',
    period: 'JUN 2026',
    title: 'Deloitte Australia — Data Analytics Simulation',
    org: 'Forage / Issued by Deloitte CHRO',
    detail:
      'Completed practical tasks in Data Analysis and Forensic Technology via Forage.',
  },
  {
    index: '03',
    period: 'APR 2026',
    title: 'ServiceNow Virtual Internship Program',
    org: 'ServiceNow University / SmartBridge / AICTE',
    detail:
      'Covered ServiceNow Administration Fundamentals, Introduction to Agentic AI, Flow Designer, Automated Test Framework (ATF), Reports, and CSA Exam Preparation.',
  },
  {
    index: '04',
    period: '2024–2028',
    title: 'B.E. Computer Science & Technology',
    org: 'SNS College of Engineering, Coimbatore',
    detail:
      'Undergraduate CS&T paired with self-taught Python, Linux/Ubuntu, full-stack web engineering, and ongoing hackathons.',
  },
];

export const recognitions: RecognitionItem[] = [
  {
    index: '01',
    issuer: 'NVIDIA',
    title: '6G Developer Program — Approved',
    count: '01',
    year: '2026',
    detail: 'Next-generation AI & wireless developer program approval.',
  },
  {
    index: '02',
    issuer: 'DELOITTE AUSTRALIA',
    title: 'Data Analytics Job Simulation',
    count: '01',
    year: '2026',
    detail: 'Data Analysis & Forensic Technology via Forage.',
  },
  {
    index: '03',
    issuer: 'SERVICENOW / AICTE',
    title: 'Virtual Internship Program',
    count: '01',
    year: '2026',
    detail: 'Admin Fundamentals, Agentic AI, Flow Designer, ATF & CSA prep.',
  },
  {
    index: '04',
    issuer: 'DATABRICKS',
    title: 'Performance, Privacy, Lakeflow, AI/BI & Asset Bundles',
    count: '05',
    year: '2026',
    detail: 'Five certified tracks spanning optimization, governance, streaming, analytics, and CI/CD.',
  },
  {
    index: '05',
    issuer: 'IBM',
    title: 'Python 101 for Data Science & Trustworthy AI',
    count: '02',
    year: '2026',
    detail: 'Foundational data science and enterprise trustworthy AI solutions.',
  },
];

export const faqs: FaqItem[] = [
  {
    index: '01',
    question: 'What kind of roles or internships are you looking for?',
    answer:
      'Software engineering, full-stack development, or applied AI internships where I can contribute to real products using Next.js, React, Node.js, FastAPI, or Python while learning from experienced engineers.',
  },
  {
    index: '02',
    question: 'Are you available for remote or on-site work?',
    answer:
      "I'm based in Coimbatore (B.E. 2024–2028) and open to remote internships as well as on-site opportunities around Coimbatore, Chennai, or Bengaluru.",
  },
  {
    index: '03',
    question: 'Have any of your projects been used by real users?',
    answer:
      'Yes — the Sri Lakshmi Chit Funds private lending ledger was packaged with Windows auto-start, deployed on a second non-technical user’s laptop, protected with 50+ Vitest tests, and patched after a real rollout migration issue.',
  },
  {
    index: '04',
    question: 'How do you handle performance on constrained hardware?',
    answer:
      'In CulturaSync AI, I tuned int8 quantized CPU models with non-blocking SQLite-backed background jobs and WebSocket progress so the full 10-language dubbing pipeline runs in under 3 GB RAM on 8 GB laptops.',
  },
  {
    index: '05',
    question: 'Where can I review your code or contact you directly?',
    answer:
      'Visit github.com/amal1194s or linkedin.com/in/amal-krishnaass, call 9629237833, or email amalkrishna1184@gmail.com directly.',
  },
];
