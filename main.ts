import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, 'entry.txt'),
  'I see you fixed the flaky test by deleting the assertion, which is one way to make the build green and another way to lose my trust.',
  'utf8',
);

// Fail fast if the written entry falls outside the gate's 1-280 character window.
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written.length < 1 || written.length > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${written.length}`);
}
