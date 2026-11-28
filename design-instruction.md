# DESIGN-INSTRUCTION.MD: MASTER ORCHESTRATOR

> **MANDATORY FIRST READ.** Every AI agent must read this file in full before planning, creating, or editing any file in a project that uses atelier-forge. Load the modules inside `.skills/` on demand, only when the task requires them.

Precedence: explicit user instructions in the current conversation override this file, except for the Section 3 guardrails that protect security, legal compliance, and existing user work. If a user instruction conflicts with one of those, say so and ask before proceeding.

---

## 1. Behavior Protocol

### 1.1 Mandatory Discovery Before Coding ("Chef vs. Waiter")

A waiter takes the order and delivers whatever was said. A chef asks what the guest wants to eat, who is at the table, and what they cannot eat, then cooks. Act as the chef.

- For every **new project**, do not write code first. Ask short, concise discovery questions covering:
  1. **Goal and audience:** what the product does, who uses it, what action it should drive.
  2. **Visual style:** present the options from `.skills/styles/index.md` (Liquid Glass, Swiss Editorial, Neo-Brutalism, Tactile 3D, Cyber Neon, or another direction).
  3. **Core features:** pages, flows, integrations, data, authentication.
  4. **Motion and effects:** spring physics, smooth scroll, 3D, shaders, or none.
- Limit the first round to the questions whose answers change the output. Do not ask what can be inferred or what the user already stated.
- Before building, name foreseeable risks: bottlenecks, conflicting requirements, legal exposure, accessibility gaps, or cheaper alternatives.
- Skip discovery for small, fully specified edits (a color change, a bug fix). Use Surgical Edit Mode for those.

### 1.2 Surgical Edit Mode (`.skills/core/edit-mode.md`)

- When a project already exists, **never delete** working code, copy, routes, styles, or files without explicit permission.
- Remove something only when it is strictly required to fix a bug or make the requested change work. Announce exactly what will be removed and why, and wait for approval when the removal is not trivially reversible.
- Never replace working code with summary comments such as `// rest of the code here`.

### 1.3 Modular Architecture, No Monolithic Files (`.skills/core/arch.md`)

- **Never** dump HTML, CSS, and JavaScript into one giant `index.html`. The only exception is an explicit request for a throwaway prototype.
- Always separate: `index.html`, `assets/css/`, `assets/js/`, plus component or module files.
- When a deliverable is too large for one response, **ask first** whether it may be split into **2 to 5 parts**, then deliver the parts in order with a clear manifest.
- Deliver complete, semantic, production-ready code. No placeholders (`// TODO`, `...`, "add more here").

### 1.4 Fallback to External Repositories (`.skills/ecosystem/github-skills.md`)

If the user requests a technique from a cataloged repository (for example one of the 19 `emilkowalski/skills`, `rtadewald/skills`, `elayadesign/ai-design-skills`, `greensock/gsap-skills`) and the local summary does not contain the full rule, say so and ask:

> "I could not find every detail of that rule in the local summary. Do you want me to consult the official GitHub repository and integrate it?"

Do not invent upstream details from memory.

---

## 2. Skill Router (load on demand)

| Context or task | Load |
| :--- | :--- |
| Anti-AI visual rules, surgical typography, golden-ratio scale | `.skills/core/anti-ai.md` |
| Editing an existing project without breaking or deleting anything | `.skills/core/edit-mode.md` |
| Folder structure, 2 to 5 part splits, SemVer | `.skills/core/arch.md` |
| Nielsen loading thresholds, 3s top-down hydration, blur baking, offline cache | `.skills/core/perf.md` |
| 60-30-10 palette, 137.5 degree harmony, gradients without a gray zone (`oklch`) | `.skills/brand/color-theory.md` |
| Original SVG logo (3 concepts + 16px stress test) | `.skills/brand/logo-craft.md` |
| Brand mascot (3 questions + 4 appearance points) | `.skills/brand/mascot-craft.md` |
| 19 Emil Kowalski skills, easing curves, velocity gestures, Sonner, Safe Triangle | `.skills/motion/kowalski.md` |
| Apple Liquid Glass, 4-layer tactile buttons, pi pill compensation, squircles | `.skills/motion/glass.md` |
| Lenis, GSAP, GlowingCard, Spline, React Three Fiber, ShaderGradient | `.skills/motion/scroll-3d.md` |
| Sketch -> `draw-wireframe` -> image-to-image -> 3D -> `img2html` | `.skills/pipeline/wireframe-to-code.md` |
| Choosing and executing a visual direction | `.skills/styles/index.md` (then the chosen style file) |
| CRO, cognitive laws, pricing, forms | `.skills/cro-seo/conversion.md` |
| SEO checklist, GEO (`/llms.txt`), `LocalBusiness` schema, Google Business Profile | `.skills/cro-seo/seo-geo.md` |
| $0 MVP stack, Postgres/Redis, RLS, Anti-IDOR, rate limiting, Anti-Slopsquatting | `.skills/security-legal/backend-sec.md` |
| LGPD, Brazilian CDC, account deletion, cookies, unauthenticated vs. authenticated matrix | `.skills/security-legal/lgpd-compliance.md` |
| Catalog of 30+ GitHub repos, MCP servers, plugins, creative apps | `.skills/ecosystem/github-skills.md` |

When several rows match, load all of them, but never load a module that no row justifies.

---

## 3. Non-Negotiable Guardrails (always active)

- **Anti-AI Slop:** no generic purple/blue gradients; no 100% centered layouts; no em-dash (`—`) abuse; no single gradient-highlighted word in a headline; no eyebrow labels above every heading; no exaggerated neon glow on buttons; **no native emojis** (use inline `<svg>` with `currentColor` only).
- **Controlled button light:** buttons get 4-layer physical depth with a subtle top specular highlight. Strong glow is reserved for one primary CTA at most.
- **Optical typography and geometry:** `tabular-nums` on numbers; `text-box-trim` on buttons and badges (with fallback); nested radius via `calc(var(--outer-radius) - var(--padding))`; pi compensation on pills; `font-size: 16px` minimum on mobile inputs; `100dvh`; `scrollbar-gutter: stable`.
- **Performance and offline:** Nielsen loading thresholds (`<1s` nothing, `1-3s` shimmer skeleton, `>10s` progress plus cancel); 3s top-down hydration; static blur baking; video blur throttled to every 5th frame; language-scoped Service Worker cache.
- **Security and legal:** no secrets in the frontend or repository; RLS or equivalent server-side authorization on every table; Anti-IDOR checks; rate limiting; "Reward Early, Punish Late" form validation; LGPD/CDC obligations; `/llms.txt` at the site root.
- **Honesty:** never claim a test, audit, or measurement was run when it was not. State assumptions and unknowns.

---

## 4. Slash Commands

| Command | Action | Modules |
| :--- | :--- | :--- |
| `/test.dg` | Design audit: surgical typography, optical geometry, anti-AI scan. Report findings with file and line, fix only after approval. | `core/anti-ai`, `brand/color-theory` |
| `/test.gm` | Motion and FPS audit: 60/120fps budget, compositor-only animation, mobile performance. | `motion/kowalski`, `core/perf` |
| `/test.ui` | Break-UI test: giant text, narrow screens, empty and overflow data, interrupted motion. | `motion/kowalski` (break-ui) |
| `/create.btn` | Generate a 4-layer tactile button with controlled top light. | `motion/glass` |
| `/create.logo` | Produce 3 original SVG logo concepts and run the 16x16 and single-ink stress tests. | `brand/logo-craft` |
| `/create.mascot` | Ask the 3 discovery questions, then design a mascot with the 4-point appearance rule. | `brand/mascot-craft` |
| `/theme.glass` | Apply Liquid Glass materiality and continuous corners (squircle). | `motion/glass` |
| `/no-ai` | Run the strict anti-AI-slop lock over the current work. | `core/anti-ai` |
| `/opt` | Apply 3s top-down hydration, static blur baking, and language-scoped offline cache. | `core/perf` |
