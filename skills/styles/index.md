# VISUAL DIRECTIONS AND STYLE CATALOG

Load at the start of any new project, after the discovery questions in `design-instruction.md`. Present clear options based on the context, let the user choose (or combine at most two), then load only the chosen file.

## 1. Primary Directions

| Direction | File | Best for | Signature traits |
| :--- | :--- | :--- | :--- |
| **Apple Liquid Glass and Bento Pro** (default) | `.skills/motion/glass.md` | Consumer apps, dashboards, product sites | Translucency, refraction, tactile hardware feel, continuous corners |
| **Swiss Editorial and Typographic** | `.skills/styles/editorial.md` | Portfolios, publications, luxury, agencies | Rigorous asymmetric grids, 3-plane typography, high contrast, gallery spacing |
| **Neo-Brutalism** | `.skills/styles/brutalist.md` | Creative tools, indie brands, youth products | Solid borders, hard shadows (`4px 4px 0`), display type, vivid color |
| **Tactile 3D and Claymorphism** | `.skills/styles/tactile-3d.md` | Games, playful products, onboarding-heavy apps | Soft volumes, inner relief, Spline or R3F objects |
| **Cyber Neon and Dark OLED** | `.skills/styles/cyber-neon.md` | Developer tools, gaming, music, security | Absolute black, realistic neon tubes, technical HUD |

## 2. Selection Guide

1. Match the style to the audience and the job of the page, not to current trends.
2. Check that the style supports the required content density (dashboards need restraint; portfolios can be bold).
3. Mix at most two directions, and name which one owns typography, which owns color, and which owns motion.
4. Whatever the style, the anti-AI rules in `.skills/core/anti-ai.md` and the performance rules in `.skills/core/perf.md` still apply.

## 3. Moodboard Catalog (19 directions)

Minimalism, Maximalism, Futurism, Vector Art, Collage Art, Retro Cyberpunk, Pop Art, Glassmorphism, Clay (claymation) style, Pixel Art, Editorial, Y2K, Swiss Design, Surreal Design, Bohemian, Victorian, Graffiti, Aurora, and Handwritten.

Use these as vocabulary when the user describes a mood without naming a style. Only the five directions in section 1 have full implementation rules in this repository. For any other direction, say so, propose the closest of the five, and offer to build a short style brief with the user before coding.
