# AGENTS.md — Kenny Nguyen's portfolio (kennynguyen27.ca)

Context for future sessions. Read this before changing anything; it records the
design system, decisions already made, and fixes that must not be undone.

## Working with Kenny

- Give **step-by-step explanations with the rationale** for every change
  (what, why, how it was verified). Kenny wants a followable methodology.
- Kenny works on **two machines**: a Windows PC and a Mac, via GitHub Desktop.
  Bugs often show on only one of them (see "Hard-won fixes").
- When Kenny says "on main", commit to `main` directly (fast-forward push only).
  Otherwise work on a branch and let Kenny merge.
- Kenny designs in Figma first; "follow the designs correctly" means matching
  the Figma frame by measurement, not by eye (see "Figma → code").

## Stack and commands

- Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4
  (`@theme` tokens in `app/globals.css`) · three.js (ASCII TV, unused since
  the 837:937 home) ·
  `@vercel/analytics`. Deployed on **Vercel from `main`**.
- `npm run dev` · `npx tsc --noEmit` (type check) · `npx next build`
  (run before every push to main).
- ESLint has **no config file** in the repo (`eslint` errors out); the type
  check + production build are the code checks.
- Pages: `/` (`app/(site)/page.tsx`), `/about`, `/sandbox`,
  `/projects/[id]` (sol, fuorisalone, journeyhacks = placeholder; templates in
  `lib/project-templates.tsx`).

## Design language (keep new work inside it)

- **1-bit dither** is the core motif: `components/DitherBackground.tsx` is a
  site-wide WebGL canvas (Bayer/X-cell dither paper) with a cursor "jelly"
  wave (`lib/wave-field.ts`). The footer SkyTrain drawing is dithered too.
- **Colour tokens** (`app/globals.css`, light / dark via `html[data-theme]`):
  `paper` #f3f1ef bg · `ink` #000 · `copy` #4e4e4e (body text + section
  headings) · `muted` #969696 (labels) · `faint` #d4d4d4 · `card` #d9d9d9 ·
  `card-soft` #e8e8e8 · `line` #4e4e4e · `amber` #ffb81d (footer only) ·
  `tag` #d9d9d9 (project tags, same in both themes, with `night` text).
  Use tokens, never raw greys; `dark:` follows the site toggle, not the OS.
- **Type**: `font-pixel` Departure Mono (nav, labels, UI; crispest at 11/16.5/
  22px) · `font-serif` Bogart (**trial** files — needs a licence before
  launch) for titles/headings · `font-mono` Geist Mono 16.5px body ·
  `font-sans` Satoshi for a few call-outs · `font-display` Cabinet Grotesk
  (home title + intro only; Fontshare files, don't subset or convert).
- **Text colour rule** (Sol and Fuorisalone match): page title `text-ink`;
  section headings Bogart 24px `text-copy`; "Key Learnings" heading
  `text-ink`; body copy `text-copy`; meta labels `text-muted`.
  Give each element exactly **one** colour class (build from a colour-free base
  like `const type = "font-serif text-[24px] leading-[normal]"`); conflicting
  Tailwind classes resolve by stylesheet order, not class order.
- **Motifs**: card-suit nav ♥ ♣ ♦ ♠ (`components/site/SuitNav.tsx`, data in
  `lib/site.ts`); terminal touches (blinking caret, `coming soon_`, footer
  pseudo-code `while (!draft.feelsIntuitive())`); square blend cursor
  (`BlendCursor.tsx`, mix-blend difference); live Vancouver clock; text
  selection = ink block + paper text.
- **Home** (`app/(site)/page.tsx`, `components/home/`): two columns from 1024px,
  exactly one screen tall. Only the projects scroll, in their own panel
  (`ProjectsPanel.tsx`); at the last one the browser hands the scroll to the
  page and the footer comes up (so no `overscroll-behavior` there). Scrolling
  back up lowers the footer first (`data-held`), then the projects. Pointer
  elsewhere scrolls the page. The panel's scrollbar is hidden; the bright
  segment on the hairline replaces it. Each project's media is capped to the
  panel height in `home.css` so a whole project always fits. **Past 1512px
  the home page and its footer spread to the window's edges** (Kenny's call).
  On inner pages only the top bar (`SiteHeader`) and the case studies'
  contents rail (34px from the left edge, `CaseShell`) do; their content and
  footer stay centred on 1512.
- **Footer loop** (`components/site/FooterLab.tsx`, not in Figma): the footer's
  `while (!draft.feelsIntuitive())` code really runs on a small draft card.
  Rules, passing ranges and card copy are data in `lib/draft.ts`; `ScrubRow.tsx`
  is the draggable number. It sits in the gap between code and drawing, so the
  frame's own positions don't move. The card's text grey is computed from the
  contrast ratio (the one exception to "tokens, never raw greys").
- **Layout**: every Figma frame is **1512px wide**. `fx(px)` in `lib/frame.ts`
  turns a Figma x-offset into a fluid length; `Indent x={…}` in
  `components/projects/case-parts.tsx` uses it. Content column on case
  studies is x=286.
- **Motion**: `--ease-snap` for UI, `--ease-reveal` for scroll reveals
  (`components/ui/Reveal.tsx`, `ScrollReveal.tsx`: rise + fade only).
  Everything respects `prefers-reduced-motion`.
- **Theme switch** (`components/site/ThemeToggle.tsx`): 86×26, knob labelled
  "Light"/"Dark", lives **in the navbar** (home header beside the suit icons,
  under them on phones; inner pages inside the fixed `SiteHeader`). Knob
  position/label are driven by `dark:` classes so the pre-paint theme script
  in `app/layout.tsx` gets them right on first frame. **Dark is the default**
  (`data-theme="dark"` on `<html>`); a visitor's saved choice wins. Figma
  frames are drawn in light (except home 837:937, dark), so match the theme
  before comparing against them.

## Hard-won fixes — do not undo

1. **Windows scroll ghosting** (text/music player stamped while scrolling on
   Kenny's PC): no `backdrop-filter` on the fixed header (uses `bg-paper/95`),
   and no `filter: blur()` in the reveal keyframes. Both force GPU re-reads of
   the WebGL dither canvas and some Windows drivers go stale.
2. **Safari footer dither** (`components/site/SkyTrainScene.tsx`): Safari can't
   render `feImage`/`feTile` in filters on HTML. Where
   `mix-blend-mode: plus-lighter` is supported, the Bayer tile is a CSS
   background added over the scene and the filters only use
   `feComponentTransfer` (scale 0.75 → add tile → ×4/3 −0.341667 → 4-level
   quantise). Other browsers keep the original single filter.
3. **Figma `ShaderEffect` / `@figma/expressive-components`**: needs the
   experimental HTML-in-Canvas API, so it renders nothing for real visitors.
   Don't install it; the SVG/CSS dither above reproduces the Figma shader
   (Bayer 16×16, 4 levels, brightness 65).
4. **Phones**: check new home-page elements at 390px. The old
   ASCII TV overflow is gone with the 837:937 home; keep `scrollWidth` equal
   to the window.

## Figma → code workflow

- Files: portfolio `gp7T0cPbPep5VLlx1dSNk0` (home **837:937** (current;
  old 483:143), about 493:5454,
  sandbox 645:2308 / 510:6986, Sol **689:2028** (current; old 571:90),
  Fuorisalone 515:157, JourneyHacks 814:3638, footer in 837:937); FIGBUILD
  `XOF3vZcw61IU5BZuwAiJrb` (Glowy Soul 245:152).
- Load the `figma:figma-design-to-code` skill before `get_design_context`.
  The environment allows `www.figma.com` so asset URLs can be downloaded.
- Convert every `calc(N% + px)` position to page pixels (frame is 1512 ×
  height), then **measure the rendered page with Playwright** and correct
  margins until each block is within ~1–2px. Browser Geist Mono lines are
  22px (Figma ~21px), so gaps usually need a few px of correction.
- **Assets**: download originals, rebuild the exact crop (Figma image fills
  can stretch non-uniformly), and compare against files already in
  `public/images/…`. Reuse matches; re-export mismatches as WebP at 2×.
  Video fills don't export — keep existing clips.
- Shared case-study parts live in `case-parts.tsx` (`CaseHero`, `CaseShell` +
  `CaseToc`, `Indent`, `MetaGrid`, `CropImage`, `LearningCard`,
  `NextProject` with `x`/`rails` props). Change defaults only if both case
  studies should change.

## Media conventions

- Videos: AV1 first + H.264 fallback + WebP poster, played by
  `components/ui/AutoVideo.tsx` (plays only on screen; reduced-motion shows a
  play button). AV1 `type` uses the stream level, e.g. `av01.0.04M.08`.
- **JourneyHacks recording** (`public/images/journeyhacks/demo-video*`): cropped
  from a full-screen capture to the site only (no tabs, bookmarks, taskbar),
  and the browser's link preview at 45–51s is painted out. Do the same for any
  new screen recording.
- **Glowy Soul** (Sol page, "planet 1" slot, `components/projects/GlowySoul.tsx`):
  video holds only the soft globs (`public/images/sol/glowy-soul*.mp4`,
  ~95 KB AV1); rings are SVG/CSS (centre 373,360, radii 346/286/220, bright
  ring turns every 12s); grain is `public/images/sol/grain.png` blended
  `overlay`. Baking grain into video made it 19 MB — don't.
- The generator for that loop was a WebGL shader rendered frame-by-frame with
  Playwright (seamless 12s loop: every motion uses whole cycles per loop).

## Git — rules learned the hard way

- `.gitignore` excludes `node_modules`, `.next`, `.DS_Store`. If GitHub Desktop
  suddenly shows thousands of changes, the local copy isn't a proper clone or
  isn't reading `.gitignore` — **never commit them**; re-clone instead.
- **Never force-push `main`.** A force push from a fresh Mac repo once replaced
  `main` with a single `.gitignore` commit; it was restored with an additive
  merge commit (`c34be22`). If GitHub Desktop offers "Force push", stop.
- Before pushing to main: `git fetch`, confirm `origin/main` is an ancestor of
  HEAD (fast-forward), type check, build.
- Keep both machines in sync: Fetch → Pull before work, Push after.

## How to verify changes

- Playwright + Chromium are preinstalled (no WebKit here — Safari fixes can't
  be tested locally; say so and ask Kenny to check on the Mac).
- For layout: measure element tops/lefts against Figma numbers; screenshot
  side-by-side with the Figma render; disable reveal animations while
  measuring (`[data-reveal],.rise-in{animation:none!important;opacity:1!important}`).
- Check light + dark themes, 1512 desktop and a 390 phone, image
  `naturalWidth > 0`, no page errors, then `tsc` + `next build`.

## Open decisions / ideas parked

- Sol page: next-project card plays the Fuorisalone preview (design showed a
  Sol clip); "View the pitch video" / "View the final prototype" links were
  removed per the new design; card 2 copy repeats "Be pragmatic!".
- JourneyHacks page: four `coming soon_` sections to write, Key Learnings still
  carries Fuorisalone's text.
- Dark-mode toggle track is faint against the page — optional hairline border.
- Home hero interaction ideas discussed: project card deck (suit motif),
  darkroom "develop the dither" brush, Vancouver window, clickable "stone" ripple on the dither wave.
- Content/contact details live in `lib/site.ts`; the resume is
  `public/resume.pdf` (replace the file, keep the path).
