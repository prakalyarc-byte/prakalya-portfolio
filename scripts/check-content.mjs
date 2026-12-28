import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
const files = [];
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(p);
    else files.push(p);
  }
}
for (const dir of ['src', 'public', 'scripts', 'tests']) await walk(dir);
const failures = [];
for (const file of files) {
  if (/\.(?:db|sqlite3?|pkl|joblib|env)$/i.test(file))
    failures.push(`Private or executable artifact: ${file}`);
  if (/\.(?:tsx?|json|mjs|md|txt|csv)$/i.test(file)) {
    const text = await readFile(file, 'utf8');
    if (
      /gh[pousr]_[A-Za-z0-9]{30,}|-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----|sk-(?:proj-)?[A-Za-z0-9]{24,}/.test(
        text,
      )
    )
      failures.push(`Potential secret: ${file}`);
    if (/["'](?:api_key|password|secret)["']\s*:\s*["'][^"']{8,}["']/i.test(text))
      failures.push(`Review literal credential: ${file}`);
  }
}
const resume = await stat('public/Prakalya-K-R-Resume.pdf');
if (resume.size < 1000) failures.push('Missing public resume');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else
  console.log(
    `Content validation passed: ${files.length} files; no databases, model binaries or recognizable secret patterns. Public résumé present. Phone removal is verified separately against the private original.`,
  );
