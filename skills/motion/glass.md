### SKILL: APPLE LIQUID GLASS, 4-LAYER TACTILE BUTTONS, AND OPTICAL GEOMETRY
Load for `/theme.glass`, `/create.btn`, and any glass, button, pill, or nested-radius work.

#### 1. iOS 26 Real Liquid Glass Materiality (Peripheral Rim Refraction vs. Surface Refraction)
* **Core Optical Principle (iPhone / iOS 26 Standard):** Real Liquid Glass never distorts the reading center of a card or button. Instead, it keeps the inner surface clean (`backdrop-filter: blur(...) saturate(...)`) so text remains 100% sharp, and applies **strong optical refraction + chromatic dispersion exclusively inside the peripheral rim/bezel** using `mask-composite: exclude` over an inline SVG `<feDisplacementMap>` filter.
* **Optional Full-Surface Mode:** Provide a secondary toggle class (`.full-distortion`) when the user explicitly requests whole-surface liquid warping (e.g., interactive water/lens hero widgets).
* **Continuous Corners (Squircles):** Always pair `border-radius: 28px` (or `34px` on floating cards) with `corner-shape: squircle` as progressive enhancement inside `@supports (corner-shape: squircle)`.
* **Specular Rim & Pointer Glint:** Combine directional `box-shadow: inset` highlights (top/left bright specular edge, subtle bottom inner shade) with a radial cursor-tracked specular reflection (`--mx`, `--my`).

```html
<!-- Inline SVG Optical Refraction Filter (place once in body) -->
<svg class="svg-optical-defs" aria-hidden="true" style="position:absolute;width:0;height:0;pointer-events:none;">
  <defs>
    <filter id="ios-edge-refraction" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
      <feTurbulence id="glass-turb" type="fractalNoise" baseFrequency="0.014 0.014" numOctaves="2" seed="4" result="noise" />
      <feGaussianBlur in="noise" stdDeviation="3" result="lensMap" />
      <feDisplacementMap id="glass-disp" in="SourceGraphic" in2="lensMap" scale="46" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>
```

```css
:root {
  --glass-blur: 14px;
  --glass-sat: 195%;
  --glass-alpha: 0.16;
  --glass-specular: 0.62;
  --glass-rim-width: 22px;
}

.real-glass {
  position: relative;
  border-radius: 28px;
  background:
    radial-gradient(
      320px circle at var(--mx, 30%) var(--my, 20%),
      rgba(255, 255, 255, calc(var(--glass-specular) * 0.36)),
      transparent 65%
    ),
    rgba(22, 22, 28, var(--glass-alpha));
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-sat));
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-sat));
  box-shadow:
    inset 0 1.5px 1px rgba(255, 255, 255, var(--glass-specular)),
    inset 0 -1.5px 2px rgba(255, 255, 255, calc(var(--glass-specular) * 0.28)),
    0 22px 46px -12px rgba(0, 0, 0, 0.5);
}

/* iOS 26 Peripheral Bezel Refraction (Strong light bending only on the edges) */
.real-glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: var(--glass-rim-width);
  backdrop-filter: url(#ios-edge-refraction) blur(2px) saturate(225%) brightness(1.14);
  -webkit-backdrop-filter: url(#ios-edge-refraction) blur(2px) saturate(225%) brightness(1.14);
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, var(--glass-specular)),
    rgba(255, 255, 255, 0.05) 48%,
    rgba(255, 255, 255, calc(var(--glass-specular) * 0.68)) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

/* Optional Whole-Surface Refraction Mode */
.real-glass.full-refraction {
  backdrop-filter: url(#ios-edge-refraction) blur(var(--glass-blur)) saturate(var(--glass-sat));
  -webkit-backdrop-filter: url(#ios-edge-refraction) blur(var(--glass-blur)) saturate(var(--glass-sat));
}
.real-glass.full-refraction::before {
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  padding: 1.5px;
}

@supports (corner-shape: squircle) {
  .real-glass { border-radius: 34px; corner-shape: squircle; }
}

@media (prefers-reduced-transparency: reduce) {
  .real-glass { background: #141418; backdrop-filter: none; -webkit-backdrop-filter: none; }
}
```

* Keep text contrast at WCAG AA over any background that can appear behind the glass. Test over the lightest and darkest content.
* Glass is GPU-heavy. Keep the SVG `feDisplacementMap` bezel active on primary hero/widget surfaces or when configured by the user, and see `.skills/core/perf.md` (static blur baking).

#### 2. Anatomy of the Premium 4-Layer Button (Controlled Light)
**Anti-AI lock:** never put an exaggerated neon glow on ordinary buttons. Light must be subtle and physical, with a **thin top specular highlight**. A stronger luminous accent is allowed only on the single primary CTA, and only when the style (for example Cyber Neon) calls for it.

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

#### 3. Nested Corners, Pi Pills, and Scrollers
* **Nested corners:** the inner radius equals the outer radius minus the padding between them.
```css
.card { --outer-radius: 24px; --padding: 8px; border-radius: var(--outer-radius); padding: var(--padding); }
.card > .inner { border-radius: calc(var(--outer-radius) - var(--padding)); }
```
* **Pill optical compensation (pi):** never use `9999px` inside formulas. Define the radius from the height, then add padding so text does not look crowded against the round ends. The area correction factor is $1 - \pi/4 = 0.2146$, written here as `(1 - 0.7854)`:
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
* **Edge fades on horizontal scrollers:** avoid hard clipping.
```css
.scroller {
  overflow-x: auto;
  mask-image: linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 24px, black calc(100% - 24px), transparent);
  scrollbar-width: none;
}
```
* **Anchor positioning:** use CSS Anchor Positioning (`anchor-name`, `position-anchor`) for tooltips and popovers where supported, with a JS fallback.
