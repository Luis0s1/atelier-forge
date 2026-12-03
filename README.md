<div align="left">
  <img src="https://raw.githubusercontent.com/Luis0s1/atelier-forge/main/assets/logo.svg" alt="Atelier Forge logo" width="52" height="52" />
  <h1>atelier-forge</h1>
  <p><strong>Modular design engineering system, 3D Virtual OS showcase, and local SEO/Design auditor built for AI coding agents and modern web interfaces.</strong></p>
</div>

<p>
  <a href="https://github.com/Luis0s1/atelier-forge/releases/tag/v1.0.1"><img src="https://img.shields.io/badge/version-1.0.1-10B981?style=flat-square" alt="Version 1.0.1" /></a>
  <a href="https://luis0s1.github.io/atelier-forge/"><img src="https://img.shields.io/badge/live_demo-GitHub_Pages-38BDF8?style=flat-square" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/palette-60--30--10_Obsidian-09090B?style=flat-square" alt="Palette 60-30-10" />
  <img src="https://img.shields.io/badge/agents-Claude_%7C_Codex_%7C_Cursor_%7C_Gemini-27272A?style=flat-square" alt="Supported agents" />
  <a href="./CREDITS.md"><img src="https://img.shields.io/badge/license-MIT-3F3F46?style=flat-square" alt="License MIT" /></a>
</p>

---

#### About
**atelier-forge** removes the generic "made by AI" look (*anti-AI slop*) from generated websites and turns any coding agent (**Claude Code**, **OpenAI Codex**, **Cursor**, **Windsurf**, or **Gemini**) into a principal design engineer and full-stack architect.

Instead of pasting thousands of lines into a single heavy prompt, the repository uses **on-demand routing**: the agent reads `design-instruction.md` first, asks strategic discovery questions before writing code, enforces the **60-30-10** visual proportion (`#09090B` / `#111115` / `#10B981`), and loads only the exact skill modules needed from `.skills/`.

---

#### What's New in `v1.0.1`
* **Interactive 3D Virtual OS Showcase:** Dual volumetric **3D Laptop** and **3D Smartphone** with 360° front/back rotation, full-screen expansion mode, safe vertical resizing, and automatic hardware capability detection (3D Full vs. Lite Mode).
* **Built-in Web App Studio (`Criar App`):** Create site shortcuts or code modular web apps (`manifest.json`, `index.html`, `style.css`, `app.js`) directly inside the virtual devices, with SVG icon export and `.zip` import/export.
* **Granular Hardware & Privacy Controls:** Camera and microphone streams automatically shut down on exit (`MediaStreamTrack.stop()`), Maps offers **Approximate (~1 km)** vs. **Exact GPS** precision on demand, and local storage stays disabled by default until explicit user consent.
* **Local SEO + 60-30-10 Design Auditor:** Inspects URLs or raw HTML directly in the browser, flags missing metadata or AI visual clichés, and generates ready-to-use fix prompts.

---

#### Ecosystem & Reference Projects (`@luis0s1`)

<table>
  <thead>
    <tr>
      <th align="left">Project</th>
      <th align="left">Description</th>
      <th align="center">Live Demo</th>
      <th align="center">Source</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        <a href="https://luis0s1.github.io/atelier-forge/">
          <img src="https://raw.githubusercontent.com/Luis0s1/atelier-forge/main/assets/logo.svg" alt="Atelier Forge" width="22" height="22" align="absmiddle" />
          &nbsp;<strong>Atelier Forge</strong>
        </a>
      </td>
      <td>Modular design engineering system, 3D Virtual OS, and local SEO/Design auditor.</td>
      <td align="center"><a href="https://luis0s1.github.io/atelier-forge/">Open ↗</a></td>
      <td align="center"><a href="https://github.com/Luis0s1/atelier-forge">Repo</a></td>
    </tr>
    <tr>
      <td>
        <a href="https://luis0s1.github.io/playhub/">
          <img src="https://raw.githubusercontent.com/Luis0s1/playhub/main/icons/logo.svg" alt="PlayHub" width="22" height="22" align="absmiddle" />
          &nbsp;<strong>PlayHub</strong>
        </a>
      </td>
      <td>Interactive hub of lightweight web games and browser experiences.</td>
      <td align="center"><a href="https://luis0s1.github.io/playhub/">Open ↗</a></td>
      <td align="center"><a href="https://github.com/Luis0s1/playhub">Repo</a></td>
    </tr>
    <tr>
      <td>
        <a href="https://luis0s1.github.io/xadra-chess-web/">
          <img src="https://raw.githubusercontent.com/Luis0s1/xadra-chess-web/main/assets/logo.svg" alt="Xadra Chess Web" width="22" height="22" align="absmiddle" />
          &nbsp;<strong>Xadra Chess Web</strong>
        </a>
      </td>
      <td>Web chess platform with a clean, responsive, touch-friendly interface.</td>
      <td align="center"><a href="https://luis0s1.github.io/xadra-chess-web/">Open ↗</a></td>
      <td align="center"><a href="https://github.com/Luis0s1/xadra-chess-web">Repo</a></td>
    </tr>
    <tr>
      <td>
        <a href="https://luis0s1.github.io/pulsechat/">
          <img src="https://raw.githubusercontent.com/Luis0s1/pulsechat/main/logo.svg" alt="PulseChat" width="22" height="22" align="absmiddle" />
          &nbsp;<strong>PulseChat</strong>
        </a>
      </td>
      <td>Low-latency real-time web messaging and communication application.</td>
      <td align="center"><a href="https://luis0s1.github.io/pulsechat/">Open ↗</a></td>
      <td align="center"><a href="https://github.com/Luis0s1/pulsechat">Repo</a></td>
    </tr>
  </tbody>
</table>

---

#### Architecture
```text
atelier-forge/
├── index.html                    # Main entry, 3D stage, Web App Studio, and modals
├── 404.html                      # Custom fallback route for GitHub Pages
├── README.md                     # Repository showcase and ecosystem index (v1.0.1)
├── CREDITS.md                    # Full attributions for authors, libraries, and tools
├── GITHUB_SETUP.txt              # Ready-to-copy GitHub About description, topics & release tag
├── design-instruction.md         # MASTER ORCHESTRATOR (read first by every agent)
├── CLAUDE.md                     # Mandatory first-read bridge for Claude Code
├── AGENTS.md                     # Mandatory first-read bridge for Codex and other agents
├── .cursorrules                  # Mandatory first-read bridge for Cursor, Windsurf, Antigravity
├── llms.txt / sitemap.xml        # Semantic index for search engines and LLMs
├── assets/
│   ├── logo.svg                  # 32x32 isometric monogram, fill="currentColor"
│   ├── css/
│   │   ├── minimal-core.css      # 60-30-10 Obsidian design tokens and core layout
│   │   └── virtual-os.css        # 3D Laptop/Phone volumetric stage and full-screen styles
│   └── js/
│       ├── virtual-os.js         # 3D engine, native OS apps, ZipForge, and Web App Studio
│       ├── projects-hub.js       # @luis0s1 ecosystem hub and responsive previewer
│       ├── seo-code-auditor.js   # Local SEO + 60-30-10 design auditor
│       ├── files-explorer.js     # Local repository file tree reader
│       └── privacy-terms.js      # Factory-off consent and granular permissions
└── .skills/
    ├── INDEX.md                  # Selective on-demand skill router
    ├── core/                     # memory-map.md, ponytail-ui.md, anti-ai.md, edit-mode.md, arch.md, perf.md
    ├── brand/                    # color-theory.md, logo-craft.md, mascot-craft.md
    ├── motion/                   # scroll-3d-os.md, kowalski.md, glass.md, scroll-3d.md
    ├── pipeline/                 # wireframe-to-code.md
    ├── styles/                   # index.md, editorial.md, brutalist.md, tactile-3d.md, cyber-neon.md
    ├── seo-geo/                  # auditor-rules.md, conversion.md, seo-geo.md
    ├── security-legal/           # hosting-privacy.md, backend-sec.md, lgpd-compliance.md
    └── ecosystem/                # github-skills.md (30+ repos, MCP servers, plugins, apps)
```

---

#### Quick Setup
##### 1. Clone or copy into your project root
```bash
git clone https://github.com/Luis0s1/atelier-forge.git
```
Keep `design-instruction.md`, `CLAUDE.md`, `AGENTS.md`, `.cursorrules`, and the `.skills/` folder at the root of your project. Any compatible agent will automatically follow:
* **Discovery Before Coding:** Asks about goal, audience, colors (60-30-10), and hosting before generating code.
* **Surgical Edit Mode:** Never deletes working code, copy, or routes without explicit permission.
* **Real Modularity:** Separates HTML, CSS, and JS cleanly and loads skills selectively to save tokens.

##### 2. Install complementary skills and plugins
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

#### Slash Commands
| Command | Action performed by the agent |
| :--- | :--- |
| `/test.dg` | Design audit: surgical typography, optical geometry, anti-AI scan (60-30-10) |
| `/test.gm` | Motion audit: 60/120fps budget, compositor-only animation, mobile performance |
| `/test.ui` | Break-UI test: giant text, narrow screens, interrupted motion |
| `/create.btn` | Generates a 4-layer tactile button with controlled top light |
| `/create.logo` | Creates 3 original SVG logo concepts with the 16x16 stress test |
| `/create.mascot` | Creates a mascot in 3 questions using the 4-point appearance rule |
| `/theme.glass` | Enables subtle translucent surfaces and continuous corners (squircle) |
| `/no-ai` | Applies the strict lock against AI visual clichés |
| `/opt` | Enables fast hydration, static blur baking, and offline cache |

---

#### Credits and License
See [CREDITS.md](./CREDITS.md) for the complete list of authors, repositories, and libraries referenced. Distributed under the **MIT** license.
