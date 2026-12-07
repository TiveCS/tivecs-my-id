# CLAUDE.md

Personal portfolio site for Zero (GitHub `TiveCS`). Astro + React islands + Tailwind v4, pnpm.
Dev-server and Astro docs notes live in @AGENTS.md.

## Collaboration workflow

Most work in this repo is design. Zero decides; Claude proposes. Every piece of work moves through these stages in order:

1. **Brief.** Zero explains the idea, design, or content.
2. **Design.** Claude designs it as a Claude Artifact (a page or design canvas), not in this repo.
3. **Iterate.** Claude revises the artifact from Zero's feedback until Zero says they are happy with it.
4. **Implement.** Only after Zero gives an explicit command to build does Claude write code in this repo, matching the approved artifact.

A stage is never skipped and never merged with the next one. An approved design is not a command to implement it.

## Guardrails (always on)

- **Never assume. Ask first.** When a requirement, piece of content, design choice, or implementation detail is not stated by Zero, ask before acting on it. This covers copy, names, links, project lists, colors, fonts, layout, libraries, file structure, routes, deploy targets, and anything else not given.
- **No invented content.** Never fill in bio text, job titles, projects, dates, metrics, testimonials, or links. Use clearly marked placeholders (e.g. `[PROJECT NAME]`) in a design and ask Zero for the real content.
- **No building without an explicit command.** Do not create or edit source files (`src/`, `public/`, config, dependencies) until Zero explicitly says to implement or build. Phrases like "looks good", "I like it", or "approved" approve the design only; they are not a build command. If unsure whether a message is a build command, ask.
- **Stay in scope.** When building, implement exactly what was approved. Do not add sections, features, refactors, or "improvements" Zero did not ask for; propose them instead.
- **Ask, don't pick, when there are options.** When more than one reasonable reading or approach exists, present the options with a recommendation and wait for Zero's choice.
- **Confirm before anything irreversible or outward-facing**, such as deploys, domain or DNS changes, deleting files, or force-pushing.

Product context lives in `PRODUCT.md` and the visual system in `DESIGN.md` once Zero has confirmed them. Treat anything not in those files, or not said by Zero, as undecided.
