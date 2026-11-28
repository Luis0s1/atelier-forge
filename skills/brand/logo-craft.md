# SKILL: ORIGINAL LOGO ENGINEERING (LOGO CRAFT)

Load for `/create.logo` and any request for a logo, monogram, or favicon. Inspired by `kaankiziltug/logo-design-skill` and editorial identity principles.

## 1. Discovery and Cliche Blocking

Before drawing anything:

1. Ask for brand name, what it does, audience, tone, and where the logo will live (favicon, app icon, print, dark and light backgrounds).
2. Write down the **obvious symbols of the niche and ban them**. Examples: bean or cup for coffee, tooth for dentist, globe for logistics, brain or sparkle for AI, shield for security, leaf for anything "natural".
3. Also ban the generic AI-logo look: gradient orbs, swooshes, abstract hexagon nodes.

## 2. Three Distinct Concepts

Deliver three concepts that differ in approach, not just in color:

- **Concept 1, typographic wordmark:** custom lettering, geometric ligatures, or a clever negative-space cut inside the brand name.
- **Concept 2, monogram or geometric symbol:** modular construction on a `24x24` or `32x32` viewBox grid using pure primitives (circles, squares, triangles, straight strokes) and negative space.
- **Concept 3, abstract metaphor:** a conceptual symbol that expresses the core benefit without being literal.

For each concept give one sentence of rationale and show it on light and dark backgrounds.

## 3. Mandatory Stress Tests Before Delivery

1. **Minimum scale (`16x16px`):** render at 16px. Is it still unmistakable as a browser favicon? Counters, gaps, and strokes must stay at least about 1px wide at that size.
2. **Single-ink test:** pure black `#000` on white and pure white `#FFF` on black. No reliance on gradients, shadows, or transparency.
3. **Silhouette test:** blur or squint. The overall shape should still read.
4. **Zero-cliche scan:** none of the banned niche symbols or AI-logo tropes appear.

Do not report a test as passed unless it was actually rendered and checked.

## 4. SVG Export Rules

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32"
     fill="none" role="img" aria-labelledby="logo-title">
  <title id="logo-title">Brand Name</title>
  <path fill="currentColor" d="..."/>
</svg>
```

- Inline, optimized, `fill="currentColor"` (or `stroke="currentColor"`) so the mark inherits text color and supports dark mode.
- Integer or half-integer coordinates on the grid; no raster images, no external fonts (convert text to outlines).
- Provide `<title>` for accessibility, or `aria-hidden="true"` when the logo is decorative next to visible text.
- Ship `favicon.svg` plus a `.ico` or PNG fallback for older platforms.
