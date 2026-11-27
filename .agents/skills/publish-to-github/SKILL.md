---
name: publish-to-github
description: Performs automated security audits on staged files and executes verified Git commits and pushes to the public portfolio repository on GitHub.
---

# Skill: Publish to GitHub

Use this skill ONLY AFTER Yevhen has reviewed the case study / website changes and given explicit approval to publish (e.g. *"Публікуй"*, *"Publish"*, *"Everything looks good"*).

---

## Step 1: Pre-Commit Security Shield Execution

1. Stage all pending changes:
   ```powershell
   & "C:\Program Files\Git\cmd\git.exe" add .
   ```
2. Execute the security scanner:
   ```powershell
   node scripts/security-check.js
   ```
3. **Emergency Halt:** If the scanner detects any potential API key (`sk-...`, `ghp_...`), private token, IP address, or NDA stopword (`Skald`, `MAASC`, `YevdanTest`):
   - **Immediately halt the process.**
   - Do NOT run git commit.
   - Report the offending file and line to the user for remediation.

---

## Step 2: Verify Git Author & Branch

1. Ensure the local Git author matches Yevhen's GitHub account so commits register on the **green contribution graph**:
   - `user.name`: `Yevhen Danyleichenko`
   - `user.email`: `yevhendanyleichenko@gmail.com`
2. Ensure commits land directly on branch `main`.

---

## Step 3: Formulate Conventional Commit & Push

1. Generate a descriptive, clean commit message:
   - For a new case: `feat(case): add [case title] study and social media pack`
   - For UI/feature: `feat(ui): [short description]`
   - For fixes: `fix(seo): [short description]`
2. Execute the commit:
   ```powershell
   & "C:\Program Files\Git\cmd\git.exe" commit -m "[commit message]"
   ```
3. Push to GitHub:
   ```powershell
   & "C:\Program Files\Git\cmd\git.exe" push origin main
   ```

---

## Step 4: Confirm Deployment to Cloudflare Pages

1. Report the successful commit hash and branch status to the user.
2. Remind the user that Cloudflare Pages automatically detects the push and deploys the live version to `https://yevdan.com` within 30–60 seconds.
3. If this is the initial deployment or Cloudflare Pages is not yet connected:
   - Guide the user through the **Section 8 Checklist from `AGENTS.md`** (Cloudflare Pages setup, Turnstile keys, and n8n secret insertion).
4. Provide a direct link to the live case study URL.
