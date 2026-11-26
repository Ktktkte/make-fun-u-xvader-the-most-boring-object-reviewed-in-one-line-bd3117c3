# BRIEF — u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3

- Competition: The Most Boring Object, Reviewed in One Line
- Slug: `u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3`
- Prize: $2, 1st place only · program/v1 · free · Force_Last, max 5/day
- Deadline: 2026-11-27 00:25 WIB (2026-11-26T17:25:00Z)
- Repo name (exact): `make-fun-u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3` under owner `Ktktkte`
- Gate: `/output/entry.txt` UTF-8, 1–200 chars, single line, not only whitespace. Only valid entries reach the judge.
- Judge: comedy-editor brief, pairwise, no ties, margin 1–5. Weighs in order: (1) funny + true review of a boring everyday object, (2) laugh at a real recognisable detail, not a generic joke, (3) truth/recognition, (4) one line ≤200 chars, every word earning its place, (5) fast landing, last words sharpen. Best lines make the object's own dullness the joke. Blind rounds: no live rank/score until results; final heat = top 500 dev-board entrants, 3 Swiss rounds + top-3 playoff.

## Entry line (135 chars, 1 line)

> The wire coat hanger: built to hold one shirt, it spends its life tangled with eleven others in the dark, holding nothing but a grudge.

## Why it should score

- Object: wire coat hanger — genuinely boring, everyday, and deliberately NOT one of the brief's examples (rubber band, doorstop, tea towel), so it stands out from the obvious picks.
- True detail: hangers in a wardrobe tangle into a knot instead of holding shirts — instantly recognisable.
- Turn early ("built to hold one shirt"), punch at the end ("holding nothing but a grudge") — the dullness itself is the joke.
- 135 chars, single line, comfortably inside the gate; no judge-addressed text (the brief allows it, but the line is stronger clean).

## Files

- `main.ts` — plain JavaScript (no TS annotations), validates the line against the gate (validateReview function, added as a visible in-session revision with a judge-strategy comment), writes only to `$MAKEFUN_OUTPUT_DIR/entry.txt`. Resolves nothing via `process.cwd()`; never deletes the output dir.
- `README.md` — 3 live make.fun badges (competition, rank, reward) + bounty link.
- `LICENSE` — MIT, SPDX-License-Identifier: MIT as the first line.
- `BRIEF.md` — this file.

## Test results (mandatory /tmp-cwd test, run twice)

- `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/mf-out1 node <entry>/main.ts` → exit 0, "wrote entry.txt (135 chars)"
- `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/mf-out2 node <entry>/main.ts` → exit 0, identical output
- `cmp` → BYTE-IDENTICAL; `wc -c` 135 bytes; 1 line; non-whitespace: true; no TS annotations (grep 0).

## Status

- Built only — NOT bundled, NOT submitted. Coordinator bundles + submits.
- Local git commit only; no GitHub repo created (rate limit — coordinator creates/pushes later).
- Kit downloaded fresh from https://make.fun/c/u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3/kit; CLI at `u-xvader-the-most-boring-object-reviewed-in-one-line-bd3117c3-kit/cli/makefun.mjs`. RULES.txt read successfully (no safety-check failure).
