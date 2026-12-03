[github-skills.md](https://github.com/user-attachments/files/35558051/github-skills.md)
# SKILL: ECOSYSTEM OF GITHUB REPOSITORIES, MCP SERVERS, PLUGINS, AND CREATIVE APPS

> **Consultation rule:** if the user asks for an advanced capability of any item below that is not detailed in the local files, say so and ask whether to consult the official repository. Do not invent upstream behavior, flags, or install commands. Items without an install line here do not have a verified command in this repository; follow the project's own README.

Catalog size: 30+ GitHub repositories and plugins, plus MCP servers and creative apps (counted below).

## 1. Design Engineering, UI, and Motion (15)

| # | Item | What it provides | Install or reference |
| :--- | :--- | :--- | :--- |
| 1 | `emilkowalski/skills` | 19 skills for motion, springs, Vaul, Sonner, review | `npx skills@latest add emilkowalski/skills` |
| 2 | `elayadesign/ai-design-skills` | Landing page and art-direction skills | `git clone https://github.com/elayadesign/ai-design-skills.git` |
| 3 | `rtadewald/skills` | `draw-wireframe` and `img2html` pipeline | `https://github.com/rtadewald/skills` |
| 4 | `kaankiziltug/logo-design-skill` | Original vector logo creation | See repository |
| 5 | `Leonxlnx/taste-skill` | Aesthetic curation and taste filters | See repository |
| 6 | `benjitaylor/skills` | `stageshow` skill, interactive presentations | See repository |
| 7 | `ui-ux-pro-max-skill` | UI/UX design knowledge skill | See repository |
| 8 | `apple-design-skill` | Apple-style interface design | See repository |
| 9 | `MotionSites` | Motion-focused website references | See project |
| 10 | `Awesome Design` | Curated design references | See project |
| 11 | `Web Design Guidelines` | Web interface guideline checks | See project |
| 12 | `Image to Code` | Convert design images into code | See project |
| 13 | `Ponytail` | Lean coding approach for agents | See project |
| 14 | `darkroomengineering/lenis` | Smooth scroll library | `npm i lenis` |
| 15 | `greensock/gsap-skills` | GSAP skills for agents | `/plugin marketplace add greensock/gsap-skills` |

## 2. Engineering, Agents, SEO, and Security (20)

| # | Item | What it provides | Install or reference |
| :--- | :--- | :--- | :--- |
| 16 | `mattpocock/skills` | TypeScript and architecture skills | `npx skills@latest add mattpocock/skills` |
| 17 | `cloudflare/security-audit-skill` | Security audit guidance | `npx skills add cloudflare/security-audit-skill` |
| 18 | Claude Security (official plugin) | Automated vulnerability review | `/plugin install claude-security@claude-plugins-official` |
| 19 | `upstash/context7` | MCP server for current library docs | See repository |
| 20 | `Graphify-Labs/graphify` | Code and knowledge graph mapping | See repository |
| 21 | `21st-dev/magic-mcp` | MCP server for modern UI component generation | See repository |
| 22 | `meta/astryx` | MCP server integration | `claude mcp add --transport http astryx https://astryx.atmeta.com/mcp` |
| 23 | `usestrix/strix` | Agentic security testing | See repository |
| 24 | `goul4rt/Igpd-skills` | LGPD and privacy skills | See repository |
| 25 | `beyondtahir/beyondseo` | Claude SEO and GEO | See repository |
| 26 | `karpathy/CLAUDE.md` | Agent instruction patterns | See repository |
| 27 | `everything-claude-code` | Claude Code configuration collection | See repository |
| 28 | `VoltAgent` | Agent framework and skill collections | See repository |
| 29 | `OneWave AI` | Agent and skill collections | See project |
| 30 | `Tons0fSkills` | Skill collection | See project |
| 31 | `Playwright CLI` | Browser automation and testing | See project |
| 32 | `Brainstorming` | Structured ideation skill | See project |
| 33 | `Find Skills` | Skill discovery helper | See project |
| 34 | `Marketing Council` | Marketing-focused skill set | See project |
| 35 | `Humanizer` | Reduces machine-sounding prose | See project |

## 3. Creative Apps and Tools (design and 3D)

| Category | Tools |
| :--- | :--- |
| Shaders and gradients | ShaderGradient, Shaders, `liquid-glass-js` |
| 3D and WebGL | Spline, React Three Fiber (R3F) |
| Animation and motion | Motion.dev, GSAP, Codrops (tutorials and demos) |
| Identity and vectors | Liquid Logo, FreeConvert (free raster-to-SVG converter) |
| Directories of skills and agents | `astryx.atmeta.com`, `is-agentic.com`, `skillry.dev` |

## 4. Using the Catalog Responsibly

- **Vet before installing.** Treat every third-party skill, plugin, or MCP server as code that runs with your agent's permissions. Read the source, check the maintainer and recent activity, and prefer pinned versions. This is the same Anti-Slopsquatting discipline as in `.skills/security-legal/backend-sec.md`.
- **Least privilege.** Give MCP servers only the scopes they need. Never hand them production secrets.
- **Licenses.** Each project has its own license. Check it before copying code or assets, and keep attribution in `CREDITS.md`.
- **Currency.** Names, commands, and repositories change. If a command fails, verify it against the project's current README instead of guessing.
