import { execSync } from 'node:child_process';

/** Commit hash: Vercel and Netlify expose it as an env var; locally we ask git. */
function commit() {
  const env = process.env.VERCEL_GIT_COMMIT_SHA || process.env.COMMIT_REF;
  if (env) return env.slice(0, 7);
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return 'local';
  }
}

export const build = {
  commit: commit(),
  date: new Date(),
};
