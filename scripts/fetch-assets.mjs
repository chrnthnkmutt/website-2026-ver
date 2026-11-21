// Downloads the images and CV listed in src/remote-assets.json into public/.
// Run once on your own computer: `npm run fetch-assets`. Re-run anytime; existing files are skipped.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const list = JSON.parse(await readFile(join(root, 'src/remote-assets.json'), 'utf8'));
const force = process.argv.includes('--force');

let ok = 0, skipped = 0, failed = 0;
for (const [localPath, url] of Object.entries(list)) {
  const out = join(root, 'public', localPath);
  if (!force) {
    try { await access(out); skipped++; console.log(`· ${localPath} (already there)`); continue; } catch {}
  }
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, Buffer.from(await res.arrayBuffer()));
    ok++; console.log(`✓ ${localPath}`);
  } catch (e) {
    failed++; console.error(`✗ ${localPath}: ${e.message}`);
  }
}
console.log(`\n${ok} downloaded, ${skipped} skipped, ${failed} failed.`);
if (failed) process.exitCode = 1;
