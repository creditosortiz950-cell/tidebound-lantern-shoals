// Tidebound entry program (Node 22, standard library only).
//
// The game is the static page in game/. This program hands the entry
// in: it copies game/ and screenshots/ next to this file into the
// output directory (/output in the grader, $MAKEFUN_OUTPUT_DIR
// locally) and writes dossier.json there using buildDossier from the
// vendored make.fun library, under the competition's caps. It is
// deterministic \u2014 running it twice writes byte-identical output.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error('main.ts: ' + message);
  process.exit(1);
}

if (!existsSync(join(here, 'game', 'index.html'))) {
  fail('game/index.html is missing \u2014 the playable page must sit at the root of game/');
}
const shotsDir = join(here, 'screenshots');
const shots = existsSync(shotsDir)
  ? readdirSync(shotsDir).filter((name) => !name.startsWith('.')).sort()
  : [];
if (shots.length < 3 || shots.length > 4) {
  fail(`screenshots/ holds ${shots.length} files \u2014 the entry needs 3 or 4 renders`);
}
for (const name of shots) {
  const bytes = statSync(join(shotsDir, name)).size;
  if (bytes > 262144) fail(`screenshots/${name} is ${bytes} bytes \u2014 over the 256 KiB cap`);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

let dossier: string;
try {
  dossier = buildDossier(out, caps);
} catch (err) {
  if (err instanceof DossierError) fail('buildDossier refuses this entry: ' + err.message);
  throw err;
}
writeFileSync(join(out, 'dossier.json'), dossier);

function manifest(dir: string, prefix: string): string[] {
  const lines: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const path = join(dir, name);
    const stats = statSync(path);
    if (stats.isDirectory()) lines.push(...manifest(path, prefix + name + '/'));
    else lines.push(`  ${prefix}${name}  (${stats.size} bytes)`);
  }
  return lines;
}
console.log('Tidebound handed in -> ' + out);
for (const line of manifest(join(out, 'game'), 'game/')) console.log(line);
for (const line of manifest(join(out, 'screenshots'), 'screenshots/')) console.log(line);
console.log(`  dossier.json  (${Buffer.byteLength(dossier)} bytes)`);
