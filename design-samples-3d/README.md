# 3D design samples, round 3 (22 Dec 2026)

Four standalone pages. Each is one HTML file with fonts, images and three.js inside it, so it opens
from any host with no other files. Nothing here is deployed. `master` and `V3_DesignRevamp` are untouched.

| File | Idea | What the 3D does | Text colour |
|---|---|---|---|
| `01-span.html` | A bridge that carries load | Scrolling builds it in his four steps. Cutting a cable shows self-healing | Charcoal `#2f353b` |
| `02-bench.html` | His tools as machines | Each one is operated to see what the tool does | Mid grey `#48515a` |
| `03-field.html` | One pin per test, 2,184 pins | It is the chart: risk, framework, coverage, failures | Charcoal `#2f353b` |
| `04-rack.html` | A rack of case studies | It is the menu: scroll or tap a tab to pull one up | Mid grey `#48515a` |

## Rules used for all four

From `design-history/README.md`, plus his answers on 22 Dec 2026: text colour mixed across samples,
title "SDET Architect", main goal "Bring me client work".

- Light blue only. No purple, dark blue, dark surfaces or photo of him. Blues are mid-strength, because
  the earlier rounds were judged dull or near-white.
- The 3D must explain something. Take it away and the page should lose information.
- Normal page scrolling. Nothing takes over the scroll wheel or the swipe.
- Phones get their own camera angles and layout, not a shrunk desktop.
- With "reduce motion" on, the scenes hold still. With no WebGL, a still picture replaces them.
- Under 1 MB per page.

Skills were added back. Certifications were left out because the AWS and Docker ones expire. LinkedIn
posts were left out because they are interview-preparation content, aimed at job seekers, not clients.

## Plan, argument against, revision

### 1. Span
- **Plan:** a cable-stayed bridge he builds as you scroll: Start, Shape, Stabilize, Hand over.
- **Against:** "bridge" is a stock metaphor, and a pretty bridge is decoration. Nothing links it to testing.
- **Revision:** made it fail. Cut a cable and the deck sags, traffic is held, a repair unit finds the break,
  fits a new cable, and the repair is reviewed. That is the order his Claude system heals a broken test.
- **Weak spot:** most abstract of the four. A visitor who never cuts a cable sees only a good-looking bridge.

### 2. Bench
- **Plan:** three machines for TestSnapper, cURLCraft Assured and SpliceTap, and an empty stand for the client's tool.
- **Against:** toy machines can look childish to a 55-year-old buyer. The first version did: the recorder looked like a toaster.
- **Revision:** redrew them as one family of sloped consoles with real words on them, and tied every control to
  something the tool really does. Real screenshots sit one tap away.
- **Weak spot:** sells tools better than it sells leadership of a QA team.

### 3. Field
- **Plan:** a field of pins, one for each of the 2,184 end-to-end tests he automated at Cognizant.
- **Against:** pin fields are a familiar WebGL demo. With random waves it is exactly "3D for the namesake".
- **Revision:** every shape now carries meaning: hills are risk, the grid is the framework, the filled area is
  coverage from 40% to 95%, dropped pins are failures with a live count.
- **Weak spot:** the hills and the filled area illustrate the idea. They are not plotted from real project data.

### 4. Rack
- **Plan:** his SpliceTap "stacked cards" motion, made physical as thick panels in a rack.
- **Against:** close to the rejected panel ring and tilt cards, and moving panels make text hard to read.
- **Revision:** panels move only between stops and face the reader squarely when up. All reading text is normal
  page text beside the rack. Tabs on the panels are the navigation.
- **Weak spot:** the quietest of the four. Least memorable, most practical.

### Rejected before building
A cutaway building with a room per service: too close to the bridge, and small isometric rooms turn clumsy on a phone.

## Research

Awwwards, Codrops, NN/g, Dappasol and mdx.so were blocked in the build environment. The points below come from
search-result extracts, not from reading the full articles. Treat them as pointers.

- 3D works when it is the interface or the explanation: [Igloo Inc](https://www.awwwards.com/igloo-inc-case-study.html),
  [Brice Deguigne](https://tympanus.net/codrops/2026/11/25/brice-deguigne-3d-portfolio/),
  [a scroll-driven 3D world](https://tympanus.net/codrops/2026/04/28/more-than-a-portfolio-building-a-scroll-driven-3d-world-with-something-to-say/)
- Restraint and one clear motion idea: [Stefan Vitasovic](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/),
  [GSAP portfolio](https://tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/)
- Don't take over scrolling: [NN/g on scrolljacking](https://www.nngroup.com/articles/scrolljacking-101/),
  [NN/g on parallax](https://www.nngroup.com/articles/parallax-usability/)
- Weight and phone layouts: [Dappasol](https://dappasol.com/guides/best-threejs-websites/),
  [mdx.so](https://mdx.so/blog/best-3d-websites-2026-examples)

TestSnapper and SpliceTap were viewed from the `docs/` source in their repositories, because the live
github.io pages were blocked too.

## Tested

Chromium at 360, 390, 768, 1280 and 1920 px wide: no script errors, no sideways scrolling, no outside
requests on load. The 3D controls were tapped on an emulated phone and respond. Page links point to sections that exist. Reduced motion and no-WebGL modes opened.
Lowest text contrast measured on the page background was 4.57:1 (at 360 px, solid and gradient backgrounds only).

**Not tested:** a real phone, Safari, Firefox, or frame rate. Rendering here was software-only, which says
nothing about smoothness on a device.

## To confirm before any of this goes live

- "What I can build for you" is new wording. The facts are from `design-concepts/CONTENT.md`; the offers are not his words.
- The page asks for client work and names his current employer. Check the employment contract first.
- The headline title is SDET Architect; the career section says Lead SDET.

## Rebuild

`cd design-samples-3d/src && node build.mjs` (Node 18 or later, no install). It writes the four files above.
Shared text is in `content.mjs`. Fonts are read from `design-concepts/assets/fonts`.
To change which parts of three.js are included, edit `vendor/three-entry.js`, then
`npm i three@0.188 esbuild && npx esbuild vendor/three-entry.js --bundle --minify --format=iife --global-name=T --outfile=vendor/three-0.188.iife.js`.
