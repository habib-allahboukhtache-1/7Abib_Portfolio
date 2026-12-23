/**
 * ---------------------------------------------------------------------------
 *  SITE CONTENT
 *  Everything personal lives here. Edit this file to make the site yours.
 *
 *  Project copy is grounded in the public repositories:
 *    github.com/habib-allahboukhtache-1/locally
 *    github.com/habib-allahboukhtache-1/CodeLine
 *    github.com/habib-allahboukhtache-1/Job-Hunter
 *    github.com/habib-allahboukhtache-1/Relay
 *    github.com/habib-allahboukhtache-1/ensia-dorm-management
 *  No metrics, user counts, or unbuilt features are claimed. Interface
 *  previews across the site are hand-built illustrative studies, labelled
 *  as such — they are not screenshots.
 * ---------------------------------------------------------------------------
 */

export type TechIcon =
  | "c"
  | "cplusplus"
  | "php"
  | "python"
  | "javascript"
  | "typescript"
  | "html5"
  | "css3"
  | "react"
  | "nextdotjs"
  | "threedotjs"
  | "tailwindcss"
  | "bootstrap"
  | "nodedotjs"
  | "express"
  | "fastapi"
  | "laravel"
  | "pytorch"
  | "tensorflow"
  | "scikitlearn"
  | "huggingface"
  | "numpy"
  | "pandas"
  | "mysql"
  | "postgresql"
  | "sqlite"
  | "oracle"
  | "supabase"
  | "firebase"
  | "linux"
  | "git"
  | "githubactions"
  | "docker"
  | "kubernetes"
  | "amazonaws"
  | "microsoftazure"
  | "googlecloud"
  | "vercel"
  | "netlify"
  | "render"
  | "railway"
  | "githubpages"
  | "clerk"
  | "auth0"
  | "resend"
  | "github"
  | "gitlab"
  | "postman"
  | "replit"
  | "anthropic"
  | "openai"
  | "openrouter"
  | "replicate"
  | "ollama"
  | "googlecolab"
  | "kaggle"
  | "figma"
  | "canva"
  | "linear"
  | "n8n";

export type ArchitectureStep = { title: string; body: string };

export type Challenge = { challenge: string; response: string };

export type Project = {
  slug: string;
  name: string;
  /** Short line used on cards. */
  tagline: string;
  /** One-line description used on cards and archive. */
  summary: string;
  /** The problem the product addresses. */
  problem: string;
  /** Product overview paragraph(s). */
  overview: string;
  /** Technical architecture, in reading order. */
  architecture: ArchitectureStep[];
  /** Engineering decisions worth calling out. */
  decisions: string[];
  /** Challenges encountered and how they were handled. */
  challenges: Challenge[];
  /** Design / product notes (short). */
  notes: string[];
  /** Full stack, as documented in the repository. */
  stack: string[];
  /** Short stack shown on cards. */
  stackShort: string[];
  accent: string;
  accentSoft: string;
  links?: {
    repository?: string;
    live?: string;
  };
};

export const site = {
  name: "Habib Allah Boukhtache",
  firstName: "Habib Allah",
  logo: "HABIB.",
  role: "AI Engineering Student",
  school: "ENSIA",
  location: "Algeria",
  description:
    "AI engineering student and software developer at ENSIA, building products worth using — DataLens, Locally, CodeLine, Job Hunter, Relay.",
  email: "habib-allah.boukhtache@ensia.edu.dz",
  links: {
    github: "https://github.com/habib-allahboukhtache-1",
    linkedin: "https://www.linkedin.com/in/habib-allah-boukhtache-177278383",
  },
} as const;

export const nav = [
  { label: "Home", href: "/#home", section: "home" },
  { label: "Projects", href: "/#work", section: "work" },
  { label: "Recognition", href: "/#recognition", section: "recognition" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Contact", href: "/#contact", section: "contact" },
] as const;

export const hero = {
  meta: ["ENSIA", "AI Engineering", "Algeria"],
  headlineTop: "I build things",
  headlineBottom: "worth using.",
  identity: "AI engineering student. Software developer. Product builder.",
  intro:
    "I design and build software end to end — from local AI tooling and competitive programming platforms to products that quietly remove friction from everyday work.",
  primaryCta: { label: "Explore My Work", href: "/#work" },
  secondaryCta: { label: "About Me", href: "/#about" },
  copyright: `© ${new Date().getFullYear()}`,
};

export const projects: Project[] = [
  {
    slug: "relay",
    name: "Relay",
    tagline:
      "A distributed task processing platform — queues, workers, schedules, and workflows, with official Python and TypeScript SDKs.",
    summary:
      "Enqueue background jobs from Python or TypeScript, run workers against your queues, and follow every attempt, retry, and dead letter in a multi-tenant operations console.",
    problem:
      "Background work is where reliable products quietly break: emails that never send, reports that run twice, webhooks lost between deploys. A homegrown queue usually gets the happy path right and the crash path wrong — losing jobs when a worker dies mid-task, or duplicating them when a client retries a submission it never saw land.",
    overview:
      "Relay is a public, multi-user task processing platform. Anyone can sign up and gets an isolated workspace; a short onboarding checklist creates the first queue and API key, and the official relay-queue SDKs — published on PyPI and npm — enqueue jobs from application code. Independent worker processes claim jobs over outbound HTTP and report attempts back to the control plane, while schedules trigger work on a timetable, workflows compose multi-step jobs, and webhooks notify external systems. The Next.js console shows live operational state — queues, jobs, workers, logs, traces, analytics, alerts — sourced entirely from the same API applications use, with no sample data anywhere. Execution is at-least-once by design: idempotent submission, per-attempt records, leases, and fenced result writes protect the platform's state, and handlers are documented as needing to be idempotent.",
    architecture: [
      {
        title: "SDKs & console",
        body: "Python (relay-queue on PyPI, import relay_queue) and TypeScript (relay-queue on npm) SDKs enqueue and manage work; the Next.js console, landing page, and web documentation sit on the same API.",
      },
      {
        title: "Control plane",
        body: "A FastAPI service owns authentication (sessions plus scoped API keys), queue and job submission with idempotency keys, scheduling, workflows, and webhook delivery — with per-user workspace isolation enforced across every resource.",
      },
      {
        title: "Durable core",
        body: "PostgreSQL is the source of truth for queues, jobs, attempts, assignments, schedules, and deliveries. Redis carries only disposable wake-up hints and caching, so losing it slows notifications without ever losing a job.",
      },
      {
        title: "Workers",
        body: "Independent relay-worker processes register, claim jobs under a lease, execute registered handlers, and report results — a worker never imports code named by a payload, so an unknown task fails loudly instead of running arbitrary strings.",
      },
      {
        title: "Follow-through",
        body: "Every attempt, retry, and log line is persisted and visible in the console; exhausted jobs land in dead letters for inspection and replay, and webhooks record each delivery attempt.",
      },
    ],
    decisions: [
      "PostgreSQL as the source of truth, Redis as disposable acceleration only — authoritative execution state must survive a cache outage by construction.",
      "At-least-once, said out loud: idempotent submission keys prevent duplicate jobs on client retries, leases and fenced writes stop a dead worker's late result from corrupting state, and the docs put the idempotency obligation on handlers where it belongs.",
      "Workers execute only handlers they explicitly register. A job naming an unknown task type ends as handler_not_found — the payload never becomes code.",
      "Multi-tenancy as schema discipline: root resources carry an owner, child records scope through joins, and isolation tests assert one signed-in user can never read or mutate another's workspace.",
      "One package name on both registries — relay-queue — after finding relay and relay-sdk already taken on PyPI; the Python import name was aligned to match before the first release, when renaming was still free.",
    ],
    challenges: [
      {
        challenge:
          "Turning a single-team console into a public product means every query, page, and background loop suddenly has a tenant boundary to respect — and a missed one is a data leak.",
        response:
          "A dedicated isolation pass scoped every root resource by owner, threaded ownership through services and webhook emission, and added tests that prove cross-tenant access fails — while platform-wide loops (reaping, scheduling) stayed deliberately cross-tenant.",
      },
      {
        challenge:
          "Workers crash mid-job. Without leases, a second worker can double-execute; without fencing, the zombie worker's late result can overwrite the recovery attempt.",
        response:
          "Claimed jobs carry leases and attempts are fenced: when a lease expires the job is recovered for another worker, and stale writers cannot complete a job they no longer own.",
      },
      {
        challenge:
          "Shipping the SDKs meant fighting two registries at once: the obvious PyPI name already belonged to another company, and npm's staged publishing holds a new package in quarantine while it scans.",
        response:
          "Renamed before first publish so distribution and import names line up on both ecosystems, published under accounts with 2FA enabled, and verified clean-environment installs (pip install relay-queue, npm install relay-queue) before calling either live.",
      },
    ],
    notes: [
      "A quiet, dark operations console — density where operators need it, nothing decorative.",
      "Code-first marketing: the landing page shows the install command and a real enqueue snippet above the fold.",
      "Metrics in the product are always live API data; the overview refuses demonstration numbers.",
    ],
    stack: [
      "FastAPI (Python control plane)",
      "PostgreSQL (source of truth) · Redis (wake-up hints)",
      "Next.js 16 console, landing page & docs",
      "Python SDK — relay-queue on PyPI",
      "TypeScript SDK — relay-queue on npm",
      "Docker Compose",
      "Pytest · Playwright · Vitest",
    ],
    stackShort: ["FastAPI", "PostgreSQL + Redis", "Next.js", "Python & TypeScript SDKs"],
    accent: "#45d69b",
    accentSoft: "#12291f",
    links: {
      repository: "https://github.com/habib-allahboukhtache-1/Relay",
      live: "https://relay-habib-try.vercel.app/",
    },
  },
  {
    slug: "datalens",
    name: "DataLens",
    tagline:
      "A self-hosted data science workspace — profile, clean, model and question your data with an AI assistant that can only cite real computations.",
    summary:
      "Upload CSVs, profile them with real statistics, clean them through validated previews, train and compare ML models, and chat with a dataset-aware assistant restricted to audited read-only tools.",
    problem:
      "Most data-science demos stop at a notebook or a static dashboard: numbers are hard-coded, cleaning silently mutates files, ML metrics are unlabelled, and AI assistants happily invent statistics. DataLens starts from the opposite assumption — the engine is the source of truth: every figure comes from a real computation over the stored dataset, cleaning always produces a new derived dataset, evaluation is always held-out, and the assistant may only speak through validated backend tools.",
    overview:
      "DataLens is a full-stack, self-hosted data science workspace. Datasets are uploaded as CSV (streamed with size limits, stored under UUID names) and explored through paginated previews and a profiling engine that computes per-column statistics, data-quality indicators (missing values, duplicates, constants, high cardinality, IQR outlier candidates), exact distributions and pairwise-complete Pearson/Spearman correlations. The Cleaning Studio offers 16 validated operations, stateful validation across the pipeline, exact full-dataset preview aggregates and an atomic apply that writes a new derived dataset with provenance — the source file is never modified. The ML Laboratory trains up to six classification or regression models per experiment (scikit-learn plus optional XGBoost), fits preprocessing inside each pipeline on the training split only (leakage is proven absent by tests), and reports confusion matrices, per-class reports, paginated predictions and saved-model inference. Optional CUDA acceleration is detected at runtime and recorded per model, with CPU always available. The AI Assistant streams answers from Ollama, any OpenAI-compatible endpoint or Gemini, but every number must come from 15 validated read-only tools over the same services; it cannot run SQL, Python or touch the filesystem, and cleaning recommendations only preload operations into the studio for human review. Multi-user accounts isolate each user's datasets, experiments and conversations, backed by SQLite or PostgreSQL.",
    architecture: [
      {
        title: "Framework-free engines",
        body: "Pure-compute modules for preview, profiling (Polars + DuckDB), cleaning (16 validated operations), ML (scikit-learn/XGBoost pipelines) and compute detection return Pydantic models and know nothing about FastAPI.",
      },
      {
        title: "Services and repositories",
        body: "Thin HTTP routes delegate to services that orchestrate the engines; repositories own SQLite/PostgreSQL persistence through one compatibility adapter, with request-scoped ownership enforcing per-user isolation.",
      },
      {
        title: "Next.js workspace",
        body: "App Router frontend with TanStack Query and Apache ECharts: dataset pages, the Cleaning Studio, the ML wizard and results dashboard, compute settings/benchmarks and the streaming assistant UI.",
      },
      {
        title: "AI assistant",
        body: "A provider-neutral orchestrator (Ollama, OpenAI-compatible, Gemini) that parses tool calls defensively, re-validates them against Pydantic schemas, executes read-only DataLens tools and frames every result as untrusted data before replaying it.",
      },
      {
        title: "Accounts and storage",
        body: "Argon2id password hashing, server-side sessions (only SHA-256 token hashes stored), HttpOnly cookies, login rate limiting and CSRF origin checks; datasets, artifacts and conversations persist on disk or in PostgreSQL.",
      },
    ],
    decisions: [
      "Real statistics or nothing: the UI never computes or invents a number; the engines are the single source of truth.",
      "Nothing destructive without a new dataset: cleaning is preview-first and always produces a derived dataset with provenance.",
      "Leakage is a bug: imputers, scalers and encoders are fitted inside each model pipeline on the training split only, proven by dedicated tests.",
      "The LLM is untrusted: tool arguments are re-validated by the backend, permissions are never model-decided, and there is no SQL, Python or filesystem tool.",
      "Honest defaults: CPU works everywhere, GPU is optional, and every model records the backend that actually executed it.",
      "A pairwise-mask matrix kernel for Pearson correlation (chunked, bounded memory) instead of per-pair dataframe construction.",
      "Multi-user isolation enforced in repositories through the request context, so no route can forget an ownership check.",
    ],
    challenges: [
      {
        challenge:
          "Correlation with pairwise-complete rows is O(k²) and numerically delicate; naive per-pair frames dominated profiling time.",
        response:
          "A chunked sufficient-statistics kernel (counts, centred sums, cross-products, squares) computes the exact pairwise Pearson matrix with NumPy BLAS and the same formula on CuPy for the GPU path, validated against the naive implementation to 1e-9.",
      },
      {
        challenge:
          "GPU acceleration on Windows is constrained: RAPIDS cuDF/cuML have no Windows wheels, so the GPU claim had to stay honest.",
        response:
          "Only verified runtimes are used (CUDA-built XGBoost, CuPy with pip CUDA libraries); capabilities are probed defensively, unsupported workloads fall back to CPU with a recorded reason, and benchmarks report cases where the GPU loses.",
      },
      {
        challenge:
          "Saved models must remain usable on machines without a GPU, and predictions must survive artifact corruption gracefully.",
          response:
          "Pipelines are pinned back to CPU before serialization, artifacts live under UUID paths with atomic writes, and missing or corrupted artifacts return a clear 409 instead of crashing.",
      },
      {
        challenge:
          "LLM tool calling differs across providers, and model output cannot be trusted with application scope.",
        response:
          "A provider-neutral JSON tool protocol with one repair attempt, Pydantic validation on every argument, dataset-boundary enforcement in backend code, and prompt-injection framing of all tool output on every replay.",
      },
    ],
    notes: [
      "454 backend tests (including 7 against a real PostgreSQL 16 server) and 36 frontend Vitest tests; the suite covers leakage proofs, every algorithm, auth and multi-user isolation, the full assistant stack, compute detection and a complete end-to-end journey with restart persistence.",
      "Browser end-to-end QA (headless Chrome over CDP) with a real local Ollama model: setup, registration, streaming answers, tool activity, cleaning hand-off and responsive layouts.",
      "Docker Compose deployment with a persistent data volume, readiness health checks, verified backup/restore archives and GitHub Actions CI.",
      "Optional CUDA acceleration with measured benchmarks, and MIT licensed.",
    ],
    stack: [
      "Next.js 15 (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "TanStack Query",
      "Apache ECharts",
      "FastAPI",
      "Python 3.13",
      "Pydantic v2",
      "Polars",
      "DuckDB",
      "scikit-learn",
      "XGBoost",
      "NumPy",
      "Joblib",
      "httpx",
      "Argon2id (argon2-cffi)",
      "SQLite",
      "PostgreSQL",
      "Docker Compose",
      "Caddy",
      "GitHub Actions",
      "Ollama / OpenAI-compatible / Google Gemini",
      "pytest · Vitest",
    ],
    stackShort: ["Next.js", "FastAPI", "Polars + scikit-learn", "SQLite / PostgreSQL"],
    accent: "#7c74f5",
    accentSoft: "#2a2745",
    links: {
      repository: "https://github.com/habib-allahboukhtache-1/DataLens",
      live: "https://dataworkbench-frontend.onrender.com",
    },
  },
  {
    slug: "locally",
    name: "Locally",
    tagline:
      "A privacy-first local AI workspace — streaming chat and an agentic IDE on your own hardware.",
    summary:
      "A local-first AI environment: streaming chat and an agentic IDE that run entirely on your machine, with no cloud calls or API keys required.",
    problem:
      "Most AI tooling sends your code, prompts, and project context to someone else's server. Locally starts from the opposite assumption: the model, the workspace, and the files should live on the same machine, under your control — with no API key and no telemetry between you and the work.",
    overview:
      "Locally connects to your local LLM runtimes — Ollama, LM Studio, llama.cpp, GPT4All, text-generation-webui, or any OpenAI-compatible local endpoint — and gives you two integrated workspaces behind one shared core. Locally Chat offers fast streaming conversations with collapsible reasoning blocks, live tokens-per-second and time-to-first-token telemetry, a context usage meter, message branching on edit, model switching, a command palette, and local SQLite history. Locally IDE is an agentic code workspace for any local folder: a Monaco editor with real TypeScript and ESLint diagnostics, an integrated terminal, auto-detected live app preview, task cards, diff review, and one-click checkpoints before the agent touches anything.",
    architecture: [
      {
        title: "Browser workspace",
        body: "Home, Chat (/chat), IDE (/ide), and Models (/models) in a Next.js App Router interface — one shared core behind both workspaces.",
      },
      {
        title: "Local API boundary",
        body: "Next.js API routes bound to 127.0.0.1. Provider adapters talk to whatever local runtime you run; there is no hosted inference layer in between.",
      },
      {
        title: "Persistence",
        body: "Prisma ORM over a local SQLite database holding conversations, workspaces, tasks, and checkpoints.",
      },
      {
        title: "Agent runner",
        body: "Native tool calling (list, read, search, edit, create, delete, run_command, open_preview) over sandboxed file tools, with diagnostics and checkpoint / undo around every task.",
      },
      {
        title: "IDE sidecar",
        body: "A small local server (127.0.0.1) providing the node-pty terminal behind xterm.js and the preview manager that detects dev servers and polls for readiness.",
      },
    ],
    decisions: [
      "Everything binds to 127.0.0.1, guarded by a session token and Origin / Host checks — a local tool should not become a local network service by accident.",
      "File tools are symlink-jailed to the chosen workspace, and every mutating command passes through an explicit approval card before it runs.",
      "Work happens in checkpoints: the agent snapshots the workspace before a task, so a bad edit is one click from undone.",
      "Provider adapters instead of opinions — Ollama, LM Studio, llama.cpp and other OpenAI-compatible endpoints are discovered and verified, not hard-coded.",
      "The editor is Monaco with real `tsc --noEmit` and ESLint diagnostics surfaced in a Problems panel, because an agent you cannot verify is a liability.",
    ],
    challenges: [
      {
        challenge:
          "Local runtimes are heterogeneous — different endpoints, capabilities, and failure modes. The Models page has to discover what is actually installed and report size, quantization, context length, and tool-calling support honestly.",
        response:
          "Auto-discovery with capability checks and a verify step per provider, so the UI only offers what the running runtime can actually do.",
      },
      {
        challenge:
          "Streaming a local model feels dead without feedback. Users need to know whether the machine is thinking, how fast, and how much context remains.",
        response:
          "Live telemetry in the interface: tokens per second, time to first token, elapsed time, and a context-window usage meter, alongside collapsible reasoning blocks.",
      },
      {
        challenge:
          "An agent that edits files and runs commands is powerful precisely where it is dangerous. Safety cannot be a settings page afterthought.",
        response:
          "Approval cards for commands, jailed file tools, pre-task checkpoints with one-click undo, and diff review before changes land.",
      },
      {
        challenge:
          "A browser IDE needs a real terminal and a real preview server — neither exists in a plain Next.js process.",
        response:
          "A dedicated IDE sidecar on 127.0.0.1 handles the PTY WebSocket terminal and preview detection (Next.js, Vite, static, custom servers) with readiness polling and error capture.",
      },
    ],
    notes: [
      "A quiet, editor-like workspace rather than a chat-bubble interface.",
      "Local models treated as a first-class part of the toolchain.",
      "Interface states designed around latency, context, and control.",
    ],
    stack: [
      "Next.js 16 (App Router)",
      "TypeScript",
      "Tailwind CSS v4",
      "Motion",
      "Prisma ORM",
      "SQLite",
      "Monaco Editor",
      "xterm.js + node-pty",
      "Local LLM runtimes (Ollama & OpenAI-compatible)",
      "Vitest · Playwright",
    ],
    stackShort: ["Next.js", "TypeScript", "Prisma + SQLite", "Local LLMs"],
    accent: "#8b7cf6",
    accentSoft: "#2a2545",
    links: {
      repository: "https://github.com/habib-allahboukhtache-1/locally",
    },
  },
  {
    slug: "codeline",
    name: "CodeLine",
    tagline:
      "A competitive programming platform with a hardened, multi-language Docker judge.",
    summary:
      "Explore problems on a constellation map, write in a Monaco workbench, and submit to a judge that runs untrusted code in isolated Docker sandboxes.",
    problem:
      "An online judge has to execute code it cannot trust, then tell the author exactly what happened — quickly and readably. Doing that safely means the execution environment, the database permissions, and the feedback loop all have to be designed together, not bolted on.",
    overview:
      "CodeLine is a full-stack competitive programming platform. Problems are mapped across topic constellations you can rotate and explore; solutions are written in a Monaco-powered workbench with persistent drafts and streamed verdicts; timed contests run with live standings. Submissions in Python 3, C++ (GCC 12), Java (JDK 21), and JavaScript (Node 20) execute per test case in hardened Docker containers. The platform runs on a zero-dollar stack: Vercel for the web app, Supabase for Postgres, Auth and Realtime, and GitHub Actions as the on-demand judge runner.",
    architecture: [
      {
        title: "Browser workbench",
        body: "Next.js 16 App Router frontend with the Monaco editor. Submissions enter the queue as QUEUED; verdicts stream back over Supabase Realtime.",
      },
      {
        title: "Submission queue",
        body: "Postgres holds problems, submissions, and standings behind Row-Level Security. A POST to /api/judge dispatches via repository_dispatch.",
      },
      {
        title: "Judge worker",
        body: "A Node.js + TypeScript worker (locally or in GitHub Actions) claims submissions over RPC, compiles, and executes each test case in its own container.",
      },
      {
        title: "Hardened sandboxes",
        body: "Per-language Docker images: --network=none, read-only root filesystem, bounded /tmp, memory bound to its swap limit, one CPU, a PID limit, all capabilities dropped, non-root sandbox user.",
      },
      {
        title: "Verdicts & standings",
        body: "AC / WA / TLE / MLE / CE / RE results and contest standings are written back to Postgres and pushed to browsers in real time.",
      },
    ],
    decisions: [
      "Zero network in the sandbox (--network=none) and a read-only root filesystem — submitted code gets compute, nothing else.",
      "Resource limits as security controls: --memory matched to --memory-swap (no swap escape), --cpus=1, --pids-limit=64 against fork bombs, a 64 KB output cap, all capabilities dropped, no-new-privileges, and an external wall-clock kill.",
      "Row-Level Security across the Postgres tables, so hidden test cases stay hidden, roles cannot be escalated from the client, and standings cannot be spoofed by editing a row.",
      "Database-first queue discipline: a cooldown and a cap on active jobs per user keep one client from flooding the judge.",
      "GitHub Actions in drain mode as the judge fleet — a $0, always-available worker instead of a server that must be babysat.",
    ],
    challenges: [
      {
        challenge:
          "Untrusted code is the product's input. A single escape — network access, a fork bomb, a runaway output stream — turns a judge into an incident.",
        response:
          "Defense in depth per container (network off, read-only rootfs, bounded /tmp, CPU/memory/PID limits, dropped capabilities, non-root user, output cap, external timeout), exercised by a 21-case fixture suite covering AC, WA, TLE, MLE, CE, RE, output floods, fork bombs, and network isolation across all four languages.",
      },
      {
        challenge:
          "Verdict latency kills flow. Waiting on a page reload to learn a submission failed is the difference between a tool and a chore.",
        response:
          "Verdicts and standings stream to the browser over Supabase Realtime, so results land in the workbench as they are decided.",
      },
      {
        challenge:
          "Running a judge 24/7 usually means paying for idle servers.",
        response:
          "The worker runs on demand: /api/judge dispatches a GitHub Actions run that claims queued work, executes it, and exits — zero dollars a month.",
      },
    ],
    notes: [
      "An editor surface that stays out of the way.",
      "Judge feedback designed to be read, not decoded.",
      "Security treated as part of the product, not the plumbing.",
    ],
    stack: [
      "Next.js 16 (App Router)",
      "TypeScript",
      "Supabase (Postgres, Auth, Realtime, RLS)",
      "Docker sandboxes (Python 3 · C++ GCC 12 · Java JDK 21 · Node 20)",
      "GitHub Actions judge runner",
      "Monaco Editor",
    ],
    stackShort: ["Next.js", "TypeScript", "Supabase Postgres", "Docker"],
    accent: "#78a9ff",
    accentSoft: "#152238",
    links: {
      repository: "https://github.com/habib-allahboukhtache-1/CodeLine",
      live: "https://code-line-gamma.vercel.app",
    },
  },
  {
    slug: "job-hunter",
    name: "Job Hunter",
    tagline: "Automated job & internship discovery — collect, dedupe, score, deliver.",
    summary:
      "A pipeline that collects roles from APIs, RSS, and Hacker News every six hours, scores them against your profile, and emails you only the matches worth opening.",
    problem:
      "Job hunting across fifteen boards means refreshing the same broken search over and over, then losing track of what you applied to. Job Hunter inverts the flow: the machine does the refreshing, deduplication, and first-pass ranking — you do the deciding.",
    overview:
      "Job Hunter is a full-stack automated discovery platform. Every six hours — or on demand with Scan Now — its backend collects real listings from JSON APIs, RSS feeds, and Hacker News, normalizes them into one schema, and extracts technologies from the text. Duplicate postings of the same role across boards are merged by fuzzy matching on title and company, keeping every source URL. Each opportunity is then scored 0–100% against your profile with configurable weights for technologies, keywords, location, and experience level. Matches land in a dashboard where every role moves through Found → Saved → Applied → Interview → Rejected / Accepted, and top un-notified matches are compiled into an emailed digest — each job emailed once, never twice.",
    architecture: [
      {
        title: "Collection",
        body: "Pluggable collectors for JSON APIs, RSS feeds, and Hacker News pull raw listings into one pipeline on a six-hour schedule (node-cron) or on demand.",
      },
      {
        title: "Normalization",
        body: "Listings are mapped into a unified schema and run through a technology / keyword extractor, so unlike boards become comparable records.",
      },
      {
        title: "Deduplication",
        body: "Normalized titles and companies are fuzzy-matched (string-similarity) to merge the same role posted on several boards — source URLs are preserved, not discarded.",
      },
      {
        title: "Ranking",
        body: "A weighted, configurable scorer (technologies, keywords, location, experience) assigns each job a 0–100% match per user profile, with instant re-matching when a profile is saved.",
      },
      {
        title: "Storage & delivery",
        body: "Supabase Postgres via Prisma, protected by Row-Level Security and JWT checks in Express. Top matches go out as Resend email digests; the React dashboard reads the same ranked data.",
      },
    ],
    decisions: [
      "Deduplicate before ranking, and keep every source URL — a merged record should lose noise, not provenance.",
      "Scoring weights live in one config file, so what \"match\" means is explicit and tunable rather than buried in query code.",
      "Email digests record a DigestRun, so the same job is never emailed twice — notification fatigue is a product bug.",
      "Row-Level Security at the database layer isolates each user's pipeline, with JWT verification in Express in front of it.",
      "Engineered to run on a $0 free-tier stack — the pipeline is ordinary Node, Postgres, and cron, deliberately boring where it counts.",
    ],
    challenges: [
      {
        challenge:
          "The same role appears on five boards with five titles. Naive matching either floods the dashboard with duplicates or merges genuinely different jobs.",
        response:
          "Fuzzy matching on normalized title + company with link preservation, covered by unit tests for the dedup, filter, and ranking logic plus a pipeline integration test.",
      },
      {
        challenge:
          "A user-defined match is only useful if it reacts immediately — saving a profile shouldn't wait for the next six-hour run.",
        response:
          "Profile saves trigger instant matching against the existing Postgres pool, and Scan Now (rate-limited) runs the full pipeline on demand.",
      },
      {
        challenge:
          "An automated emailer that repeats itself trains users to ignore it.",
        response:
          "Only un-notified matches are compiled into each digest, and every run is recorded — one job, one email.",
      },
    ],
    notes: [
      "A search-first layout with filters that stay legible.",
      "Application stages that are easy to scan at a glance.",
      "Less noise, more signal in the daily hunt.",
    ],
    stack: [
      "React 19 + Vite 8",
      "Tailwind CSS v4",
      "TanStack React Query",
      "Node.js + Express 5",
      "Prisma 5",
      "Supabase Postgres (Auth + RLS)",
      "Resend (email digests)",
      "node-cron · rss-parser · string-similarity",
      "Jest",
    ],
    stackShort: ["React", "Vite", "Express", "Prisma + Supabase"],
    accent: "#d8b273",
    accentSoft: "#332817",
    links: {
      repository: "https://github.com/habib-allahboukhtache-1/Job-Hunter",
      live: "https://job-hunter-psi-three.vercel.app/",
    },
  },
];

/**
 * Additional build shown in the archive. Not a featured case study —
 * kept brief and linked to its repository.
 */
export const alsoBuilt = {
  name: "ENSIA Dormitory Management",
  tagline: "A C++17 / Qt desktop system for dormitory allocation and restaurant menus.",
  summary:
    "A four-layer C++ desktop application — domain, application, infrastructure, presentation — with JSON persistence and corruption recovery, built as an OOP capstone at ENSIA.",
  stack: ["C++17", "Qt 6", "CMake", "JSON persistence"],
  links: {
    repository:
      "https://github.com/habib-allahboukhtache-1/ensia-dorm-management",
  },
} as const;

export const recognition = {
  label: "Recognition",
  headingTop: "Ideathon",
  headingAccent: "winner.",
  title: "First-place team winner — KOLAG",
  project: "KOLAG",
  date: "December 2026",
  edition: "Ideathon — first place",
  organizer:
    "Open Source Club — University of Algiers 1, with BrainerX (BrainerXtour program)",
  body: [
    "Our team set out to solve a university-related problem: students lose time and information moving between scattered services, notices, and paperwork. KOLAG is our proposed answer — a single place where campus life is organized for students instead of discovered by accident.",
    "Over the ideathon we identified the problem, shaped the solution, built the presentation, and pitched it to the jury. The team took first place.",
    "We are now exploring whether KOLAG can grow further through the ENSIA incubator. That door is open, not yet walked through — this page will say so plainly until it changes.",
  ],
  milestones: [
    { term: "Problem", detail: "A university-related problem, identified with students in mind" },
    { term: "Work", detail: "Solution design, presentation, and pitch — as a team" },
    { term: "Result", detail: "First place, December 2026" },
    { term: "Next", detail: "Exploring development through the ENSIA incubator" },
  ],
  link: { label: "Read the KOLAG page", href: "/kolag" },
  /**
   * EVENT PHOTOGRAPHS — drop the team / pitch photos at these paths:
   *   public/images/kolag-pitch.jpg   (presentation moment)
   *   public/images/kolag-team.jpg    (team / award moment)
   * Until they exist, the section shows an elegant placeholder frame.
   */
  photos: [
    { src: "/images/kolag-pitch.jpg", alt: "The KOLAG team presenting at the ideathon" },
    { src: "/images/kolag-team.jpg", alt: "The KOLAG team at the ideathon" },
  ],
} as const;

export const kolag = {
  eyebrow: "December 2026 — Ideathon, first place",
  name: "KOLAG",
  tagline:
    "A proposed answer to a real campus problem — and a first-place ideathon pitch on how students could finally find university life in one place.",
  intro:
    "KOLAG began the way useful things do: with a problem students actually have. Information about university life — notices, opportunities, paperwork, places — is scattered across channels that were never designed to be found. Our team defined that problem, designed a response, and pitched it. The jury awarded the team first place at the December 2026 ideathon.",
  sections: [
    {
      title: "The problem",
      body: "A university-related problem, identified by our team: students lose time — and miss opportunities — because campus information lives in fragments. Nothing below this line is a claim about a launched product; KOLAG at this stage is a designed proposal, presented and defended in the room.",
    },
    {
      title: "The proposal",
      body: "KOLAG brings the essentials of student life into one organized place, so finding something depends on searching once rather than asking around. The concept was developed as a full product story — problem, solution, and presentation — ready to be built, not yet built.",
    },
    {
      title: "The pitch",
      body: "We prepared a presentation and pitched it live. The team took first place in the December 2026 ideathon, organized by the Open Source Club of the University of Algiers 1 in partnership with BrainerX, through its BrainerXtour program.",
    },
    {
      title: "What comes next",
      body: "We are exploring the possibility of developing KOLAG further through the ENSIA incubator. Exploring is the honest word: no incubation agreement has been claimed here, and none will be until there is one signed.",
    },
  ],
  facts: [
    { term: "Project", detail: "KOLAG" },
    { term: "Achievement", detail: "First-place team winner" },
    { term: "When", detail: "December 2026" },
    {
      term: "Organizer",
      detail:
        "Open Source Club — University of Algiers 1, with BrainerX (BrainerXtour)",
    },
    { term: "Status", detail: "Concept & pitch — ENSIA incubator being explored" },
  ],
} as const;

export const about = {
  label: "About me",
  headingTop: "An ENSIA student",
  headingMiddle: "with a passion for",
  headingAccent: "AI",
  headingBottom: "and software engineering.",
  lead: "I'm Habib Allah Boukhtache, a second-year Artificial Intelligence Engineering student at ENSIA.",
  body: [
    "I like building software, exploring how AI systems work, and learning the craft of making interfaces that feel considered rather than assembled.",
    "Most of what I know comes from building: a local-first AI workspace, an online judge, an automated job-discovery pipeline, and a C++ desktop system — projects that each taught me something a lecture alone would not have.",
  ],
  longBody: [
    "I study Artificial Intelligence Engineering at ENSIA in Algeria, and I spend a disproportionate amount of my time building things outside the curriculum. Locally taught me how local inference and agentic tooling fit together. CodeLine taught me that executing untrusted code is a security problem first and a feature second. Job Hunter taught me that automation is only useful when it decides what not to show you. A C++ dormitory system taught me how much discipline a layered architecture buys you when the code gets real.",
    "Interested in software engineering, artificial intelligence, and useful digital products — I am, in that order and all at once. The goal is not to add more. It is to make what remains feel inevitable.",
  ],
  link: { label: "Know more about me", href: "/about" },
  /**
   * PORTRAIT — replace this file with your photograph:
   *   public/images/portrait.jpg
   * The arch component crops it naturally (object-cover, top-weighted).
   */
  image: "/images/portrait.jpg",
  imageAlt: "Portrait of Habib Allah Boukhtache",
};

export type SkillGroup = {
  label: string;
  items: { name: string; icon: TechIcon }[];
};

/**
 * Skills shown with their icons. Only technologies with a real,
 * recognisable icon appear here — concepts without one (e.g. deep
 * learning, RAG, prompt engineering) are deliberately not listed
 * as icon skills, and neither are technologies with no available
 * glyph (Groq, SendGrid, GitHub Codespaces).
 */
export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    items: [
      { name: "C", icon: "c" },
      { name: "C++", icon: "cplusplus" },
      { name: "PHP", icon: "php" },
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    label: "Frontend development",
    items: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "Three.js", icon: "threedotjs" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Bootstrap", icon: "bootstrap" },
    ],
  },
  {
    label: "Backend development",
    items: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express", icon: "express" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Laravel", icon: "laravel" },
    ],
  },
  {
    label: "AI / ML",
    items: [
      { name: "PyTorch", icon: "pytorch" },
      { name: "TensorFlow", icon: "tensorflow" },
      { name: "scikit-learn", icon: "scikitlearn" },
      { name: "Hugging Face", icon: "huggingface" },
    ],
  },
  {
    label: "Data science",
    items: [
      { name: "NumPy", icon: "numpy" },
      { name: "pandas", icon: "pandas" },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "SQLite", icon: "sqlite" },
      { name: "Oracle Database", icon: "oracle" },
      { name: "Supabase", icon: "supabase" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "Linux", icon: "linux" },
      { name: "Git", icon: "git" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Docker", icon: "docker" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "AWS", icon: "amazonaws" },
      { name: "Microsoft Azure", icon: "microsoftazure" },
      { name: "Google Cloud", icon: "googlecloud" },
    ],
  },
  {
    label: "Hosting & deployment",
    items: [
      { name: "Vercel", icon: "vercel" },
      { name: "Netlify", icon: "netlify" },
      { name: "Render", icon: "render" },
      { name: "Railway", icon: "railway" },
      { name: "GitHub Pages", icon: "githubpages" },
    ],
  },
];

/**
 * Platforms and everyday tools, grouped by job. Icon chips only —
 * shown separately from the core skills above so the grid stays
 * readable. (Supabase / Firebase also provide auth; they are
 * listed once, under Databases.)
 */
export const platformGroups: SkillGroup[] = [
  {
    label: "Authentication",
    items: [
      { name: "Clerk", icon: "clerk" },
      { name: "Auth0", icon: "auth0" },
    ],
  },
  {
    label: "Email & notifications",
    items: [{ name: "Resend", icon: "resend" }],
  },
  {
    label: "APIs & development",
    items: [
      { name: "GitHub", icon: "github" },
      { name: "GitLab", icon: "gitlab" },
      { name: "Postman", icon: "postman" },
      { name: "Replit", icon: "replit" },
    ],
  },
  {
    label: "AI platforms",
    items: [
      { name: "Claude", icon: "anthropic" },
      { name: "OpenAI", icon: "openai" },
      { name: "OpenRouter", icon: "openrouter" },
      { name: "Replicate", icon: "replicate" },
      { name: "Ollama", icon: "ollama" },
      { name: "Google Colab", icon: "googlecolab" },
      { name: "Kaggle", icon: "kaggle" },
    ],
  },
  {
    label: "Design & project management",
    items: [
      { name: "Figma", icon: "figma" },
      { name: "Canva", icon: "canva" },
      { name: "Linear", icon: "linear" },
    ],
  },
  {
    label: "Automation",
    items: [{ name: "n8n", icon: "n8n" }],
  },
];

export const approach = [
  {
    index: "01",
    title: "Understand",
    body: "Understand the problem before choosing a technology. Most wrong turns in software are made in the first hour, before a line of code exists.",
  },
  {
    index: "02",
    title: "Architect",
    body: "Design clear systems with thoughtful boundaries and decisions — layers that keep concerns separate, so change stays local and cheap.",
  },
  {
    index: "03",
    title: "Build",
    body: "Turn ideas into usable, reliable products. Working is the baseline; finished is the standard — edge cases, empty states, and errors included.",
  },
  {
    index: "04",
    title: "Improve",
    body: "Iterate, test, learn, and refine. The second version is where the understanding from the first one pays off.",
  },
];

export const journey = [
  {
    period: "2025",
    title: "Joined ENSIA",
    body: "Began studying Artificial Intelligence Engineering at ENSIA, Algeria.",
  },
  {
    period: "2026",
    title: "Built in public",
    body: "Independent software projects across AI and software development — DataLens, Locally, CodeLine, Job Hunter, and Relay among them.",
  },
  {
    period: "Dec 2026",
    title: "Ideathon winner",
    body: "First place with the KOLAG team; now exploring the ENSIA incubator.",
  },
  {
    period: "Present",
    title: "Still building",
    body: "Continuing to explore software engineering, AI, and product development — one shipped thing at a time.",
  },
];

export const principles = [
  {
    index: "01",
    title: "Clarity over decoration",
    body: "Every element should earn its place. Hierarchy, spacing, and type do the heavy lifting before anything else is added.",
  },
  {
    index: "02",
    title: "Build to understand",
    body: "I learn by making things — small tools, full-stack products, and experiments that turn an idea into something testable.",
  },
  {
    index: "03",
    title: "Details are the product",
    body: "The difference between working and worth using lives in the edges: transitions, empty states, and the way a page responds.",
  },
];

export const contact = {
  label: "Contact",
  headingTop: "Let's build",
  headingAccent: "something",
  headingBottom: "worth using.",
  body: "I'm always open to a good conversation about software, AI, or an idea you're working on. The fastest way to reach me is a direct message.",
};
