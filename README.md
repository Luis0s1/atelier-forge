<div align="left">
  <img src="assets/logo.svg" alt="Atelier Forge logo" width="44" height="44" />
  <h1>atelier-forge</h1>
  <p><strong>A modular system for design engineering, editorial art direction, motion physics, CRO/SEO, and full-stack security, built for AI coding agents.</strong></p>
</div>

<p>
  <img src="https://img.shields.io/badge/version-1.0.0-09090B?style=flat-square" alt="Version 1.0.0" />
  <img src="https://img.shields.io/badge/skills-21_modules-18181B?style=flat-square" alt="21 skill modules" />
  <img src="https://img.shields.io/badge/agents-Claude_%7C_Codex_%7C_Cursor_%7C_Gemini-27272A?style=flat-square" alt="Supported agents" />
  <img src="https://img.shields.io/badge/license-MIT-3F3F46?style=flat-square" alt="License MIT" />
</p>

---

## About

atelier-forge removes the generic "made by AI" look from generated websites and turns any coding agent (**Claude Code**, **OpenAI Codex**, **Cursor**, **Windsurf**, or **Gemini**) into a principal design engineer and full-stack architect.

Instead of pasting thousands of lines into one heavy prompt, the repository uses **on-demand routing**. The agent first reads the orchestrator `design-instruction.md`, asks strategic discovery questions before writing code, and loads only the skill modules the task needs from `.skills/`.

---

## Architecture

```text
atelier-forge/
├── README.md                     # This document
├── CREDITS.md                    # Full attributions for authors, libraries, and tools
├── design-instruction.md         # MASTER ORCHESTRATOR (read first by every agent)
├── CLAUDE.md                     # Mandatory first-read bridge for Claude Code
├── AGENTS.md                     # Mandatory first-read bridge for Codex and other agents
├── .cursorrules                  # Mandatory first-read bridge for Cursor, Windsurf, Antigravity
├── GITHUB_SETUP.txt              # Ready-to-copy repository name, description, and topics
├── assets/
│   └── logo.svg                  # 32x32 monogram, fill="currentColor"
└── .skills/
    ├── core/                     # anti-ai.md, edit-mode.md, arch.md, perf.md
    ├── brand/                    # color-theory.md, logo-craft.md, mascot-craft.md
    ├── motion/                   # kowalski.md, glass.md, scroll-3d.md
    ├── pipeline/                 # wireframe-to-code.md
    ├── styles/                   # index.md, editorial.md, brutalist.md, tactile-3d.md, cyber-neon.md
    ├── cro-seo/                  # conversion.md, seo-geo.md
    ├── security-legal/           # backend-sec.md, lgpd-compliance.md
    └── ecosystem/                # github-skills.md (30+ repos, MCP servers, plugins, apps)
```

---

## Quick Setup

### 1. Clone or copy into your project root

```bash
git clone https://github.com/Luis0s1/atelier-forge.git
```

Keep `design-instruction.md`, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, and the `.skills/` folder at the root of your project. Any compatible agent will then follow these rules automatically:

- **Discovery Before Coding:** asks about goal, audience, style, and features before generating code.
- **Surgical Edit Mode:** never deletes working code, copy, or routes without permission.
- **Real Modularity:** separates HTML, CSS, and JS into clean files (never one giant `index.html`).

### 2. Install complementary skills and plugins

```bash
# Design engineering and motion (Emil Kowalski)
npx skills@latest add emilkowalski/skills

# TypeScript architecture and best practices (Matt Pocock)
npx skills@latest add mattpocock/skills

# Cloudflare security audit
npx skills add cloudflare/security-audit-skill

# Smooth scroll (Lenis)
npm i lenis
```

---

## Slash Commands

| Command | Action performed by the agent |
| :--- | :--- |
| `/test.dg` | Design audit: surgical typography, optical geometry, anti-AI scan |
| `/test.gm` | Motion audit: 60/120fps budget, compositor-only animation, mobile performance |
| `/test.ui` | Break-UI test: giant text, narrow screens, interrupted motion |
| `/create.btn` | Generates a 4-layer tactile button with controlled top light |
| `/create.logo` | Creates 3 original SVG logo concepts with the 16x16 stress test |
| `/create.mascot` | Creates a mascot in 3 questions using the 4-point appearance rule |
| `/theme.glass` | Enables Apple Liquid Glass materiality and continuous corners (squircle) |
| `/no-ai` | Applies the strict lock against AI visual cliches |
| `/opt` | Enables 3s top-down hydration, static blur baking, and offline cache |

---

## Reference Projects (`@luis0s1`)

- **[PlayHub](https://luis0s1.github.io/playhub):** interactive hub of web games and experiences.
- **[Xadra Chess Web](https://luis0s1.github.io/xadra-chess-web/):** web chess platform with a responsive interface.
- **[PulseChat](https://github.com/Luis0s1/pulsechat):** real-time communication app.

---

## Credits and License

See [`CREDITS.md`](./CREDITS.md) for the complete list of authors, repositories, and libraries referenced. Distributed under the MIT license.
