---
name: atelier-forge
description: Design and front-end orchestrator for web interfaces. Use when building, reviewing or refactoring UI, colour and typography, motion and 3D or glass effects, SEO/GEO, conversion, hosting, privacy, LGPD compliance, mobile QA, or when choosing external skills. Loads only the module the current task needs. Also applies the "ponytail" rule: the smallest change that fully solves the task.
---

# Atelier Forge

Before any edit, read `design-instruction.md`, then open only the module for the task's domain (see the routing table). Never load every module at once.

## 1. Ponytail: the smallest complete change

- Read the code the change touches first. List every place it must reach: callers, tests, fixtures, config, exports.
- Take the first option that fully works, in this order:
  1. Does it need to exist? Skip features, options and flexibility nobody asked for. Name what you skipped in one line.
  2. Already in this codebase? Reuse the helper, component or pattern the surrounding code uses.
  3. Platform or standard library feature? Use it, unless the project has its own.
  4. Installed dependency? Use it. Never add a dependency for a few lines.
  5. Otherwise, the minimum code that works.
- No abstraction, wrapper, config, option or "for later" code nobody asked for. Deleting code beats adding it.
- Fix a bug at its root cause, once, in shared code. Before editing, grep every caller of the function you touch.
- Non-trivial new logic (a branch, a loop, a parser, money, security) gets one small test or an assert-based self-check. Trivial changes do not.
- A shortcut with a known limit gets a comment: `shortcut: <the limit>, <when to upgrade>`.
- **Never cut:** validation at trust boundaries, error handling that prevents data loss, security, accessibility, and anything the user asked for.
- End every reply with one or two lines: what you skipped or did not check, and any risk the user must know.

## 2. Design: avoid the generic "AI look"

The goal is an interface that looks designed for this product, not produced by a template or an assistant's default style.

**Do:**
- Choose the typeface from the product's voice, and pair it deliberately. Set a short type scale (for example 4 sizes) and use two weights at most.
- Use one accent colour, applied sparingly. Follow the 60-30-10 split in `skills/brand/color-theory.md`.
- Separate sections with spacing, alignment and hairline borders. Use shadows only for real elevation.
- Use real content: specific copy, real numbers, real names. Placeholder-sounding text reads as generated.
- Allow asymmetry and a clear focal point. A grid of identical cards is the most common template tell.
- Give each interactive element a visible state for hover, focus, active and disabled.
- Ask for the design direction in one line when the brief does not give one, then build.

**Don't:**
- No purple or indigo gradients, no rainbow CTAs, no sparkles or decorative emoji as icons.
- No cream or beige default background, no serif headline paired with a sans body as a reflex.
- No glassmorphism unless the brief asks for it. Frosted panels everywhere look like a template.
- No stock hero pattern (big headline, subtitle, two buttons, three feature cards) without a reason.
- No `<feTurbulence>` noise, no generic illustrations, no empty-state cartoons.
- Do not invent metrics, logos, testimonials or client names.

**Motion:** animate only `transform` and `opacity`. Entrances use `scale(0.97)` to `1`. Respect `prefers-reduced-motion`. Motion must explain a change, not decorate.

## 3. Token economy

- Start from `skills/core/memory-map.md` to find the target file. Do not read the whole repository.
- Open one module per task. Read a long module with a line range, not in full, when you only need one section.
- Do not re-read a file you already have in context. Do not repeat large code blocks in replies; show the diff or the changed lines.
- Ask one question at a time, and only when the answer changes the result.
- For big tasks, plan in a short list, then execute. Do not narrate every step.

## 4. Routing table

| Task | Read |
| :--- | :--- |
| Find target files without reading the repo | [skills/core/memory-map.md](skills/core/memory-map.md) |
| Palette 60-30-10, OKLCH, conversion hierarchy | [skills/brand/color-theory.md](skills/brand/color-theory.md) |
| Logo and mascot | [skills/brand/logo-craft.md](skills/brand/logo-craft.md), [skills/brand/mascot-craft.md](skills/brand/mascot-craft.md) |
| 3D orbital choreography and hardware auto-throttle | [skills/motion/scroll-3d-os.md](skills/motion/scroll-3d-os.md) |
| Glass with SDF refraction | [skills/motion/liquid-glass-sdf.md](skills/motion/liquid-glass-sdf.md) |
| Simple glass | [skills/motion/glass.md](skills/motion/glass.md) |
| Scroll-driven 3D | [skills/motion/scroll-3d.md](skills/motion/scroll-3d.md) |
| Timelines, SVG morphing, line drawing | [skills/motion/animejs.md](skills/motion/animejs.md) |
| Motion in the Emil Kowalski style | [skills/motion/kowalski.md](skills/motion/kowalski.md) |
| Minimal UI and inline validation | [skills/core/ponytail-ui.md](skills/core/ponytail-ui.md) |
| Architecture, performance, anti-AI rules | [skills/core/arch.md](skills/core/arch.md), [skills/core/perf.md](skills/core/perf.md), [skills/core/anti-ai.md](skills/core/anti-ai.md) |
| Edit mode and autonomous loop | [skills/core/edit-mode.md](skills/core/edit-mode.md), [skills/core/autonomous-loop-tokens.md](skills/core/autonomous-loop-tokens.md) |
| Visual styles (index) | [skills/styles/index.md](skills/styles/index.md) |
| Brutalist style | [skills/styles/brutalist.md](skills/styles/brutalist.md) |
| Editorial style | [skills/styles/editorial.md](skills/styles/editorial.md) |
| Tactile 3D style | [skills/styles/tactile-3d.md](skills/styles/tactile-3d.md) |
| Cyber neon style | [skills/styles/cyber-neon.md](skills/styles/cyber-neon.md) |
| Conversion | [skills/cro-seo/conversion.md](skills/cro-seo/conversion.md) |
| SEO and GEO | [skills/cro-seo/seo-geo.md](skills/cro-seo/seo-geo.md), [skills/seo-geo/auditor-rules.md](skills/seo-geo/auditor-rules.md) |
| Wireframe to code pipeline | [skills/pipeline/wireframe-to-code.md](skills/pipeline/wireframe-to-code.md) |
| Hosting, privacy and terms | [skills/security-legal/hosting-privacy.md](skills/security-legal/hosting-privacy.md) |
| Backend security | [skills/security-legal/backend-sec.md](skills/security-legal/backend-sec.md) |
| LGPD compliance | [skills/security-legal/lgpd-compliance.md](skills/security-legal/lgpd-compliance.md) |
| Context and token routing | [skills/context-ops/token-routing.md](skills/context-ops/token-routing.md), [skills/context-ops/memory-graph.md](skills/context-ops/memory-graph.md) |
| Mobile and browser QA | [skills/automation/browser-qa.md](skills/automation/browser-qa.md) |
| Data, video and notebooks | [skills/automation/data-video-notebook.md](skills/automation/data-video-notebook.md) |
| Recommended external skills | [skills/ecosystem/github-skills.md](skills/ecosystem/github-skills.md) |

Full index with the domain summary: [skills/INDEX.md](skills/INDEX.md).
