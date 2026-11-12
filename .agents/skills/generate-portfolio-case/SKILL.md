---
name: generate-portfolio-case
description: Generates a production-grade, sanitized portfolio case study for yevdan.com from an n8n workflow or AI project, including dual-language archives and a 5-platform social media pack.
---

# Skill: Generate Portfolio Case Study

Use this skill whenever Yevhen asks to turn an n8n workflow or custom agent into a portfolio case study for `yevdan.com`.

---

## Step 1: Ingest Context & Enforce Grounded ROI

1. Check if the user provided business context alongside the workflow name/tag.
2. **Strict Rule:** If context is missing, **DO NOT invent financial metrics or client details**. Immediately ask the user for 3 facts:
   - **Client/Industry Context:** Who was this built for, and what manual bottleneck existed?
   - **Volume & Time Consumed:** How many times per day/week did it run, and how many hours were lost?
   - **Measurable Result:** What is the actual verified business win (e.g. "12 hrs/week saved", "under 45s response time", "0 lost leads")?
3. Calculate ROI strictly by scaling the user's provided numbers.

---

## Step 2: Extract Workflow via MCP & L1–L3 Sanitization

1. Call `get_workflow_details(workflowId=..., detailLevel="full")` from `n8n-mcp`.
2. Inspect nodes, connections, error triggers, and code logic.
3. If multiple workflows belong to the same project (e.g. Barbershop with 4 sub-workflows), fetch all sub-workflows and synthesize their connections into a unified pipeline.
4. **Execute 3-Level Security Audit (L1–L3):**
   - **L1 (Secrets):** Strip all `credentials`, API keys (`sk-...`, `ghp_...`), webhook hashes, and internal IP addresses.
   - **L2 (Privacy & NDA):** Replace NDA stopwords (`Skald`, `MAASC`, `YevdanTest`) and real client emails/phones with generic mocks.
   - **L3 (Sanitized Blueprint):** Never output raw `.json` files for download. Represent architecture exclusively through **Mermaid diagrams** and clean technical explanations.

---

## Step 3: AI SEO Keyword Analysis & Case Generation

1. Perform **Keyword Mapping** across 4 categories:
   - **Tech & Integration:** e.g. `"n8n Slack interactive buttons"`, `"GitHub REST API enrichment"`, `"OpenAI structured output parser"`.
   - **Business Intent:** e.g. `"automated candidate screening system"`, `"AI recruitment workflow"`, `"reduce time-to-hire"`.
   - **Role & Authority:** e.g. `"AI Workflow Architect"`, `"n8n Automation Engineer"`.
   - **Long-tail Questions:** 2–3 questions formatted for AI search and Google Snippets.
2. Generate the case study in `src/content/cases/<slug>.md` matching the strict Astro schema:
   ```yaml
   ---
   title: "..."
   seoTitle: "..."
   metaDescription: "..."
   category: "internal-ops" # internal-ops | ai-agents | voice-ai | crm-revops
   categoryLabel: "..."
   date: "YYYY-MM-DD"
   clientContext: "..."
   impactMetrics:
     - label: "..."
       value: "..."
   techStack:
     - "n8n (Self-hosted)"
     - "..."
   keywords: ["..."]
   featured: true
   faq:
     - question: "..."
       answer: "..."
   ---
   ```
3. Structure the Markdown article with:
   - **The Challenge / Bottleneck**
   - **Solution Architecture (Mermaid flowchart)**
   - **Key Engineering Highlights** (e.g. Prompt Injection Defense, Deduplication, Error Handling)
   - **Business Impact & Grounded ROI**
   - **Mini-FAQ (Schema.org compliant)**

---

## Step 4: Dual-Language Archive & Social Media Pack

1. **Ukrainian Knowledge Base Archive:** Write `local-archive/<slug>-ua.md` containing the full technical breakdown in Ukrainian.
2. **Social Media Distribution Pack:** Write `local-archive/social-media-pack-<slug>.md` with tailored posts for:
   - **LinkedIn:** B2B focus, problem -> solution -> business numbers, link to `yevdan.com/cases/<slug>`, industry hashtags.
   - **X / Twitter:** 4-5 tweet thread with technical hooks, prompt defense insights, and visual diagram teasers.
   - **Telegram:** Technical behind-the-scenes narrative for builders and automation enthusiasts.
   - **Instagram / Facebook:** Carousel format ("Before vs After") highlighting operational efficiency.

---

## Step 5: Localhost Preview & Human-in-the-Loop Review

1. Verify that the Astro build succeeds: `npm run build`.
2. Provide the user with the direct review details:
   - Point to the generated files.
   - Offer to start the preview server (`npm run dev` at `http://localhost:4321/cases/<slug>`).
3. **STOP AND WAIT FOR USER CONFIRMATION:**
   - Ask the user to review the copy and metrics.
   - **NEVER** run git commit or push until the user explicitly responds with *"Publish"* or *"Публікуй"*.
