# SAKAT

Dynamic website — Astro + Sanity CMS.

> SAKAT — / ˈsaː.kat / — injuries. damage. the broken thing that persists.

## Architecture

- **Frontend:** [Astro](https://astro.build) — builds static HTML at deploy time, pulls dynamic content from the CMS
- **CMS:** [Sanity.io](https://sanity.io) — editable content (drops, archive, tattoo portfolio, tracks)
- **Forms:** Netlify Forms — submissions arrive by email, manual review only
- **Hosting:** Vercel, Netlify, or Cloudflare Pages (any static host works)

The site **still works without Sanity configured** — every page gracefully falls back to placeholders. You can deploy immediately and add CMS content later.

## Project structure

```
sakat-astro/
├── src/
│   ├── layouts/Base.astro       shared head + cursor + nav overlay
│   ├── components/Placeholder.astro
│   ├── pages/
│   │   ├── index.astro          /         entry
│   │   ├── archive.astro        /archive  sold-out figures (dynamic)
│   │   ├── tattoo.astro         /tattoo   SKIN — tattoo portfolio (dynamic)
│   │   ├── apply.astro          /apply    THE FORM (Netlify Forms)
│   │   ├── drop.astro           /drop     state-driven release page (dynamic)
│   │   └── sound.astro          /sound    music (dynamic)
│   ├── lib/sanity.js            Sanity client + GROQ queries
│   └── styles/global.css
├── sanity/                      Sanity Studio (CMS admin)
│   ├── schemas/
│   │   ├── drop.js
│   │   ├── archiveFigure.js
│   │   ├── tattoo.js
│   │   ├── track.js
│   │   └── siteSettings.js
│   ├── sanity.config.js
│   └── sanity.cli.js
├── public/script.js             cursor + nav + form + drop-crack
├── .env.example
├── astro.config.mjs
└── package.json
```

## Running locally

Prerequisites: Node.js ≥ 18 (`node -v` to check — install from https://nodejs.org if missing).

### 1. Install dependencies

```bash
cd sakat-astro
npm install
cd sanity && npm install && cd ..
```

### 2. First run — without CMS

```bash
cp .env.example .env
npm run dev
```

Open http://localhost:4321. The site works, showing placeholder images everywhere. Form submissions need Netlify.

### 3. Connect Sanity (to actually use dynamic content)

Create a free account at https://www.sanity.io and create a new project. Then:

```bash
cd sanity
npx sanity init --env
```

Pick your project, accept defaults. Copy the project ID into the root `.env`:

```
PUBLIC_SANITY_PROJECT_ID=abc123xyz
PUBLIC_SANITY_DATASET=production
```

### 4. Run the Studio locally

```bash
npm run sanity
```

Opens at http://localhost:3333 — the admin panel. Create a Drop, add archive figures, upload tattoo photos, add tracks.

### 5. See content in the site

Astro dev server (port 4321) picks up from Sanity automatically. Refresh — placeholders become real content.

## Deploying to production

### Vercel (recommended)

1. Push this folder to a GitHub repo
2. Go to https://vercel.com/new, import it
3. Under **Environment Variables**, add:
   - `PUBLIC_SANITY_PROJECT_ID` = your project ID
   - `PUBLIC_SANITY_DATASET` = `production`
4. Deploy. Live in ~30 seconds.

Every git push triggers an automatic rebuild.

### Netlify

1. Push to GitHub
2. Go to https://app.netlify.com/start, connect the repo
3. Build command: `npm run build` — Publish directory: `dist`
4. Under **Environment variables**, add the two `PUBLIC_SANITY_*` vars
5. Deploy

**Bonus:** the `/apply` form automatically wires into Netlify Forms. Configure email notifications at `Site settings → Forms → Form notifications`.

### Cloudflare Pages

Connect the repo at https://pages.cloudflare.com, build command `npm run build`, output directory `dist`, add env vars.

### Deploy the Sanity Studio

Option A — Host on Sanity's free hosting:

```bash
cd sanity
npx sanity deploy
```

Pick a subdomain like `sakat.sanity.studio`. The artist logs in there to edit content.

Option B — Only run the Studio locally when editing (`npm run sanity`).

Option A is the right answer unless the artist is comfortable with the terminal.

## Content editing workflow

1. Artist goes to `sakat.sanity.studio`, logs in
2. Edits a Drop, uploads an Archive Figure, adds a Tattoo — whatever
3. Hits Publish
4. Set up a deploy hook on Vercel/Netlify so the site auto-rebuilds within ~30 seconds of Publish. In Sanity: `API → Webhooks → Add webhook`, point at your deploy hook URL

If no webhook is set up, the site rebuilds on the next git push instead.

## The four states of the Drop page

Set by the `State` field in the Studio. The whole layout changes based on this:

| State | What users see |
|------|----------------|
| **Pre-announcement** | Only the message ("Something is being made."). No image, no date. |
| **Teaser** | Message + date + blurred teaser image + metadata + waitlist link |
| **Live** | Clear images + "Available now." + CTA to acquire |
| **Sold out** | "Released. Acquired. No longer available." + redirect to Archive |

No code changes between states — just flip a dropdown in the Studio.

## The form

Pre-wired to Netlify Forms. Once deployed on Netlify:

- Submissions appear in `Site → Forms → sakat-application`
- Configure email forwarding at `Site settings → Forms → Form notifications`
- No auto-response is sent (per the blueprint — manual review only)

To use Formspree instead (e.g. if deploying on Vercel), in `src/pages/apply.astro` change the `<form>` tag to:

```html
<form id="applyForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST" novalidate>
```

And delete the two hidden Netlify inputs.

## The hover effects (home page)

Built into the three triage cells — pure CSS + SVG, no JS libraries:

- **SKIN** — jagged red line draws across the cell in `steps(40)` timing, like a tattoo needle's mechanical motion. A small ink bleed pulses at the entry point.
- **DROP** — cracks radiate from an impact point on hover. Clicking triggers a shake, the cracks flash bright, the cell rotates and falls off-screen before navigating.
- **SOUND** — equalizer bars pulse like bass frequencies. Two concentric rings expand outward from a speaker origin.

All three respect `prefers-reduced-motion`.

## Colour palette

```
--bg:            #080808     near-black
--bg-elevated:   #141414     panels
--border:        #2A2A2A     dividers
--text:          #E8E8E8     off-white
--blood:         #8B0000     primary accent
--blood-bright:  #C0392B     hover / interaction
--acid:          #F0E040     used once (form received)
```

## Typography

Loaded from Google Fonts: **Big Shoulders Display 900** (display), **JetBrains Mono** (body/UI), **Instrument Serif** italic (poetic fragments).

To self-host for GDPR, download the .woff2 files to `public/fonts/` and replace the `<link>` in `src/layouts/Base.astro` with a local `@font-face`.

## npm commands

```bash
npm run dev              # Astro dev server (localhost:4321)
npm run build            # production build → dist/
npm run preview          # preview production build locally
npm run sanity           # Sanity Studio dev (localhost:3333)
npm run sanity:deploy    # deploy Studio to sakat.sanity.studio
```

## Phase 2 checklist

- [ ] Final SAKAT logotype (or keep current typeset version)
- [ ] Archive photography — min. 4 high-res figures (upload via Studio)
- [ ] Tattoo portfolio — 4–8 selected works
- [ ] Music — fill out Track documents + Site Settings → Sound links
- [ ] Form submission email (configure in Netlify)
- [ ] Domain decision (sakat.studio / sakat.art / other)
- [ ] Artist bio (optional — can add as a new Sanity schema later)

---

*SAKAT — the broken thing that persists.*
