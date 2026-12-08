# Design

The visual system of tivecs.my.id, called **Swatch book**. It was taken from the shipped landing page, where five colour bands work like a swatch book and also serve as the navigation.

The design reference is the Swatch book design system artifact: https://claude.ai/artifact/Spy6V5D2HRDowd7VV5QZ5P. If this file and the artifact disagree, ask Zero which one is right.

Everything under **Proposed** below is a guess for future pages (all projects). It is not approved. Do not build it until Zero approves a design and gives a build command (see `CLAUDE.md`).

## Content

- Recruiters come first, freelance clients second.
- Copy is plain and short, in the first person. Never invent bio, projects, dates or metrics. Use bracketed placeholders like `[PROJECT NAME]` until Zero supplies the real thing.
- Colours are always called by their colorcombinations.org names: Sumi, Moegi, Kinari, Eosine Pink, Seashell Pink, Yellow Green, Black.

## Colour

Tokens live in `src/styles/global.css` under `@theme`, so each one is also a Tailwind colour (`bg-sumi`, `text-ink-muted`, and so on).

| Token | Hex | Palette | Use |
| --- | --- | --- | --- |
| `sumi` | #1C1C1C | Moegi & Sumi | Main ink. Experience ground and band. |
| `kinari` | #F8F4E9 | Moegi & Sumi | Page ground. Text on Sumi. |
| `moegi` | #A7C957 | Moegi & Sumi | The one highlight: Resume band, selection, dates on Sumi. |
| `eosine` | #F37F94 | Wada No. 276 | Projects ground and band. |
| `seashell` | #FDD4BD | Wada No. 276 | Contact ground and band. |
| `yellow-green` | #AFD472 | Wada No. 276 | Stack ground and band. |
| `black` | #111314 | Wada No. 276 | Ink on the No. 276 grounds; contact rules. |
| `ink-warm` | #4A3D36 | support | Mono labels and hover ink on Seashell Pink. |
| `ink-moss` | #1F2A17 | support | Quiet text on Yellow Green. |
| `ink-muted` | #4D4A44 | support | Body copy and captions on Kinari. |
| `paper` | #FFFDF7 | support | Reading paper under blog articles, the search box and empty swatches. |

Alpha values used with these colours:

| Use | Value |
| --- | --- |
| Secondary text on Sumi | Kinari at 72% (`rgb(248 244 233 / 0.72)`) |
| Row rules on Kinari | Sumi at 12–18% |
| Row rules on Sumi | Kinari at 12–18% |
| Stack tile ground, and on hover | Sumi at 7%, and at 12% |
| Project shot on hover | #2A2A2A |

Each section owns one ground and a three-colour strip at 3 : 2 : 1:

| Section | Ground | Text | Strip |
| --- | --- | --- | --- |
| Hero | Kinari | Sumi | the five band colours as chips |
| Experience | Sumi | Kinari, Moegi accents | Sumi · Moegi · Kinari |
| Projects | Eosine Pink | Black | Eosine Pink · Seashell Pink · Black |
| Stack | Yellow Green | Black, Ink moss | Yellow Green · Black · Kinari |
| Contact | Seashell Pink | Black, Ink warm | Seashell Pink · Eosine Pink · Moegi |
| Blog | Kinari | Sumi, Ink muted, Moegi accents | Kinari · Moegi · Sumi |

Contrast rules:

- Every text pair in use passes WCAG 4.5:1. Sumi on Kinari is 15.5:1, Moegi on Sumi 9.0:1, Black on Eosine Pink 7.3:1, Ink muted on Kinari 8.0:1.
- Never put Moegi (1.7:1) or Eosine Pink (2.3:1) text on Kinari. On Kinari they are fills only.

Retired: `foreground`, `cta-primary`, `cta-secondary`, `background` and the Geist font. Do not bring them back.

## Type

- **Noto Sans JP** (`--font-tivecs`) for everything people read. Headings are always weight 900 with negative tracking.
- **Noto Sans Mono** (`--font-mono`, `.mono`) only for small labels: hex codes, dates, captions, hints, tags. Never use it for body copy.
- Both are self-hosted through `@fontsource-variable`, so the family names end in " Variable".

| Style | Size | Weight | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| display | clamp(52px, 6.6vw, 104px) | 900 | 0.9 | −0.045em | Name in the hero |
| section-title | clamp(40px, 4.4vw, 64px) | 900 | 1 | −0.04em | Plate headings |
| band-label | clamp(28px, 3.2vw, 52px) | 900 | 1 | −0.02em | Vertical band labels; 22px horizontal on phones |
| contact-value | clamp(20px, 5.4vw, 44px) | 900 | 1.1 | −0.03em | Big contact links |
| lead | clamp(22px, 2.2vw, 32px) | 900 | — | −0.02em | Job title under the name |
| item-title | 26px | 900 | — | −0.015em | Job rows |
| card-title | 19–20px | 900 | — | −0.01em | Project and stack names |
| sub-title | 18px | 900 | — | — | Story rows |
| body | 17px | 500 | 1.65 | — | Hero intro, max 44ch |
| body-small | 15–16px | 400 | 1.6 | — | Row notes, section intros |
| mono-label | 12px mono | 700 | — | +0.02em | Captions, hints |
| mono-date | 13–14px mono | 700 | — | +0.02em | Timeline dates |

## Layout

- Every section is a **plate**: a grid of `4fr | 8fr`, gap `clamp(24px, 4vw, 64px)`, padding `clamp(32px, 5vw, 80px)`. The left column is sticky at `top: 32px`.
- Timeline rows use a 150px date column, then the rest, with a 24px gap.
- The stack grid has 3 columns with an 8px gap (2 on phones). The project grid has 2 columns with a 24px gap and 16:10 shots.
- Spacing in use: 4, 8, 12, 14, 16, 20, 24, 26, 48, 64, 80px.
- Corners are square everywhere. There are no shadows. Separation comes from colour grounds and rules: 1px at 12–18% ink, or 2px solid.
- Focus is a 3px `currentColor` outline, offset −6px inside bands and rows.
- Breakpoint is 900px. Below it, plates stack, bands become 56px rows with horizontal labels, palette names and strips hide, and the stack grid drops to 2 columns.

## Icons

- Phosphor icons in **bold** weight, inlined as SVG with `fill="currentColor"`, from `src/data/graphics.ts`. Mark them `aria-hidden="true"` when a label sits beside them.
- Sizes: 16 for group labels, 22 for bands, 28 for contact rows, 36 for the link arrow.
- Tech logos come from Simple Icons and Devicon, at 40px in one ink colour. They always sit next to their name, because recruiters may not know a logo.

## Components (live)

- **Band nav**: the five bands in a fixed order: Experience (Sumi), Projects (Eosine Pink), Stack (Yellow Green), Contact Me (Seashell Pink), Resume (Moegi). Each has a 22px icon, a mono hint and a vertical label. Hover or focus grows a band to `flex-grow: 2.8`.
- **Section header**: a 110px strip in the section's colours at 3:2:1, then a mono caption, the section title and an intro.
- **Timeline row**: job rows (26px title, 26px padding) and story rows (18px title, 16px padding), split by a 2px Moegi rule.
- **Project card** (text-led, no screenshots: the work is internal): a Seashell panel on the Eosine plate with a status badge (Black on Seashell), a mono where · when line, name, summary, "My part" and a mono stack line. The first featured project spans the full width with a 7:5 inner split. On hover the panel lightens toward Paper, the name gets an Eosine underline and the corner arrow nudges. A black "See all N projects" button links to /projects.
- **Stack tile**: a logo and a name on a 7% ink tint, 16px padding, with a 12px mono "where used" label (Work, Internship, Capstone, Personal, Learning) under the name.
- **Job entry**: the note, optional contribution bullets with Moegi markers, and a "Case study: X" or "Project: X" link per project, underlined in Moegi.
- **Contact row**: a 2px Black rule, icon, mono label, big value and an arrow. On hover the ink turns warm and the arrow nudges.
- **Palette chip**: a 20px swatch with its mono name.

## Motion

Motion is CSS only, with no library. Everything is visible by default, and motion is added only inside `prefers-reduced-motion: no-preference`.

| Moment | Timing |
| --- | --- |
| Easing | `--ease-out-expo`: `cubic-bezier(0.16, 1, 0.3, 1)` |
| Band lay-down on load | 0.75s clip-path wipe up, 70ms apart. On phones it wipes right in 0.6s, 50ms apart. |
| Name settle | 0.7s rise of 14px plus fade, 90ms apart, after 300ms |
| Band grow | 0.6s |
| Hint and arrow | 0.3s, arrow moves 4px up and right |
| Colour hovers | 0.2–0.25s |
| Section strip draw | Scroll-linked `scaleX` from the left, inside `@supports (animation-timeline: view())` |

With reduced motion, colour and focus feedback stay; band growth, arrow nudges, the load sequence and smooth scroll are dropped. Each page gets one authored moment, the lay-down on load. Everything else is small feedback.

## Components (blog, 404, header and footer)

Approved by Zero on 2026-12-07 and built:

- **Hero shortcuts**: a 2px Sumi rule, then Blog, GitHub, LinkedIn and Email as 16px/900 links with 20px icons. Replaces the old palette chips. Two columns on phones.
- **Site header** (every page but the landing): name with five mini swatches, then the bands laid flat as tabs (Experience, Projects, Stack, Contact, Blog on Kinari, Resume). The current page gets a 4px Sumi underline. Two rows of three on phones.
- **Site footer**: Sumi ground, name and role line, links, and the five-colour strip along the bottom edge. The landing links to Blog, Resume and Back to top; other pages link to GitHub, LinkedIn and Email.
- **Buttons**: 48px, square. Primary is Sumi and turns Moegi on hover; outline is a 2px Sumi inset. Full width and stacked on phones.
- **Tags** (mono, 28px, 1px outline) and **filter chips** (mono, 36px; pressed is Sumi).
- **Search box**: 52px on Paper with a 2px Sumi inset; a 3px Moegi ring on focus; "/" focuses it.
- **Post row**: 150px date column, 26px/900 title (the newest post up to 40px), description, tags, arrow. Grouped by year under a 2px Moegi rule.
- **Article**: sticky facts, "On this page" list with a Moegi marker on the current section, Paper body at 18px/1.75 and 68ch, Sumi code blocks with a language label, blockquotes as a full Moegi callout, older and newer links.
- **Empty swatch**: a hatched, empty swatch card used by the blog empty states and the 404 page ("This page isn't in the book").
- External links open in a new tab, with a screen-reader note.

Motion added: a Moegi reading-progress bar tied to scroll on articles (only where `animation-timeline: scroll()` is supported and motion is allowed), and header tabs widen on hover on desktop.

## Components (projects and case studies)

Approved by Zero on 2026-12-07 and built. Projects live in `src/content/projects/*.md`; empty fields are hidden, never shown as placeholders.

- **All projects page**: Seashell ground, Eosine · Seashell · Black strip, a count line. Rows: 110px period column, name (the first up to 48px), summary, "My part", then a 220px mono spec column (status badge, where, stack) and an arrow. A row links only when its case study is written; otherwise it is a plain row with an anchor (`/projects/#slug`). No filters.
- **Case study**: an Eosine cover with the back link, title, lede and a Seashell spec sheet (Status with a Moegi dot, Role, Where, When, Team, Stack tags). Below, a Seashell plate with "On this page" (Eosine marker) and a Paper body. Optional note box, "I did" (Black) beside "The team did" (tint), the markdown body, and a delivery track (done = Black, now = Eosine with a "Now" badge, next = 20% Black). Markdown tables read as the decisions table: mono header, first column bold; on phones each row stacks with its column names. Related links: the experience entry and the next project.

## Landing, recruiter cut

Approved by Zero on 2026-12-08 and built. Every spot a recruiter reads carries information about Zero, not about the palette.

- **Band tops** preview their section in mono (employer and tenure, project count, main stack, availability) instead of colour names and hex codes. On phones the bands are one row of short tabs (12px labels) so the name comes first.
- **Hero**: a Moegi-dot "Open to Software Engineer roles" line top-left; "Software Engineer at PT. LEN Industri"; a bold two-line story (19–23px/700) in place of the focus line and summary; three proof columns (mono label, 15px text) under a 2px Sumi rule; a primary "Email me" button, "Download resume" (outline) and GitHub/LinkedIn text links.
- **Section headers** keep the colour strips but drop the colour names; the palette credit moves to the footer.
- **Stack** is grouped by use: At work now, Shipped in projects, Learning now.
- **Contact** opens with a pitch: "Looking for a Software Engineer?" and the roles Zero is open to.
- **Links with nothing behind them are hidden**: Resume (band, button, header tab, footer) until `public/resume.pdf` exists; the landing's Blog links until the first post.

## Page transitions

Cross-document view transitions (`@view-transition`), CSS only plus a small `pagereveal` script. Chrome, Edge and Safari 18.2+ animate natively (Safari without the Navigation API decides the wipe from the referrer). Browsers without page-to-page view transitions (Firefox, Zen, Samsung Internet) get a script fallback: the leaving page slides the destination colour up (0.3s), navigates, and the new page slides it away. Within a section those browsers switch instantly. The wipe panel has an 8px Sumi leading edge (inset top shadow) so it stays visible when it slides over a section of the same colour, such as Projects pink over the landing's pink Projects plate.

- **Swatch wipe**, 0.7s, `cubic-bezier(0.65, 0, 0.35, 1)`: only when moving between Home, Projects and Blog. The destination's colour (Sumi, Eosine Pink, Moegi) sweeps up, holds, and leaves upward; the page swaps underneath at 45%.
- **Fade**, 0.2s: inside a section, on Back and Forward, on reload, and always under reduced motion.
