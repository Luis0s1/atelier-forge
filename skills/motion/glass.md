# SKILL: APPLE LIQUID GLASS, 4-LAYER TACTILE BUTTONS, AND OPTICAL GEOMETRY

Load for `/theme.glass`, `/create.btn`, and any glass, button, pill, or nested-radius work.

## 1. Liquid Glass Materiality

- Combine `backdrop-filter: blur(20px) saturate(180%)` with a translucent background and a subtle specular edge: `border: 1px solid rgba(255, 255, 255, 0.15)`.
- For iOS 26-style light refraction on a hero element, use an inline `<svg>` filter with `<feTurbulence>` and `<feDisplacementMap>` referenced from `backdrop-filter: url(#liquid)`. This works in Chromium only. Provide the plain blur version as the fallback, and keep the effect to one or two elements.
- **Continuous corners (squircles):** `border-radius: 24px` plus `corner-shape: squircle` as progressive enhancement. `corner-shape` is currently Chromium-only, so unsupported browsers keep the normal rounded corner.

```css
.glass {
  background: rgba(255, 255, 255, 0.12);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  backdrop-filter: blur(20px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 24px;
}
@supports (corner-shape: squircle) {
  .glass { border-radius: 32px; corner-shape: squircle; }
}
/* Respect users who ask for less transparency */
@media (prefers-reduced-transparency: reduce) {
  .glass { background: var(--surface-solid); backdrop-filter: none; -webkit-backdrop-filter: none; }
}
```

- Keep text contrast at WCAG AA over any background that can appear behind the glass. Test over the lightest and darkest content.
- Glass is GPU-heavy. Limit the number of simultaneous blurred layers and see `.skills/core/perf.md` (static blur baking).

## 2. Anatomy of the Premium 4-Layer Button (Controlled Light)

> **Anti-AI lock:** never put an exaggerated neon glow on ordinary buttons. Light must be subtle and physical, with a **thin top specular highlight**. A stronger luminous accent is allowed only on the single primary CTA, and only when the style (for example Cyber Neon) calls for it.

The four layers:

1. **Top specular light:** a subtle 1px inner highlight on the upper edge.
2. **Bottom inner shade:** a 1px inner dark line that gives the base thickness.
3. **Contact shadow:** a tight shadow where the button touches the page.
4. **Ambient elevation:** a soft diffuse shadow for natural lift.

```css
.btn-tactile {
  --btn-top: oklch(0.58 0.17 255);
  --btn-bottom: oklch(0.48 0.17 255);
  background: linear-gradient(180deg, var(--btn-top), var(--btn-bottom));
  color: #fff;
  border: 0;
  padding: 0.7em 1.2em;
  border-radius: 12px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.28),   /* 1. subtle top specular light */
    inset 0 -1px 0 rgba(0, 0, 0, 0.25),        /* 2. inner bottom shade */
    0 2px 4px rgba(0, 0, 0, 0.25),             /* 3. contact with the page */
    0 6px 16px rgba(0, 0, 0, 0.12);            /* 4. natural diffuse elevation */
  transition: transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.15s ease-out;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.btn-tactile:hover { transform: translateY(-1px); }
.btn-tactile:active {
  transform: scale(0.97) translateY(1px);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.35);
}
.btn-tactile:focus-visible { outline: 2px solid var(--btn-top); outline-offset: 3px; }
.btn-tactile:disabled { opacity: 0.5; box-shadow: none; transform: none; }
@media (hover: none) { .btn-tactile:hover { transform: none; } }
@media (prefers-reduced-motion: reduce) { .btn-tactile { transition: none; } }
```

The gradient above is a small same-hue lightness shift, not a decorative multi-hue gradient. Keep hit area at least 44x44px (see `.skills/cro-seo/conversion.md`).

## 3. Nested Corners, Pi Pills, and Scrollers

- **Nested corners:** the inner radius equals the outer radius minus the padding between them.

```css
.card { --outer-radius: 24px; --padding: 8px; border-radius: var(--outer-radius); padding: var(--padding); }
.card > .inner { border-radius: calc(var(--outer-radius) - var(--padding)); }
```

- **Pill optical compensation (pi):** never use `9999px` inside formulas. Define the radius from the height, then add padding so text does not look crowded against the round ends. The area correction factor is `1 - pi/4 = 0.2146`, written here as `(1 - 0.7854)`:

```css
.pill {
  --pill-height: 40px;
  --pill-radius: calc(var(--pill-height) / 2);
  height: var(--pill-height);
  border-radius: var(--pill-radius);
  padding-inline: 16px;
}
/* Icon or text adjacent to the round end gets extra optical padding */
.pill > :first-child { padding-inline-start: calc((1 - 0.7854) * var(--pill-radius)); }
.pill > :last-child  { padding-inline-end:   calc((1 - 0.7854) * var(--pill-radius)); }
```

- **Edge fades on horizontal scrollers:** avoid hard clipping.

```css
.scroller {
  overflow-x: auto;
  mask-image: linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent);
  scrollbar-width: none;
}
```

- **Anchor positioning:** use CSS Anchor Positioning (`anchor-name`, `position-anchor`) for tooltips and popovers where supported, with a JS fallback.
