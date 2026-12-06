import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, 'entry.txt'),
  'I see you fixed the flaky test by deleting the assertion, which is one way to make the build green and another way to lose my trust.',
  'utf8',
);
