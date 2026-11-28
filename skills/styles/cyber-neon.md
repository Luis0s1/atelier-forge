# STYLE: CYBER NEON AND DARK OLED

## 1. Base

- Background `#09090B` (near-black suitable for OLED) with CSS-only geometric grids (`0 KB` of images) and monospaced technical details (coordinates, version tags, status lines).
- One neon hue per project (cyan, magenta, or lime), plus neutrals. A second neon only as a rare alert color.

## 2. Realistic Neon

A real neon tube has a near-white hot core and colored light bleeding outward. Reproduce it with a white core and stacked `text-shadow` layers whose radius roughly doubles:

```css
.neon {
  --neon: #22d3ee;
  color: #ffffff;
  text-shadow:
    0 0 12px var(--neon),
    0 0 28px var(--neon),
    0 0 60px var(--neon);
}
.grid-bg {
  background-image:
    linear-gradient(rgba(34, 211, 238, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(34, 211, 238, 0.08) 1px, transparent 1px);
  background-size: 32px 32px;
}
@media (prefers-reduced-motion: reduce) { .neon { animation: none; } }
```

## 3. Guardrails

- **Anti-AI rule still applies:** neon glow is reserved for headings, one primary CTA, and focal accents. Ordinary buttons use the 4-layer tactile recipe with controlled light, not glow.
- Avoid flicker animations by default. If used, keep them off during `prefers-reduced-motion` and well under three flashes per second (WCAG 2.3.1).
- Check contrast: neon text on black is usually fine; neon on mid-gray often is not.
- Large `text-shadow` and blur are paint-heavy. Use them on a few elements, not whole paragraphs, and see `.skills/core/perf.md` for static blur baking.
