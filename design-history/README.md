# Portfolio redesign: what was tried and why it was rejected

Read this before proposing or building any new portfolio design. It records every design
round so far, Nataraaj's own feedback in his words, and the rules he has set. Where a reason
below is **inferred** (not something he said), it is marked as such.

Branch: `design-context`, created 22 Dec 2026 from `V3_DesignRevamp` (commit `6aa7281`).
This branch only adds the `design-history/` folder. It is not meant to be merged or deployed.

## Repository facts

- Repo: `Nataraaj-Shanmugam/nataraaj-shanmugam.github.io`. Vanilla static site, no build step
  (see the root `CLAUDE.md`).
- **`master` is live** on GitHub Pages. Never push to it without his explicit yes.
- Redesign work lives on `V3_DesignRevamp`. That branch also holds an earlier round of concepts
  in `design-concepts/` (see "Round 0" below).

## His working rules (his words, 17 Dec 2026)

- "Don't build anything unless I say build it." Plans and answers only until then.
- No GitHub push or deploy without his yes.

## His design rules

- Light blue. **No purple, no dark blue, nothing dark, no loud contrast colours.**
- **No photo of him.**
- Professional and readable. Nothing funky.
- Must suit both Gen Z and 50-60 year old tech entrepreneurs.
- He likes the 3D touches on his TestSnapper page:
  https://nataraaj-shanmugam.github.io/TestSnapper/
  But when asked whether to copy TestSnapper's 3D style more closely, he said **"No"**.
- He's on Android. Local HTML files don't open for him; send live links he can tap.

## Round 0: `design-concepts/` on `V3_DesignRevamp` (1-2 Dec 2026)

Already in this branch (inherited from `V3_DesignRevamp`), not in `design-history/`:

| File | What it is |
|---|---|
| `design-concepts/concept-a.html` | "Blueprint" (Concept A) |
| `design-concepts/concept-b.html` | "Product Studio" (Concept B) |
| `design-concepts/concept-c.html` | "Field Notes" (Concept C) |
| `design-concepts/portfolio.html` | Round 2 "design-led" portfolio |
| `design-concepts/portfolio-bold.html` | Style 2, "Bold Swiss" |
| `design-concepts/portfolio-editorial.html` | Style 3, "Editorial" |
| `design-concepts/index.html` | Comparison page |
| `design-concepts/CONTENT.md` | Every fact used, with its source |

His feedback on this round is **not recorded** in the notes this document was written from.
**Inferred:** new rounds started two weeks later, so none of these was taken forward. Treat them
as not accepted.

**Inferred:** all six pages use `design-concepts/assets/profile.jpg`, a photo of him. That
breaks his "no photo of him" rule. `CONTENT.md` is still a useful, sourced list of facts.

## Round 1: six full designs (17 Dec 2026) — all rejected

Folder: `design-history/round-1-full-designs/`. Three layouts, each in two palettes.

| File | Layout | Palette |
|---|---|---|
| `01-atlas-sky-blue.html` | Atlas | Sky blue |
| `02-atlas-sage-green.html` | Atlas | Sage green |
| `03-strata-steel-blue.html` | Strata | Steel blue |
| `04-strata-warm-sand.html` | Strata | Warm sand |
| `05-constellation-aqua-blue.html` | Constellation | Aqua blue |
| `06-constellation-soft-clay.html` | Constellation | Soft clay |

Live links (claude.ai artifacts), same order: Atlas sky
https://claude.ai/artifact/NuqpYFe2ykRLhro2h6k2go, Atlas sage
https://claude.ai/artifact/7JyeQaJQw9Y4Wtk2eh2GgU, Strata steel
https://claude.ai/artifact/Ee5wJvkp1ZkKTWX2NLsu2J, Strata sand
https://claude.ai/artifact/9iz1urXzzFypZCVZGTVGrn, Constellation aqua
https://claude.ai/artifact/MYewtNCg4sDHEjiLAskbCm, Constellation clay
https://claude.ai/artifact/7g86jvLwtFwYv4PhLrfpsm

His words: **"3D for the namesake"** — the 3D felt token, added for its own sake.

His later, more specific feedback: the **layouts and the 3D were fine; the colours were dull**
(near-white background, pale strokes).

The colour tokens bear that out. Example from `01-atlas-sky-blue.html`:
`--bg:#F4F9FE`, `--bg2:#E6F1FC`, `--surface:#FFFFFF`, `--line:#D3E2F1`. The background is close
to white and the lines barely show.

**Inferred:** sage green, warm sand and soft clay aren't light blue at all, so those three broke
his first colour rule.

## Round 2: five 3D effect samples (17 Dec 2026) — all rejected

Folder: `design-history/round-2-3d-samples/`. Meant as samples of 3D effects in a "brighter"
light blue, not full sites.

| File | Sample | What it does |
|---|---|---|
| `07-sample-scroll-driven-3d.html` | 1 Scroll-driven 3D | Pinned scroll rotates a ring of 5 panels (Start, Shape, Stabilize, Hand over, Next) |
| `08-sample-tilt-cards.html` | 2 Tilt cards | Cards tilt with the mouse; on touch it only plays once |
| `09-sample-3d-timeline.html` | 3 3D timeline | Camera flies along his career, 2015 Cognizant to "Next, with Claude" |
| `10-sample-parallax-depth.html` | 4 Parallax depth | Floating number tiles with mouse parallax; parallax is lost on phones |
| `11-sample-interactive-3d-pipeline.html` | 5 Interactive 3D pipeline | three.js conveyor with 4 stations (write tests, build, heal, review); ~600 KB |

Live links (claude.ai artifacts) for the same five:
1. https://claude.ai/artifact/4F74sSdC12w2okYBuaaBM5
2. https://claude.ai/artifact/Rfhq1kWBVFuvhCtjDEDVJv
3. https://claude.ai/artifact/QamufywuuCE9HM7p6Htaqg
4. https://claude.ai/artifact/XhYZPRyTAMWUzmQ5AxNWKr
5. https://claude.ai/artifact/9NyxSvWuhqvN4qBXzGwkpD

A review (by Claude, from the code, not seen on a phone) recommended 5 as the main piece and 3
for the career section, and called 2 and 4 decoration.

His words, 21 Dec 2026: **"I don't like any of this. Let me think through and bring a design
to you."** He did not give per-sample reasons.

**Inferred, not his words:**
- The "brighter" palette barely moved. Round 2 uses `--bg:#F3F8FF`, `--bg2:#E2EFFF`,
  `--line:#CCE0F7`, almost the same as round 1's `#F4F9FE` / `#E6F1FC` / `#D3E2F1`. So the
  "dull colours" complaint was likely not fixed.
- Both rounds use dark-blue accents and ink (`--acc2:#0E4F94` / `#094F9E`, `--ink:#10233A`),
  which sits against his "no dark blue" rule.
- These were isolated effects, not a portfolio. Reviewing a 3D trick without his content around
  it may not have answered what he wanted to see.
- 2 and 4 depend on mouse hover, and he reviews on an Android phone.

## Lessons from his other product pages

From his work on other product pages (separate projects), as context:
- **SpliceTap page:** he rejected tilt cards and four other samples, then picked "stacked cards"
  motion once he was shown five quick motion samples. Show motion as working samples, not
  descriptions.
- **Curl Craft page:** he wants depth and 3D, not flat, and picks from a samples page before
  anything is built.
- His standing process for samples: brainstorm, content plan, devil's advocate, five cycles, then
  build.

## Where things stand (22 Dec 2026)

All 17 designs above (6 in round 0, 6 in round 1, 5 in round 2) are rejected or not taken
forward. He said he will think it through and bring his own design. Start from his design and
these rules. Don't build until he says "build it", and don't push or deploy without his yes.
