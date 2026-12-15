// Second Look — entry program.
//
// What the grader runs: copy game/ and screenshots/ into the output
// directory, then write dossier.json built from the repo tree.
//
// Two environment quirks shape this file:
// 1. The output directory may be a root-owned mount, so it must never be
//    removed itself — only the entries inside it are cleared.
// 2. Files copied out of a read-only repo arrive mode 0444 inside 0555
//    folders; a second run into the same output would fail to clear them
//    unless permissions are loosened first.

import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Competition dossier caps: 160 KiB source text, four screenshots of at
// most 256 KiB each, 1.5 MiB dossier total.
const TEXT_CAP = 163_840;
const SHOT_CAP = { max: 4, max_bytes: 262_144 };
const DOSSIER_CAP = 1_572_864;

// Make a tree writable again, best effort. The root of the tree may be a
// mount we cannot chmod; its children can still be repaired, so a failure
// on any single node never stops the walk.
function makeWritable(target: string): void {
  try {
    chmodSync(target, 0o755);
  } catch {
    // Mount point or foreign-owned node — keep going.
  }
  let entries;
  try {
    entries = readdirSync(target, { withFileTypes: true });
  } catch {
    return; // Not a directory (or unreadable): nothing below to repair.
  }
  for (const entry of entries) {
    const child = join(target, entry.name);
    if (entry.isDirectory()) {
      makeWritable(child);
    } else {
      try {
        chmodSync(child, 0o644);
      } catch {
        // Clearing/copying will surface a real error if this matters.
      }
    }
  }
}

// Empty the output directory in place, preserving the directory itself.
function clearOutput(dir: string): void {
  mkdirSync(dir, { recursive: true });
  makeWritable(dir);
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

// Recursive plain copy of a folder tree.
function copyTree(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  for (const entry of readdirSync(from, { withFileTypes: true })) {
    const source = join(from, entry.name);
    const dest = join(to, entry.name);
    if (entry.isDirectory()) {
      copyTree(source, dest);
    } else if (entry.isFile()) {
      copyFileSync(source, dest);
    }
  }
}

function main(): void {
  const gameDir = join(repoRoot, 'game');
  const shotsDir = join(repoRoot, 'screenshots');
  if (!existsSync(gameDir) || !existsSync(shotsDir)) {
    throw new Error('game/ and screenshots/ must sit beside main.ts');
  }
  // Fail early with a clear message if the shot set is incomplete; the
  // dossier builder would refuse anyway, but with a less obvious reason.
  const shotCount = readdirSync(shotsDir).filter((name) =>
    /\.(jpe?g|png|webp)$/i.test(name),
  ).length;
  if (shotCount !== SHOT_CAP.max) {
    throw new Error(
      `expected ${SHOT_CAP.max} screenshots, found ${shotCount} in screenshots/`,
    );
  }

  clearOutput(outputDir);
  copyTree(gameDir, join(outputDir, 'game'));
  copyTree(shotsDir, join(outputDir, 'screenshots'));
  makeWritable(outputDir);

  const dossier = buildDossier(repoRoot, {
    text_max_bytes: TEXT_CAP,
    screenshots: SHOT_CAP,
  });
  if (dossier.byteLength > DOSSIER_CAP) {
    throw new Error(
      `dossier is ${dossier.byteLength} bytes, over the ${DOSSIER_CAP} cap`,
    );
  }
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(
    `Second Look handed in: game + screenshots copied, dossier.json ${dossier.byteLength} bytes`,
  );
}

main();
