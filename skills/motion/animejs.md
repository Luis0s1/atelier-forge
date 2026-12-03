# SKILL: ANIME.JS MICRO-INTERACTIONS & SVG MORPHING

Use **Anime.js** (`animejs`) when a project requires lightweight, high-precision JavaScript timelines, SVG path morphing, stroke drawing, or choreographed grid staggers without the bundle weight of full WebGL engines.

## 1. Core Capabilities & Recipes
- **SVG Line Drawing (`strokeDashoffset`):** Animate architectural wireframes, custom logos, and diagrams cleanly on viewport entry.
- **SVG Path Morphing:** Smoothly interpolate between states (e.g., menu-to-close icons, PlayHub/Xadra state transitions) using matching vertex counts.
- **Choreographed Grid Staggers (`anime.stagger`):** Ripple entrances across bento grids (`from: 'first'` or `from: 'center'`) with short deceleration easings (`outExpo`, `outQuart`).
- **Spring Physics:** Use `spring({ mass: 1, stiffness: 180, damping: 18 })` for tactile UI feedback while staying under the 300ms Doherty perception window.

## 2. Guardrails
- Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`).
- Always respect `@media (prefers-reduced-motion: reduce)` by jumping timelines directly to their end state (`anim.seek(anim.duration)`).
