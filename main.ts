// One Line, 2027: The Bold Bitcoin and AI Call — entry program (Node 22, stdlib only).
//
// Writes exactly one line to <output>/entry.txt: a bold, checkable
// prediction naming Bitcoin, AI and 2027, with concrete falsifiable
// numbers (AI agents holding 1 million BTC, $1 trillion in
// machine-to-machine settlement, Bitcoin past $250,000 by December).
// Deterministic: no clock, no randomness, no network, no input reads.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export const ENTRY_LINE =
  'In 2027, AI agents will hold 1 million BTC and settle $1 trillion machine-to-machine, pushing Bitcoin past $250,000 by December — machines, not ETFs, set the price.';

/** --name <value> or --name=<value> out of the arguments, else the fallback. */
function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq === undefined ? fallback : eq.slice(name.length + 3);
}

// Sanity gate, mirroring the sealed scorer: 1..180 characters, non-blank.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 180 || ENTRY_LINE.trim() === '') {
  process.stderr.write(`entry line fails the gate: ${ENTRY_LINE.length} chars\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
// No trailing spaces, exactly one line: the gate counts characters, not words.
writeFileSync(join(out, 'entry.txt'), `${ENTRY_LINE.trim()}\n`, 'utf8');
process.stdout.write(`${ENTRY_LINE}\n`);
