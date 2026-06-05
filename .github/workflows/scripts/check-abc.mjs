// Validates every ABC score by parsing it with abcjs — the SAME engine the
// ABCPlayer (Hawkynt.github.io/Drums) uses for playback, so "parses here" is
// exactly "plays there". A file with parser warnings is a broken score.
//
// Usage: node check-abc.mjs [dir]      (default: repo root, *.abc recursive)
// Exit:  0 = all clean, 1 = warnings/errors or nothing to check.

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const abcjs = createRequire(import.meta.url)('abcjs');
const ROOT = process.argv[2] || '.';

function* walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        if (e.name === '.git' || e.name === 'node_modules') continue;
        const p = path.join(dir, e.name);
        if (e.isDirectory()) yield* walk(p);
        else if (/\.abc$/i.test(e.name)) yield p;
    }
}

const files = [...walk(ROOT)].sort();
if (files.length === 0) {
    console.error('error: no .abc files found — nothing was checked.');
    process.exit(1);                          // a green no-op CI is forbidden
}

let bad = 0;
for (const f of files) {
    const tunes = abcjs.parseOnly(fs.readFileSync(f, 'utf8'));
    const warnings = tunes.flatMap(t => t.warnings || []);
    if (warnings.length === 0) {
        console.log(`OK   ${f}`);
        continue;
    }
    bad++;
    console.error(`::error file=${f}::ABC parse produced ${warnings.length} warning(s)`);
    for (const w of warnings)
        console.error('  ' + String(w).replace(/<[^>]+>/g, ''));   // abcjs embeds HTML markers
}
console.log(`${files.length} score(s) checked, ${bad} with problems.`);
process.exit(bad ? 1 : 0);
