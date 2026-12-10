# Mohamed Ben Romdhane — Portfolio

**Live:** https://mbr-pf.vercel.app

Full-stack & AI engineer from Tunisia. This site presents my projects as short case studies —
the problem, how it was built, and what the tests and held-out data say — plus my experience,
skills and CV.

![Portfolio home page](docs/home.png)

## Projects on the site

| Project | What it is | Links |
|---|---|---|
| **Cedarline** | Full-stack e-commerce: React, Node.js gateway, Spring Boot API, Stripe; 110 tests | [demo](https://cedarline-jet.vercel.app) |
| **Emka FixPro** | Industrial maintenance platform with AI breakdown analysis; web + mobile | [code](https://github.com/Mohamedbr-Dev/emka-fixPro) · [demo](https://emka-fixpro.vercel.app) |
| **Your First Week** | A junior developer's first week at a startup, as a browser game; English + Arabic | [code](https://github.com/Mohamedbr-Dev/first-week) · [demo](https://first-week-demo.vercel.app) |
| **VoxDB** | A small-business app you run by speaking Tunisian Arabic | — |
| **Sada · صدى** | Arabic sentiment analysis with fine-tuned AraBERT | [code](https://github.com/Mohamedbr-Dev/arabic-sentiment-analysis) · [demo](https://medtn12-arabic-sentiment-analysis.static.hf.space) |
| **DevPath** | Gamified, adaptive learning path for developers | — |

## Built with

React 19 and Vite, no UI library: hand-written CSS, a canvas particle background, scroll reveals,
optional UI sounds (off until the first click), `prefers-reduced-motion` respected, and strict
security headers (CSP) on Vercel.

---

## Development

### Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

### Edit the content

All text lives in [`src/data.js`](src/data.js): profile, projects (with their case study:
problem, solution, impact), skills, experience and stats. Components in
`src/components/Sections.jsx` only render that data.

Rule for this file: **every number must come from the project itself** (its README, docs
or test suite). Use `"#"` for a missing link — the page then shows "Private repo" or
"Demo coming soon" instead of a dead link.

Project icons: `cart`, `wrench`, `mic`, `chat`, `layers`, `code`. Colours: `purple`, `teal`,
`coral`, `blue`.

### Structure

```
src/
  data.js                 content
  components/Sections.jsx page sections and the project modal
  components/SoundSettings.jsx
  hooks/useAnimations.js  cursor, particles, reveal, counters, tilt
  hooks/useSound.js       UI sounds (off until the first click, mute saved)
  soundContext.js
public/
  cv.pdf, favicon.svg, audio/
tools/make_cv.py          regenerates public/cv.pdf
docs/                     README screenshot
vercel.json               security headers (CSP etc.)
```
