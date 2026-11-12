---
name: astro-web-architect
description: Comprehensive architecture guide and production standards for Astro 5, Tailwind CSS, Content Collections, SEO optimization, and Linear/Vercel design patterns on yevdan.com.
---

# Skill: Astro Web Architect & Frontend Standards

Use this skill when developing, refactoring, or optimizing pages, components, and layouts for `yevdan.com`. This skill codifies official Astro 5 best practices, Cursor rules (`cursor.directory`), Core Web Vitals optimization, and modern accessibility standards.

---

## 1. Architectural Principles

1. **Zero JavaScript by Default:** Every page is statically generated (SSG) at build time. Client-side JavaScript is strictly isolated to interactive islands (Theme Toggle, Contact Form, Filter Chips).
2. **Type-Safe Content Collections:** All case studies are managed through `src/content/config.ts` using Zod validation. Never create unstructured markdown files outside the collections schema.
3. **Island Performance (PageSpeed ~100):**
   - No external heavy runtime frameworks (React/Vue) where native lightweight vanilla JS and Astro templates suffice.
   - Minimal blocking assets; CSS is inlined or efficiently bundled by Tailwind.
   - Images processed via `astro:assets` or hosted via Cloudflare CDN in WebP/AVIF format.

---

## 2. Astro 5 Content Collections Standard

Case studies in `src/content/cases/*.md` must conform strictly to `src/content/config.ts`:

```typescript
import { defineCollection, z } from 'astro:content';

export const collections = {
  cases: defineCollection({
    type: 'content',
    schema: z.object({
      title: z.string(),
      seoTitle: z.string(),
      metaDescription: z.string(),
      category: z.enum(['ai-agents', 'crm-revops', 'internal-ops', 'voice-ai']),
      categoryLabel: z.string(),
      date: z.string(),
      clientContext: z.string(),
      impactMetrics: z.array(z.object({
        label: z.string(),
        value: z.string(),
      })),
      techStack: z.array(z.string()),
      keywords: z.array(z.string()),
      heroDiagram: z.string().optional(),
      videoUrl: z.string().optional(),
      liveDemoUrl: z.string().optional(),
      featured: z.boolean().default(false),
      faq: z.array(z.object({
        question: z.string(),
        answer: z.string(),
      })).default([]),
    }),
  }),
};
```

---

## 3. Design System & UI/UX (Linear / Vercel Aesthetic)

- **Color Palette:**
  - Dark background: `#090a0f` (`bg-dark-bg`)
  - Dark cards: `#12141c` (`bg-dark-card`)
  - Subtle borders: `#1f2430` (`border-dark-border`)
  - Accent / Primary: Emerald `#10b981` / `#22c55e` (signals automation, precision, vitality)
  - Typography: Sans (`Inter` / system-ui), Mono (`JetBrains Mono` for badges, tags, code)
- **Dark/Light Mode (Anti-FOUC):**
  - Tailwind configured with `darkMode: 'class'`.
  - Inline head script executes before CSS rendering to avoid any flash of unstyled content (FOUC):
    ```html
    <script is:inline>
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme === 'light') {
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.add('dark');
      }
    </script>
    ```

---

## 4. Technical SEO & AI Search Engine Optimization

1. **Automated Sitemap:** Handled via `@astrojs/sitemap`, outputting `sitemap-index.xml` upon every build.
2. **Schema.org Microdata:** Every layout renders structured JSON-LD data:
   - `Person` for Yevhen Danyleichenko.
   - `TechArticle` on `/cases/[slug]`.
   - `FAQPage` whenever FAQ items are provided in frontmatter.
3. **OpenGraph & Social Meta:**
   - Pre-configured `og:title`, `og:description`, `og:image`, `twitter:card`.
   - Ready for automated dynamic OG image generation via `satori` / `@astrojs/og-canvas`.
4. **AI Crawlers (`/llms.txt`):**
   - Placed in `public/llms.txt` to enable Perplexity, ChatGPT Search, and agentic crawlers to discover Yevhen's verified skills, case studies, and contact options.

---

## 5. Visual Testing & Layout Auditing

- When testing layout changes or responsive styling:
  1. Start the local server: `npm run dev` (running at `http://localhost:4321`).
  2. Use the **`browser` subagent** or prompt Yevhen to review `http://localhost:4321` directly in their browser.
  3. Verify keyboard accessibility, contrast ratios, and theme switching persistence.
