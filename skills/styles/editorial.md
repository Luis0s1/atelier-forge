# STYLE: SWISS EDITORIAL DESIGN AND 3-PLANE TYPOGRAPHY

## 1. Structure

- **Asymmetric grids** inspired by the International Typographic Style (Josef Muller-Brockmann): a 12-column grid with deliberately uneven use, so some columns stay empty.
- **Strict flush-left alignment.** Ragged right. No centered body text.
- **Hairline rules:** thin semi-transparent dividers, for example `border-top: 1px solid rgba(0, 0, 0, 0.12)` (use `rgba(255, 255, 255, 0.14)` in dark mode).
- **Generous negative space:** margins and gaps that feel like a gallery wall. Whitespace is content.
- **Type pairing:** one grotesque or neo-grotesque sans plus, optionally, one serif for long-form text. Maximum two families.

## 2. Three-Plane Hero Typography

Build the hero in three stacked planes:

1. **Back plane:** atmosphere or subtle texture (grain, paper, soft gradient).
2. **Middle plane:** giant display headline with `line-height: 0.9` and tight tracking.
3. **Front plane:** a cut-out subject or object overlapping part of the letters, with a soft realistic shadow.

```css
.hero { position: relative; isolation: isolate; }
.hero__bg    { position: absolute; inset: 0; z-index: -2; }
.hero__title { font-size: clamp(4rem, 12vw, 11rem); line-height: 0.9; letter-spacing: -0.04em; z-index: -1; position: relative; }
.hero__subject {
  position: absolute; z-index: 1; inset-inline-end: 8%; bottom: 0;
  filter: drop-shadow(0 24px 32px rgba(0, 0, 0, 0.25));
}
```

Provide a text alternative: the headline stays real HTML text (never baked into an image), and the subject image has meaningful `alt` or is `aria-hidden` if decorative.

## 3. Controlled Textures (maximum 2 per project)

Pick at most two: grainy gradients, paper texture, halftone, fluted glass, or blueprint grids. Generate with CSS or inline SVG filters when possible to keep the weight near zero, and never reduce text contrast below WCAG AA.

## 4. Do and Don't

- Do: align baselines across columns, use real typographic numerals, set captions small and consistent.
- Don't: add drop shadows to text, center everything, or fill every column.
