// Hand-in for the Velmora national statistics site.
//
// What is handed in: the static site under app/ (plain HTML, CSS and ES modules, opened
// at app/index.html, every figure in app/data.js, every chart drawn by app/charts.js),
// the screenshots under screenshots/ (real renders of the site running in a browser),
// and dossier.json, the summary the judge reads. Nothing the site runs, styles or
// shows comes over the network, so it works offline on a desktop and on a phone.
//
// The dossier is written by the vendored make.fun library, vendor/makefun-frontend.ts,
// which is the kit's copy and must stay untouched: the scorer rebuilds the dossier
// with its own copy and compares the two byte for byte. Keep this program inside the
// scorer's caps — at most 4 screenshots of 256 KiB each, app/ at most 993 entries
// and 16 MiB, dossier text at most 160 KiB — or the entry is refused before judging.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader MAKEFUN_OUTPUT_DIR is unset and /output is used. Node 22, stdlib only.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const MAX_SHOTS = 4;
const MAX_SHOT_BYTES = 262144; // 256 KiB
const MIN_SHOTS = 3;
const MAX_APP_ENTRIES = 993;
const MAX_APP_BYTES = 16777216; // 16 MiB
const MAX_DOSSIER_TEXT = 163840; // 160 KiB

function walk(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    found.push(path);
    if (statSync(path).isDirectory()) found.push(...walk(path));
  }
  return found;
}

function appBytes(dir) {
  return walk(dir).reduce((sum, path) => sum + (statSync(path).isFile() ? statSync(path).size : 0), 0);
}

function validateShots(dir) {
  const names = readdirSync(dir).filter((n) => !n.startsWith('.'));
  if (names.length < MIN_SHOTS || names.length > MAX_SHOTS) {
    throw new Error(`screenshots: need ${MIN_SHOTS} to ${MAX_SHOTS} images, found ${names.length}`);
  }
  for (const name of names) {
    const bytes = statSync(join(dir, name)).size;
    if (bytes > MAX_SHOT_BYTES) {
      throw new Error(`screenshots/${name} is ${bytes} bytes, over the 256 KiB cap`);
    }
  }
  return names;
}

function handIn() {
  const appDir = join(HERE, 'app');
  const shotsDir = join(HERE, 'screenshots');
  const entries = walk(appDir);
  if (entries.length > MAX_APP_ENTRIES) {
    throw new Error(`app/: ${entries.length} entries, over the cap of ${MAX_APP_ENTRIES}`);
  }
  if (appBytes(appDir) > MAX_APP_BYTES) {
    throw new Error('app/: over the 16 MiB cap');
  }
  const shots = validateShots(shotsDir);

  mkdirSync(OUT, { recursive: true });
  cpSync(appDir, join(OUT, 'app'), { recursive: true });
  mkdirSync(join(OUT, 'screenshots'), { recursive: true });
  if (existsSync(shotsDir)) cpSync(shotsDir, join(OUT, 'screenshots'), { recursive: true });

  const dossier = buildDossier(OUT, {
    text_max_bytes: MAX_DOSSIER_TEXT,
    screenshots: { max: MAX_SHOTS, max_bytes: MAX_SHOT_BYTES },
    app_max_files: MAX_APP_ENTRIES,
    app_max_bytes: MAX_APP_BYTES,
  });
  writeFileSync(join(OUT, 'dossier.json'), dossier);
  console.log(`Velmora site handed in: ${shots.length} screenshots, ${entries.length} app entries, ${shots.join(', ')}`);
}

handIn();
