# Agent guide — Drums

Working agreement for **all** coding agents (Claude Code, Codex, Copilot, …)
and human contributors working in this repository. These rules are not
optional. The full house spec lives in the `Hawkynt/project-template` repo
(`STANDARD.md`); this file is the per-repo distillation.

This is a **creative-content repo** (ABC-notation scores + practice material),
so the software-specific parts of the house standard apply in spirit: the
"build" is engraving the scores, the "tests" are abcjs parses in CI (the same engine the ABCPlayer uses).

## Commits

- **Group changes semantically/logically** — one concern per commit (one new
  transcription, one rudiment batch, one README fix), never one big "did
  stuff" commit.
- **Every subject line starts with a prefix**:
  - `+` added content/feature (new score, new section)
  - `-` removed content/feature
  - `*` changed content/behavior (rework of an existing score, restructure)
  - `#` mistake fixed (wrong notes, broken link, invalid ABC)
  - `!` critical todo / open issue worth recording
- Never start a subject with "fix"/"bugfix"/"changed"/"modified" — the prefix
  already says it.
- **No AI traces anywhere**: no `Co-Authored-By` AI lines, no "Generated with"
  footers, no agent mentions in messages, comments, or authorship.

## The loop (always, in this order)

1. **Before committing**: every touched `.abc` must parse cleanly —
   `npm install --no-save abcjs && node .github/workflows/scripts/check-abc.mjs .`
   (that's exactly what CI runs). Update
   the README when content is added/removed (the section lists link every
   score through the ABCPlayer).
2. **Commit** (rules above), **push** to a working branch and open a pull request to `main`.
3. **Wait for CI** and fix until green. A pushed change isn't done while the
   workflow it triggered is red.
   The pull request merges through the **merge train** once its gate run is green — the
   owner's pull requests automatically, anybody else's after the owner comments `/merge`.
   Never push to `main`, never merge by hand.

## Content conventions

- Scores are **ABC notation** (`.abc`), one piece per file; the drum-key
  mapping lives in `Drum Key.abc`.
- README links play scores via
  `https://Hawkynt.github.io/Drums/ABCPlayer.html?uri=<raw-file-url>` —
  keep new entries in that form and URL-encode blanks.
- Keep the standard README frame: title → badges → one-line `>` blockquote,
  fixed emoji headers for the standard sections (`## ❤️ Support`,
  `## 📜 License`); content sections keep plain headers.
- License is **CC BY-NC-SA 4.0** (creative content, not code) — don't swap it
  for a software license; the `## ❤️ Support` section and
  `.github/FUNDING.yml` stay intact.
