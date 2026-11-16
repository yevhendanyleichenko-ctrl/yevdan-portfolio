# Social Media Pack: Autonomous Multi-Agent Sales & Lead Triage Pipeline

**Кейс:** [Autonomous Multi-Agent Inbound Lead Triage & ICP Scoring Engine](https://yevdan.com/cases/autonomous-lead-qualification-sales-agent)  
**Головний меседж:** Як 3 агенти в n8n + Gemini + Groq економлять 5–8 годин менеджера щотижня та формують кастомну чернетку відповіді за 30 секунд.

---

## 1. LinkedIn (Формат для B2B лідів, засновників та RevOps лідерів)

**Hook:**  
Responding to an inbound lead in under 5 minutes makes you 21x more likely to qualify them.

Yet most B2B teams spend 5–7 minutes manually reviewing each submission, checking tech fit, and agonizing over the first email draft.

Here is how I engineered an autonomous 3-tier multi-agent pipeline in n8n that scores inbound leads against our Ideal Customer Profile (ICP) and drafts a personalized reply in Gmail in under 30 seconds. 👇

**The Architecture:**
1️⃣ **Agent 1 (Extraction & Schema Validation):** Google Gemini parses messy form submissions into structured JSON, identifying any `missing_fields` without hallucinating details.
2️⃣ **Agent 2 (Deterministic ICP Scoring):** Evaluates the lead across 4 weighted parameters: Tech stack relevance (Automation / AI / CRM), budget capacity, timeline feasibility, and operational scope. Returns a strict `score` (High/Medium/Low) + reasoning.
3️⃣ **Automated CRM Ledger:** Synchronizes every submission and ICP score into Google Sheets / CRM with full hygiene safeguards.
4️⃣ **Agent 3 (Contextual Copywriter with Failover):** For High-scoring leads, generates a warm, personalized 3–5 sentence response addressing their exact pain point. Powered by Gemini with automatic fallback to Groq for high-availability.
5️⃣ **Strict Human-in-the-Loop:** Never auto-sends. The pipeline calls Gmail API's `createDraft` endpoint. The manager opens Gmail, reviews the draft in 10 seconds, and clicks Send.

**Business Impact:**
⚡ Speed-to-lead: < 30 seconds from submission to draft.
⚡ 5–8 hours reclaimed per week from manual intake triage.
⚡ Zero generic auto-responders; 100% contextual discovery outreach.

🔗 Full architecture blueprint, interactive diagram, and security guardrails on my portfolio:  
https://yevdan.com/cases/autonomous-lead-qualification-sales-agent

How does your team currently triage inbound inquiries? Let's discuss in the comments.

#n8n #Automation #AIAgents #SalesOps #RevOps #Gemini #WorkflowAutomation #LangChain

---

## 2. X / Twitter (Thread)

**Tweet 1 (Hook):**  
Most B2B consultancies waste 5–7 minutes per inbound lead manually vetting fit and writing first-touch emails.

I built a 3-tier Multi-Agent pipeline in n8n that qualifies leads against our ICP and prepares personalized Gmail drafts in under 30 seconds.

Here is the exact architecture breakdown (🧵):

**Tweet 2:**  
1/ Separation of Concerns is crucial with LLMs.
Instead of one massive prompt, we decouple the workflow into 3 agents:
• Agent 1: Data extraction & JSON schema enforcement
• Agent 2: Deterministic ICP scoring (High/Medium/Low)
• Agent 3: Context-aware personalized drafting

**Tweet 3:**  
2/ Multi-Provider Resilience 🛡️
For customer-facing drafting, we use Google Gemini as the primary model with an automated fallback to Groq.
If Gemini encounters rate limits or latency, Groq kicks in seamlessly. Zero dropped leads.

**Tweet 4:**  
3/ Human-in-the-Loop Safety ✉️
Never let an AI email leads autonomously.
Our pipeline creates a DRAFT in Gmail with pre-filled recipient and subject line.
The account manager does a 10-second gut check and hits "Send". Total safety.

**Tweet 5:**  
Result: 5–8 manager hours saved weekly, instant speed-to-lead, and zero templated replies.

Full interactive architecture blueprint and workflow canvas:
👉 https://yevdan.com/cases/autonomous-lead-qualification-sales-agent

---

## 3. Telegram (Технічні інсайти)

**Заголовок:** 🤖 Як влаштований мій автономний Sales Agent в n8n (3 агенти замість одного моноліту)

Привіт! Додав у портфоліо розбір реального воркфлоу, який розробляв для власної практики автоматизації.

**Проблема:** Раніше на розбір кожної вхідної заявки йшло 5–7 хвилин: перевірити компанію, звірити стек із нашим профілем, перевірити адекватність бюджету та термінів, написати персональний перший лист.

**Як це вирішено за допомогою 3 агентів LangChain в n8n:**
1. **Agent 1 (Extractor):** чистить вхідний текст, ловить `missing_fields`, повертає чистий JSON.
2. **Agent 2 (ICP Evaluator):** зважує заявку за критеріями (Релевантність стеку: AI/n8n/CRM > Бюджет > Терміни). Дає оцінку `High/Medium/Low`, `reason` та `confidence`.
3. **Запис у базу:** рядок летить у таблицю CRM.
4. **Agent 3 (Copywriter):** для High-лідів пише ввічливу відповідь із фокусом на проблему клієнта. Працює на Gemini з автоматичним fallback на Groq при навантаженні.
5. **Human-in-the-Loop (Gmail):** створює чернетку (Draft) у пошті. Жодного автоматичного спаму — менеджер перевіряє за 10 секунд і тисне «Send».

📊 **Результати:**
* Чернетка готова за < 30 секунд.
* Економія 5–8 годин на тиждень.
* 100% персоналізовані листи.

Повна схема воркфлоу та скріншот canvas дивіться за посиланням:  
👉 https://yevdan.com/cases/autonomous-lead-qualification-sales-agent

---

## 4. Instagram / Facebook (Карусель "Було / Стало")

**Слайд 1:** Автономний Sales Agent: як автоматизувати кваліфікацію лідів за 30 секунд  
**Слайд 2 (Рутина):** 5–7 хвилин на кожен лід: копіювання контактів, перевірка критеріїв, написання листів з нуля.  
**Слайд 3 (Архітектура):** 3 спеціалізовані AI-агенти в n8n: один парсить дані, другий оцінює ICP (High/Medium/Low), третій готує відповідь.  
**Слайд 4 (Безпека):** Жодних авто-відправок! Лист створюється як чернетка в Gmail для 1-клік підтвердження менеджером.  
**Слайд 5 (Результат):** Реакція за 30 секунд, -8 годин рутини щотижня.  
**Підпис:** Інтерактивна схема та кейс доступні на yevdan.com (посилання в шапці профілю).
