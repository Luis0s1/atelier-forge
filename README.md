<div align="left">
  <img src="assets/logo.svg" alt="Atelier Forge Logo" width="44" height="44" />
  <h1>atelier-forge</h1>
  <p><strong>Modular Design Engineering, Editorial Art Direction, Apple Liquid Glass, Motion Physics, Context Ops, CRO/SEO, and Full-Stack Security system for AI coding agents.</strong></p>
</div>

<p>
  <img src="https://img.shields.io/badge/release-v1.0.0-09090B?style=flat-square" alt="Release v1.0.0" />
  <img src="https://img.shields.io/badge/skills-26_modules-18181B?style=flat-square" alt="26 Skills" />
  <img src="https://img.shields.io/badge/agents-Claude_%7C_Codex_%7C_Cursor_%7C_Gemini-27272A?style=flat-square" alt="Agents" />
  <img src="https://img.shields.io/badge/license-MIT-3F3F46?style=flat-square" alt="License" />
</p>

---

## Overview

**Atelier Forge (`v1.0.0`)** eliminates generic "AI-generated website" tropes and turns any coding agent (**Claude Code**, **OpenAI Codex**, **Cursor**, **Windsurf**, or **Gemini**) into a **Principal Design Engineer & Full-Stack Architect**.

Instead of dumping thousands of lines into a single bloated prompt, this repository uses **on-demand routing**: the agent always reads `design-instruction.md` first, runs a concise discovery step before writing code, and loads only the required modules inside `.skills/`.

---

## Repository Architecture

```text
atelier-forge/
├── index.html                    # Interactive documentation & showcase (GitHub Pages)
├── robots.txt                    # Search engine crawler permissions
├── sitemap.xml                   # XML sitemap for Google Search Console
├── llms.txt                      # GEO summary for AI engines (ChatGPT, Gemini, Perplexity)
├── README.md                     # Official repository documentation
├── CREDITS.md                    # Full attributions for authors, repos, and tools
├── design-instruction.md         # MASTER ORCHESTRATOR (Always read first by all AIs)
├── CLAUDE.md                     # Automatic bridge for Claude Code
├── AGENTS.md                     # Automatic bridge for Codex / AI Agents
├── .cursorrules                  # Automatic bridge for Cursor / Windsurf / Antigravity
├── GITHUB_SETUP.txt              # Ready-to-copy GitHub metadata and tags
├── assets/
│   ├── logo.svg                  # Official monochrome white vector mark
│   ├── css/styles.css            # Modular Apple Liquid Glass stylesheet
│   └── js/app.js                 # Multilingual switcher (EN/PT/ES) & UI interactions
└── .skills/
    ├── core/                     # anti-ai.md, edit-mode.md, arch.md, perf.md
    ├── brand/                    # color-theory.md, logo-craft.md, mascot-craft.md
    ├── motion/                   # kowalski.md, glass.md, scroll-3d.md, animejs.md
    ├── pipeline/                 # wireframe-to-code.md (rtadewald/skills)
    ├── styles/                   # index.md, editorial.md, brutalist.md, tactile-3d.md, cyber-neon.md
    ├── cro-seo/                  # conversion.md, seo-geo.md (llms.txt)
    ├── security-legal/           # backend-sec.md, lgpd-compliance.md
    ├── context-ops/              # memory-graph.md, token-routing.md
    ├── automation/               # browser-qa.md, data-video-notebook.md
    └── ecosystem/                # github-skills.md (catalog of 45+ repos, plugins & apps)
```

---

## Quick Setup

### 1. Clone or copy into your project root
```bash
git clone https://github.com/Luis0s1/atelier-forge.git
```
Keep `design-instruction.md`, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, and `.skills/` at the root of your repository.

### 2. Install Complementary Skills & Plugins
```bash
npx skills@latest add emilkowalski/skills
npx skills@latest add mattpocock/skills
npx skills add cloudflare/security-audit-skill
npm i lenis
pip install notebooklm-py && playwright install chromium
```

---

## Reference Projects (`@luis0s1`)

- **[SOLIS Portfolio](https://luis0s1.github.io/SOLIS-portfolio/)** — Official interactive design engineering portfolio & local studio.
- **[PlayHub](https://luis0s1.github.io/playhub)** — Interactive web games and digital experiences hub.
- **[Xadra Chess Web](https://luis0s1.github.io/xadra-chess-web/)** — Responsive web chess platform.
- **[PulseChat](https://luis0s1.github.io/pulsechat/)** — Real-time web messaging application.

---

## Maintainer & License

- **Author:** LUIS (`@luis0s1`) — [github.com/Luis0s1](https://github.com/Luis0s1)
- **Live Site:** [luis0s1.github.io/atelier-forge](https://luis0s1.github.io/atelier-forge/)
- **Contact:** `luis0s1.git@gmail.com`
- **Credits & License:** See [`CREDITS.md`](./CREDITS.md). Distributed under the **MIT License**.
