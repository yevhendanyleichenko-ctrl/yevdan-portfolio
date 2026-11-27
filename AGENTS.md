# AGENTS.md — System Blueprint & Project Constitution

- **Project:** Yevhen Danyleichenko Automation Portfolio & Personal Brand
- **Production Domain:** `https://yevdan.com` (Cloudflare Pages)
- **n8n Instance (Untouched):** `https://n8n.yevdan.com` (Self-hosted via Cloudflare Tunnel)
- **Publishing Cadence:** 1 case study every 2–3 days.
- **Private Context:** Always read `.agents/private-rules.md` (gitignored, local-only) for NDA stopwords, Git author config, and deployment checklists before running security checks or commits.

---

## 1. Core Architecture & Infrastructure

- **Framework:** Astro 5 (Static Site Generation / Content Collections) + Tailwind CSS.
- **Hosting & DNS:** Cloudflare Pages on apex domain `yevdan.com`.
  - **DNS Isolation Rule:** Cloudflare Pages DNS binds strictly to the root domain (`yevdan.com`). The existing Cloudflare Tunnel for `n8n.yevdan.com` MUST NOT be modified or overridden.
- **Brain & Orchestrator:** Antigravity is the sole analytical engine, parser, SEO analyzer, and content generator. n8n executes zero meta-generation workflows.
- **n8n Role:**
  1. Source of production workflows (read via `n8n-mcp` tools).
  2. Receiver of leads from the website contact form (`/api/contact` Cloudflare Pages Function -> server-side `N8N_WEBHOOK_URL` -> Telegram notification).
  - *Env Variable Rule:* Never prefix secret webhook URLs with `PUBLIC_`. Keep `N8N_WEBHOOK_URL` server-side only; only `PUBLIC_TURNSTILE_SITE_KEY` is exposed to the client.
- **Version Control:** Public GitHub repository (`yevdan/portfolio`), branch `main`.
  - Git commands are prepared and executed by Antigravity **only after explicit user approval** (see Section 6).
  - **Mandatory `.gitignore` entries:** `local-archive/`, `.env`, `.agents/private-rules.md`. Never stage or commit files from these paths.

---

## 2. Language & Content Governance

- **Public Website (`yevdan.com`):** Strictly English-only (EN) for international B2B clients, founders, and technical recruiters.
- **Local Archive (`local-archive/` — gitignored):** Dual-language (EN + UA). Every project generates:
  - Public English case study: `src/content/cases/<slug>.md`
  - Local Ukrainian architectural summary: `local-archive/<slug>-ua.md`
  - Local Social Media Pack: `local-archive/social-media-pack-<slug>.md`
- **Notion Integration:** Deferred to Phase 3. No direct Notion API calls in Phases 1–2.

---

## 3. Grounded ROI Rule (Zero-Hallucination Policy)

- **Mandatory User Input:** NEVER fabricate financial savings, client team sizes, or ROI statistics (e.g., *"Saved $4,500/mo"*) without explicit context provided by Yevhen.
- If business context is missing when a workflow is submitted, explicitly ask for 3 facts before drafting:
  1. **Client / Problem context:** Who is this for and what was the manual bottleneck?
  2. **Volume & Time:** How often does it run, and how much manual time did it consume?
  3. **Core Outcome:** What is the primary business improvement (hours saved, error reduction, turnaround speed)?

---

## 4. Security & Privacy Protocol (L1–L3 Safety Matrix)

Every case study or code snippet generated from n8n MUST pass three sanitization levels before staging or committing:

- **Level 1 — Secrets & Credentials Stripping:**
  - Eradicate all API keys, Bearer tokens, passwords, and private key blocks (`sk-...`, `ghp_...`, `xoxb-...`, `n8n_api_...`).
  - Remove private server IPs and local network URLs (`192.168.*`, `10.*`, `localhost:*`).
- **Level 2 — Privacy Masking & Stopword Enforcement:**
  - **NDA Stopwords:** Cross-check all public files, diagrams, snippets, and commit messages against the blacklist in `.agents/private-rules.md`. Replace matches with generic descriptors (e.g., *"Global EdTech Platform"*, *"B2B SaaS Consultancy"*).
  - **PII Scrubbing:** Replace real customer phones, emails, and private sheet IDs with mocks (`user@example.com`, `+380500000000`).
  - **Personal PII Shield:** NEVER display Yevhen's personal phone number or personal Gmail in plaintext on the public site or in public repo files. Route all public outreach through the Turnstile-protected contact form and official LinkedIn / GitHub profiles.
- **Level 3 — Sanitized Blueprint Only:**
  - **No Raw Workflow JSON:** Never publish downloadable raw `.json` n8n exports or unredacted webhook/workflow IDs.
  - Represent architectures exclusively via Mermaid diagrams, stylized SVGs, and sanitized code snippets.

---

## 5. UI/UX & Design System Standards

- **Visual Style:** Linear / Vercel / Raycast dark engineering minimalism.
- **Theme Default:** Dark Mode by default with a persistent, non-flickering Dark/Light toggle stored in `localStorage`.
- **Modern Web Standards:** Before writing complex UI code (animations, modals, grids, interactive controls), consult modern web platform standards via `npx modern-web-guidance` to prefer native CSS/HTML features over heavy JS libraries.
- **Homepage Structure (6 Mandatory Blocks):**
  1. **Hero:** Dual CTA buttons (*"Book a Process Audit"* + *"Explore Case Studies & CV"*), live availability badge.
  2. **Tech Marquee:** 3 skill groups (Core Automation & AI, CRM/Email Ops, Engineering/Infrastructure).
  3. **What I Solve:** 3 core service cards (AI Agents, Sales RevOps, Internal Ops/HR).
  4. **Verified Case Studies:** Dynamic grid with category filter chips.
  5. **Engineering Philosophy:** Security, zero-trust sanitization, and reliability highlights.
  6. **Footer & Lead Capture:** Streamlined contact form with direct inquiry processing.

---

## 6. Review & Human-in-the-Loop (HITL) Workflow

- **Never Commit or Deploy Without Approval:** Do NOT execute `git commit`, `git push`, or `wrangler deploy` autonomously.
- **Localhost Preview:** After generating or updating content/UI, instruct the user to preview locally (`npm run dev` at `http://localhost:4321`) or present the diff/text for direct review.
- **Explicit Go-Ahead:** Only after explicit confirmation (*"Публікуй"* / *"Looks good, publish"*) run the L1–L3 security check, verify `git status` (ensuring no ignored/private files are staged), and push to GitHub.

---

## 7. SEO, GEO & Content Governance (E-E-A-T)

- **Readability:** Short paragraphs (2–4 sentences max), bullet lists, bold technical terms, and clean `H2`–`H3` hierarchy.
- **Generative Engine Optimization (GEO):** Optimize for both Google Search and AI engines (ChatGPT, Perplexity, AI Overviews) with direct, data-backed answers, explicit technical stack breakdowns, and structured context.
- **Metadata & Semantics:** Every case study and service page must include precise `<title>`, meta description, semantic HTML, and valid JSON-LD structured data.

---

## 8. Agent Skills & Routing Rules

Use the installed skills in `.agents/skills/` strictly according to the scope below. Do not mix responsibilities.

### 1. Architecture & Components (`astro`)
- **Trigger:** Creating or modifying `.astro` files, layouts, routing, `src/content/config.ts`, Content Collections, or Astro build config.
- **Scope:** Follow Astro 5 SSG, islands architecture, and TypeScript schema best practices.

### 2. UI, Styling & Layout (`frontend-design` + `npx modern-web-guidance`)
- **Trigger:** Designing new sections, cards, navigation, animations, or refactoring Tailwind CSS classes.
- **Priority Rule:**
  - `astro` governs component structure and data flow; `frontend-design` governs visual polish and typography.
  - **Section 5 (Linear / Vercel / Raycast dark minimalism) strictly overrides** any conflicting or overly experimental aesthetic suggestions from `frontend-design`.
  - Always verify complex UI patterns with `npx modern-web-guidance` before adding JS dependencies.

### 3. Deployment & Performance (`wrangler`, `web-perf`)
- **Trigger (`wrangler`):** Configuring Cloudflare Pages Functions, environment variables, headers, or redirects.
- **Trigger (`web-perf`):** Auditing Core Web Vitals, Lighthouse scores, image optimization, or bundle size.
- **Safety Guardrail:** Never execute production deployment commands autonomously; present the command and wait for approval.

### 4. Copywriting & Content Editing (`ste80-humanizer`)
- **Trigger:** Writing or editing any public-facing English copy in `src/content/` or main page text (`About`, `Hero`, `Services`).
- **Mode Selection:**
  - **`Humanize`** for case studies, insights, and landing/bio copy.
  - **`Strict STE`** for technical documentation, architecture notes, and `README.md`.
- **Accuracy Guardrail:** Run `ste80-humanizer` as the final pass before saving. Never alter verified facts or invent metrics.
