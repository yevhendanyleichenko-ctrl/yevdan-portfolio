/**
 * Security Pre-Commit Shield (ESM)
 * Prevents committing API keys, tokens, credentials, and NDA keywords to Git history.
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const STOP_PATTERNS = [
  { name: 'OpenAI API Key', regex: /sk-[a-zA-Z0-9_-]{24,}/g },
  { name: 'Anthropic API Key', regex: /sk-ant-[a-zA-Z0-9_-]{24,}/g },
  { name: 'GitHub Personal Access Token', regex: /(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9_]{36,}/g },
  { name: 'GitHub Fine-grained Token', regex: /github_pat_[A-Za-z0-9_]{50,}/g },
  { name: 'Slack Token', regex: /xox[baprs]-[0-9a-zA-Z]{10,}/g },
  { name: 'Private Key Block', regex: /-----BEGIN (RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/g },
  { name: 'Generic Password/Secret in Config', regex: /["']?(?:api[_-]?key|secret|password)["']?\s*[:=]\s*["'][a-zA-Z0-9_\-\.\$\@]{16,}["']/gi }
];

// NDA & Sensitive Keywords (extend as needed)
const NDA_KEYWORDS = [
  'Skald',
  'MAASC',
  'YevdanTest'
];

function getStagedFiles() {
  try {
    const gitPath = 'C:\\Program Files\\Git\\cmd\\git.exe';
    const output = execSync(`"${gitPath}" diff --cached --name-only --diff-filter=ACM`, { encoding: 'utf8' });
    return output.split('\n').map(f => f.trim()).filter(Boolean);
  } catch (err) {
    console.warn('⚠️ Could not check git staged files:', err.message);
    return [];
  }
}

function scanFiles() {
  const stagedFiles = getStagedFiles();
  if (stagedFiles.length === 0) {
    console.log('✅ No staged files to scan.');
    return;
  }

  let hasErrors = false;

  for (const file of stagedFiles) {
    // Skip binary files, lockfiles, node_modules, or non-text files
    if (file.endsWith('.lock') || file.includes('package-lock.json') || file.includes('.png') || file.includes('.jpg') || file.includes('.webp') || file.includes('security-check.js')) {
      continue;
    }

    const fullPath = path.resolve(file);
    if (!fs.existsSync(fullPath)) continue;

    const content = fs.readFileSync(fullPath, 'utf8');

    // 1. Scan for Secrets & API Keys
    for (const pattern of STOP_PATTERNS) {
      if (pattern.regex.test(content)) {
        console.error(`❌ [SECURITY ALERT] Staged file "${file}" contains potential ${pattern.name}!`);
        hasErrors = true;
      }
    }

    // 2. Scan for NDA keywords in public cases and components
    if (file.startsWith('src/') || file.startsWith('public/')) {
      for (const word of NDA_KEYWORDS) {
        if (content.includes(word)) {
          console.error(`❌ [SECURITY ALERT] Staged file "${file}" contains NDA/private keyword: "${word}"!`);
          hasErrors = true;
        }
      }
    }
  }

  if (hasErrors) {
    console.error('\n🚫 COMMIT BLOCKED: Please remove sensitive data or credentials before committing.\n');
    process.exit(1);
  } else {
    console.log('✅ Security pre-commit check passed clean.');
  }
}

scanFiles();
