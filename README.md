# Mohamed Ben Romdhane — Portfolio

Personal portfolio: React 19 + Vite, no UI library. Deployed on Vercel.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build
```

## Edit the content

All text lives in [`src/data.js`](src/data.js): profile, projects (with their case study:
problem, solution, impact), skills, experience and stats. Components in
`src/components/Sections.jsx` only render that data.

Rule for this file: **every number must come from the project itself** (its README, docs
or test suite). Use `"#"` for a missing link — the page then shows "Private repo" or
"Demo coming soon" instead of a dead link.

Project icons: `cart`, `wrench`, `mic`, `chat`, `layers`. Colours: `purple`, `teal`,
`coral`, `blue`.

## Structure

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
vercel.json               security headers (CSP etc.)
```
