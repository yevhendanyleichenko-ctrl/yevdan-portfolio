# AGENTS.md — System Blueprint & Project Constitution

> **Project:** Yevhen Danyleichenko Automation Portfolio & Personal Brand  
> **Production Domain:** `https://yevdan.com` (Cloudflare Pages)  
> **n8n Instance (Untouched):** `https://n8n.yevdan.com` (Self-hosted on Linux VPS via Cloudflare Tunnel)  
> **Cadence:** 1 case study every 2–3 days.

---
- **Modern Web Standards:** Перед написанням складного UI-коду (анімації, модальні вікна, сітки) агент зобов'язаний звірятися з сучасними веб-стандартами (через CLI `npx modern-web-guidance`), уникаючи застарілих бібліотек та важкого JS.

## 1. Core Architecture & Infrastructure

- **Framework:** Astro 5 (Static Site Generation / Content Collections) + Tailwind CSS.
- **Hosting & DNS:** Cloudflare Pages on apex domain `yevdan.com`.
  - *DNS Isolation Rule:* Cloudflare Pages DNS binds strictly to the root domain (`yevdan.com`). The existing Cloudflare Tunnel for `n8n.yevdan.com` MUST NOT be modified or overridden.
- **Brain & Orchestrator:** Antigravity AI Studio is the sole analytical engine, parser, SEO analyzer, and content generator. n8n executes zero meta-generation workflows.
- **n8n Role:**
  1. Source of production workflows (read via MCP tools `n8n-mcp`).
  2. Receiver of leads from the website contact form (`/api/contact` Cloudflare Pages Function -> internal webhook -> Telegram notification).
- **Version Control:** Public GitHub repository (`yevdan/portfolio`). Commits are executed on branch `main` using author email `yevhendanyleichenko@gmail.com` to maintain the green contribution graph. All git commands are managed autonomously by Antigravity.

---

## 2. Language & Internationalization Governance

- **Public Website (`yevdan.com`):** Strictly **English-only (EN)**. High-ticket international B2B clients, founders, and technical recruiters evaluate the public showcase.
- **Local Archive (`/local-archive/`):** Strictly **Dual-language (EN + UA)**. Every project must generate:
  - An English case study in `src/content/cases/<slug>.md`.
  - A Ukrainian architectural summary in `local-archive/<slug>-ua.md`.
  - A comprehensive Social Media Pack in `local-archive/social-media-pack-<slug>.md`.
- **Notion Integration:** Deferred to Phase 3. No direct Notion API calls on Phase 1/2.

---

## 3. Grounded ROI Rule (Zero-Hallucination Policy)

- **Mandatory User Input:** The agent MUST NEVER fabricate financial savings, client team sizes, or ROI statistics (e.g. "Saved $4,500/mo") without explicit context provided by Yevhen.
- If the user does not provide business context upon submitting a workflow, the agent MUST explicitly ask for 3 facts:
  1. *Client/Problem context:* Who is this for and what was the manual bottleneck?
  2. *Volume & Time:* How often does it run, and how much time did manual operations consume before?
  3. *Core Outcome:* What is the primary business improvement (hours saved, error reduction, instant turnaround)?

---

## 4. Security & Privacy Protocol (L1–L3 Safety Matrix)

Every case study generated from n8n MUST pass through three levels of sanitization before being staged or committed to Git:

### Level 1: Secrets & Credentials Stripping
- Complete eradication of API keys, Bearer tokens, passwords, and private key blocks (`sk-...`, `ghp_...`, `xoxb-...`, `n8n_api_...`).
- Removal of private VPS IP addresses and local internal network URLs (`http://192.168.*`, `http://10.*`, `localhost:*`).

### Level 2: Privacy Masking & Stopword Enforcement
- **NDA Stopwords Blacklist:** `Skald`, `MAASC`, `YevdanTest`. These names MUST NEVER appear in any public file, diagram, code snippet, or commit message. Replace with generic client descriptors (e.g. "Global EdTech Platform", "Retail Chain", "B2B SaaS Consultancy").
- **PII Scrubbing:** Replace all real customer phone numbers, personal email addresses, and private sheet IDs with standard mocks (`user@example.com`, `+380500000000`).
- **Anti-Scraping & Personal PII Shield:** NEVER display Yevhen's personal phone number or personal Gmail address in raw plaintext on the public website. All public outreach is strictly routed through the Turnstile-protected contact form (forwarding to n8n Webhook -> Telegram) and official LinkedIn / GitHub profiles.

### Level 3: Architecture & Sanitized Blueprint Only
- **BAN ON RAW WORKFLOW JSON:** Never publish downloadable raw `.json` workflow exports or unredacted webhook endpoint IDs to the public repo.
- Visual representation is exclusively provided via **Mermaid diagrams**, stylized SVG architectures, and sanitized code snippets demonstrating defense techniques (e.g. Prompt Injection filters, Formula Injection escaping).

---

## 5. UI/UX & Design System Standards

- **Visual Style:** Linear / Vercel / Raycast dark engineering minimalism.
- **Theme Default:** **Dark Mode by default** with a persistent, non-flickering Dark/Light toggle stored in `localStorage`.
- **Homepage Structure (6 Mandatory Blocks):**
  1. *Hero:* Dual CTA buttons ("Book a Process Audit" for clients + "Explore Case Studies & CV" for recruiters), live availability badge.
  2. *Tech Marquee:* 3 skill groups (Core Automation & AI, CRM/Email Ops, Engineering/Infrastructure).
  3. *What I Solve:* 3 core service cards (AI Agents, Sales RevOps, Internal Ops/HR).
  4. *Verified Case Studies:* Dynamic grid with category filter chips.
  5. *Engineering Philosophy:* Security, zero-trust sanitization, and reliability highlights.
  6. *Footer & Lead Capture:* Turnstile-protected contact form with live webhook transparency badge.

---



## 6. Review & Human-in-the-Loop (HITL) Workflow

- **Never Commit Without Approval:** The agent MUST NOT execute `git commit` or `git push` immediately after generating a case study.
- **Localhost Preview:** The agent must inform the user how to preview the site locally (`npm run dev` at `http://localhost:4321`) or display the generated text for direct review.
- **Explicit Go-Ahead:** Only upon receiving explicit confirmation ("Публікуй" / "Looks good, publish") does the agent run the pre-commit security shield and push to GitHub.

---

## 7. SEO, GEO & Content Governance (E-E-A-T Standards)

- **Target Audience:** International B2B founders, technical recruiters, and engineering leads. Language is strictly **English-only** for public pages (`yevdan.com`).
- **Structure & Readability:** 
  - Keep paragraphs short (2–4 sentences max) for high scannability.
  - Use bullet points, bold key technical terms, and structure content with clear H2-H3 hierarchies.
- **Generative Engine Optimization (GEO):** Ensure content is optimized not only for traditional search engines (Google) but also for AI Overviews and LLMs (ChatGPT, Perplexity) by providing direct, data-backed answers, clear technical breakdowns, and structured context.
- **Schema & Metadata:** Every case study or service page must include precise meta titles, descriptions, and semantic HTML structure.