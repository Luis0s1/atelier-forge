### SKILL: APPLE LIQUID GLASS, 4-LAYER TACTILE BUTTONS, AND OPTICAL GEOMETRY
Load for `/theme.glass`, `/create.btn`, and any glass, button, pill, or nested-radius work.

#### 1. iOS 26 Real Liquid Glass Materiality (Zero-Warping Core + Smooth Bezel Refraction)
Based on optical ray-tracing research (`kube.io/blog/liquid-glass-css-svg/` and Apple iOS 26 HIG):
* **Never use `<feTurbulence>` noise for Liquid Glass:** Fractal noise creates ugly pixelated/frosted ripples across the glass. Instead, generate a **smooth Signed Distance Field (SDF) displacement map** via `<canvas>` where the flat interior 92% is pure neutral gray `rgb(128, 128, 128)` (`0px` displacement) and only the outer `8px–14px` curved bezel has a smooth convex gradient (`smootherstep`) bending background light gently toward the edge.
* **Mandatory `color-interpolation-filters="sRGB"`:** Always set `color-interpolation-filters="sRGB"` on `<filter>` so `128` maps accurately to `0.5` neutral displacement without shifting colors or centering.
* **Controlled Top-Left Specular Rim:** Render a single directional light source at `135deg` with a razor-sharp `1px–1.25px` specular highlight along the top and left bevels (`rgba(255, 255, 255, 0.72)`), fading smoothly on the bottom-right edge (`mask-composite: exclude`).
* **Cross-Browser Guarantee:** Layer 1 (`backdrop-filter: blur(6px) saturate(145%)` + specular border) works in Safari, Firefox, and Chrome; Layer 2 (`url(#smooth-bezel-lens)`) adds smooth perimeter refraction in Chromium without hurting 120fps performance.

```html
<svg class="svg-optical-defs" aria-hidden="true" style="position:absolute;width:0;height:0;pointer-events:none;">
  <defs>
    <filter id="smooth-bezel-lens" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feImage id="bezel-map-img" result="map" width="360" height="220" preserveAspectRatio="none" />
      <feDisplacementMap id="svg-glass-disp" in="SourceGraphic" in2="map" scale="12" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </defs>
</svg>
```

```css
.liquid-glass {
  position: relative;
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(6px) saturate(145%) url(#smooth-bezel-lens);
  -webkit-backdrop-filter: blur(6px) saturate(145%);
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.72),
    inset 0 -1px 2px rgba(0, 0, 0, 0.22),
    inset 0 0 12px rgba(255, 255, 255, 0.08),
    0 14px 34px -6px rgba(0, 0, 0, 0.34);
  overflow: hidden;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.liquid-glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.25px;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.72) 0%,
    rgba(255, 255, 255, 0.16) 45%,
    rgba(255, 255, 255, 0.03) 75%,
    rgba(255, 255, 255, 0.38) 100%
  );
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}
```
