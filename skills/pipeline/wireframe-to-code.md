[wireframe-to-code.md](https://github.com/user-attachments/files/35558076/wireframe-to-code.md)[Uploading wireframe-to-cod# SKILL: WIREFRAME -> IMAGE-TO-IMAGE -> 3D -> CODE PIPELINE

Load when the user wants a visual exploration workflow, starts from a sketch or reference, or asks to convert a design image into code. Based on `github.com/rtadewald/skills` (`draw-wireframe` and `img2html`). If the user asks for details of those upstream skills that are not summarized here, ask before consulting the repository.

## Pipeline Overview

| Step | Name | Output |
| :--- | :--- | :--- |
| 1 | Structural sketch | Boxes, reading hierarchy, placement |
| 2 | `draw-wireframe` | Clean monochrome SVG wireframe in grays |
| 3 | Aesthetic reference | An abstract or editorial reference with a defined palette |
| 4 | Image-to-image synthesis | High-fidelity visual variations |
| 5 | 3D extraction (optional) | Interactive 3D assets (Spline or R3F) |
| 6 | `img2html` | Semantic, responsive HTML/CSS/JS |

## Step Details

1. **Structural sketch.** Define boxes, reading order, and placement before choosing any color. Decide the single primary action per screen and the content hierarchy (what is read first, second, third).
2. **Wireframe SVG (`draw-wireframe`).** Convert the sketch into a clean vector wireframe in neutral grays. Use real content lengths (no "lorem ipsum" where real copy is known), label regions, and include at least a mobile and a desktop frame.
3. **Aesthetic reference.** Pick one abstract or editorial reference (poster, record sleeve, architecture photograph) and extract its palette and mood. Do not copy copyrighted artwork directly. Use it for color, texture, and proportion only.
4. **Image-to-image synthesis.** Combine the structural wireframe with the style reference to explore variations. Choose one, and record why (hierarchy, contrast, mood).
5. **3D extraction (optional).** Convert core elements into interactive 3D assets with Spline or React Three Fiber (see `.skills/motion/scroll-3d.md`). Keep a static fallback.
6. **Faithful translation (`img2html`).** Analyze the approved layout layer by layer (background, grid, type, components, effects) and write semantic, responsive, optimized HTML, CSS, and JS.

## Rules for Step 6 (translation to code)

- Output follows `.skills/core/arch.md`: separate `index.html`, `assets/css/`, `assets/js/`. Never a single giant file.
- Extract design tokens first (colors, type scale, spacing, radius) into `tokens.css`, then build components from tokens.
- Use real semantic elements (`header`, `nav`, `main`, `section`, `button`, `a`), not div soup. Text in the design stays live text, never an image.
- Rebuild icons as inline SVG with `currentColor`. No emojis.
- Match the image closely, then deliberately note any deviation (for example a font that is not available) and the substitute used.
- Check at 320px, 768px, and 1280px, and run `/no-ai` and `/test.dg` before delivery.
e.md…]()
