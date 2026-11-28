# STYLE: TACTILE 3D AND CLAYMORPHISM

## 1. Characteristics

- **Soft volumes with dual inner lighting:** a light `inset` highlight at the top-left and a darker `inset` shade at the bottom-right.
- **Very rounded corners**, using `corner-shape: squircle` as progressive enhancement (see `.skills/motion/glass.md` for the fallback pattern).
- **Wide, soft outer shadows** that match one consistent light direction across the whole interface.
- **Warm, slightly desaturated pastels** with one saturated accent.
- **Integration with 3D:** hero objects built in **Spline** or **React Three Fiber** (see `.skills/motion/scroll-3d.md`).

## 2. Base Recipe

```css
.clay {
  --clay-bg: oklch(0.92 0.04 85);
  background: var(--clay-bg);
  border-radius: 28px;
  box-shadow:
    inset 6px 6px 12px rgba(255, 255, 255, 0.7),   /* top-left light */
    inset -6px -6px 12px rgba(0, 0, 0, 0.12),      /* bottom-right shade */
    0 18px 40px rgba(60, 40, 20, 0.18);            /* soft cast shadow */
}
@supports (corner-shape: squircle) {
  .clay { border-radius: 36px; corner-shape: squircle; }
}
.clay:active { transform: scale(0.98); }
```

## 3. Guardrails

- Keep the light source consistent. Mixed directions break the illusion.
- Maintain text contrast on soft surfaces (soft backgrounds hide low-contrast mistakes).
- 3D scenes must have a static poster fallback, lazy loading, and a `prefers-reduced-motion` path. See `.skills/core/perf.md` for budgets.
