# Read `MASTERPROMPT-01.md` first, then `AGENTS.md`

**`MASTERPROMPT-01.md` is the owner's standing brief** (2026-11-11, the day Monster Village Part 1 passed 15,000
views). Read it at the start of every turn that touches a film. It is where the hook-in-three-seconds rule, the
seven-beat spine, the shot-variety and caption rules, the "readable with the sound off" test, the CTA-after-payoff
rule and the self-review checklist live.

Then `AGENTS.md`, the contract for this repository, which opens with the one question that decides everything else:
**which kind of film were you asked for?**

- "In This Town", a story that begins "In this town, …"
  → the topic in `Topics/InThisTown/`. Start with `npm run new -- "In This Town, …" --topic in-this-town`.
- "Explain …", "What is …", "Why does …", a money lesson, inflation
  → `Topics/Explainer/`, `--topic explainer` (continuous camera).
- "The Player Who …", server mysteries, SMP stories
  → `Topics/ServerLore/`, `--topic server-lore`.
- A first-person story in any world → `--topic stories`; a deadpan escalating joke → `--topic deadpan`.
- "What if you could …", the story of a kid who gets a power
  → the topic in `Topics/WhatIf/`. Start with `npm run new -- "What If …" --topic what-if`.
- A 20-second short → the base film. Start with `npm run new -- "The Title"`.
- Not sure → ask the owner one question.

**Before you build a topic film, open the films the owner approved.** Study their source code and mp4s in
`Topics/InThisTown/reference/` (and the approved films in `src/videos/`). Copy how they are built — hand-tuned
`cam.push`/`cam.orbit`/`cam.truck` variety, real close-ups (`2.2–3.5 m` for faces and reactions, wider only for
multi-actor/sign frames), subtle `0.4–0.8 m` pushes on acted beats, `walkSegment`/`moveBetween` locomotion,
`wordAt()` beats, `blendTo`/`blend` transitions, `lookAt`, `shake`/`impacts`, and zero pose-spam (`cheer`/`wave`/`point` ≤ 3 each). Never copy what they tell.

For narrated films follow [the directing pass](docs/DIRECTING.md): reference, marks, word clock, rehearsal, then picture and sound.

> **Code-only mirror:** Reference MP4s, narration, and binary media are not committed here. Run `bash scripts/restore-assets.sh --with-references` if you need them (see `CODE_ONLY.md`).

Always run `npm run typecheck`, `npm run check`, and `npm run rehearse -- <film-id> --final` before calling a film ready.
