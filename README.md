<div align="left">
  <img src="assets/logo.svg" alt="Atelier Forge Logo" width="44" height="44" />
  <h1>atelier-forge</h1>
  <p><strong>Modular Design Engineering, Editorial Art Direction, Motion Physics, Context Ops, CRO/SEO, and Full-Stack Security system for AI coding agents.</strong></p>
</div>

<p>
  <img src="https://img.shields.io/badge/version-1.1.0-09090B?style=flat-square" alt="Version" />
  <img src="https://img.shields.io/badge/skills-26_modules-18181B?style=flat-square" alt="Skills" />
  <img src="https://img.shields.io/badge/agents-Claude_%7C_Codex_%7C_Cursor_%7C_Gemini-27272A?style=flat-square" alt="Agents" />
  <img src="https://img.shields.io/badge/license-MIT-3F3F46?style=flat-square" alt="License" />
</p>

---

## Overview

**Atelier Forge** eliminates generic "AI-generated website" tropes and turns any coding agent (**Claude Code**, **OpenAI Codex**, **Cursor**, **Windsurf**, or **Gemini**) into a **Principal Design Engineer & Full-Stack Architect**.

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
│   ├── logo.svg                  # Official vector brand mark (32x32 modular monogram)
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
