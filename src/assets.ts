/**
 * Images and files from the old site live on Sanity's CDN.
 * `npm run fetch-assets` downloads them into public/; once a local copy exists,
 * the site uses it instead of the remote URL.
 */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import REMOTE from './remote-assets.json';

const publicDir = fileURLToPath(new URL('../public', import.meta.url));

/** Every remote asset the site uses: local path → remote URL (shared with scripts/fetch-assets.mjs). */
export const REMOTE_ASSETS: Record<string, string> = REMOTE;

export function asset(localPath: string, remoteUrl: string) {
  return existsSync(publicDir + localPath) ? localPath : remoteUrl;
}

export const a = (localPath: string) => asset(localPath, REMOTE_ASSETS[localPath]);
