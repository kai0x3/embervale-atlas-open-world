// Embervale Atlas entrypoint (Node 22, standard library only).
// Hands the game in: copies game/ and screenshots/ beside this file into
// /output (or MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with
// the vendored make.fun library, so the judge reads the same summary the
// gate rebuilds. Run locally with: MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The competition's caps: 4 screenshots of at most 256 KiB, a 160 KiB dossier
// text, and game/ within the platform's file and byte limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`Embervale Atlas: dossier.json written (${dossier.length} bytes, 4 screenshots)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Embervale Atlas: no dossier written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
