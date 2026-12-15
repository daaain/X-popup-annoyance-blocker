// Runs the given command with WEB_EXT_API_SECRET set. If it isn't set already
// and we're on macOS, it's read from the keychain, so the secret never has to
// sit in a shell config file or in every process's environment. Store it once
// with:
//   security add-generic-password -a "$USER" -s addons.mozilla.org-api-secret -w
import { execFileSync, spawnSync } from 'node:child_process';

const KEYCHAIN_SERVICE = 'addons.mozilla.org-api-secret';

if (!process.env.WEB_EXT_API_SECRET && process.platform === 'darwin') {
  try {
    const secret = execFileSync('security', ['find-generic-password', '-s', KEYCHAIN_SERVICE, '-w'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (secret) process.env.WEB_EXT_API_SECRET = secret;
  } catch {
    // Not in the keychain: web-ext or amo-listing.mjs reports the missing secret.
  }
}

const [command, ...args] = process.argv.slice(2);
// npm puts web-ext on the PATH as web-ext.cmd on Windows, which needs a shell.
const result = spawnSync(command, args, { stdio: 'inherit', shell: process.platform === 'win32' });
if (result.error) throw result.error;
process.exit(result.status ?? 1);
