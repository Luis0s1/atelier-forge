# SKILL: MODULAR ARCHITECTURE, SPLIT DELIVERIES, AND SEMVER

Load when scaffolding a project, organizing files, splitting a large deliverable, or versioning a release.

## 1. No Monolithic Files

Never mix HTML, CSS, and JavaScript in one giant `index.html`. The only exception is an explicit request for a throwaway prototype or single-file demo.

Default layout:

```text
project/
├── index.html                  # semantic structure only
├── assets/
│   ├── css/
│   │   ├── tokens.css          # custom properties: color, type scale, spacing, radius, motion
│   │   ├── layout.css          # grid, containers, responsive rules
│   │   └── components.css      # buttons, cards, forms, navigation
│   ├── js/
│   │   ├── app.js              # entry point and initialization
│   │   ├── motion.js           # animation and scroll logic
│   │   └── i18n.js             # language loading and switching
│   └── locales/
│       ├── en.json
│       └── pt.json
├── llms.txt                    # GEO file (see .skills/cro-seo/seo-geo.md)
├── robots.txt
└── sitemap.xml
```

Rules:

- One responsibility per file. If a file mixes concerns, split it.
- Design tokens live only in `tokens.css`. Components reference tokens, never raw hex or pixel literals repeated across files.
- Link CSS in `<head>`; load JS with `type="module"` or `defer`.
- Framework projects follow the framework's conventions (components, routes), with the same one-responsibility rule.

## 2. Splitting Long Deliverables (2 to 5 parts)

If a module or deliverable becomes too long for a single reliable response:

1. **Ask first** whether the user wants it split into 2 to 5 connected parts. Never exceed 5.
2. Before delivering part 1, show a short manifest: part number, files per part, and dependencies between parts.
3. Each part must be complete and runnable or reviewable on its own. No truncated sections, no "continued" placeholders inside a part.
4. End each part with the name of the next part and what it will contain.

## 3. Semantic Versioning (`MAJOR.MINOR.PATCH`)

| Level | Use for | Example |
| :--- | :--- | :--- |
| `PATCH` (`1.0.x`) | Bug fixes, minimal CSS and optical adjustments | `1.0.1` |
| `MINOR` (`1.x.0`) | New backward-compatible components, pages, or skills | `1.1.0` |
| `MAJOR` (`x.0.0`) | Structural architecture changes or breaking changes | `2.0.0` |

Keep a `CHANGELOG.md` using dated entries grouped as Added, Changed, Fixed, Removed. Tag releases as `vMAJOR.MINOR.PATCH`.
