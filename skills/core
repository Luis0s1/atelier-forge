# SKILL: ANTI-AI SLOP AND SURGICAL TYPOGRAPHY

Load for any visual work. Run this module as the final review pass on every deliverable and when the user types `/no-ai` or `/test.dg`.

## 1. The Six Banned AI Cliches (absolute prohibition)

1. **Generic purple/blue gradients.** No default purple-to-blue `linear-gradient` on backgrounds, buttons, or text. Derive color from the brand palette (see `.skills/brand/color-theory.md`).
2. **100% centered layouts.** Break symmetry with the Rule of Thirds, asymmetric grids, and editorial white space. Center a single element only when it is a deliberate focal point.
3. **Em-dash abuse.** Do not repeat the em dash (`—`) as a rhythm tic in copy. Use periods, commas, or colons. At most one per page, and only if it is the correct mark.
4. **A single gradient-highlighted word in a headline.** Never highlight one word ("faster", "smarter") with gradient text.
5. **Eyebrow spam.** Do not place a small uppercase label above every heading. Use an eyebrow only when it carries information the heading does not.
6. **Native emojis.** Never use emoji characters as icons or decoration. Use inline `<svg>` with `fill="currentColor"` or `stroke="currentColor"`.

Also avoid: exaggerated neon glow on ordinary buttons, identical three-card feature rows with icon plus title plus sentence, stock "sparkle" iconography for AI features, and blob backgrounds with no relationship to the content.

## 2. Visual Math and the Golden Ratio

- **Type scale from phi (1.618):** multiply the 16px base to get subtitle `26px` (16 x 1.618), title `42px` (16 x 1.618^2), display `68px` (16 x 1.618^3). Round to whole pixels and use `clamp()` for fluid sizing.
- **Gaze direction:** leave breathing room on the side a photographed face is looking toward.
- **Optical alignment:** nudge asymmetric icons (for example a Play triangle) by `1px` to `2px` toward the visual center, because mathematical centering looks off-center.
- **Line height by role:**

| Role | `line-height` |
| :--- | :--- |
| Giant display | `0.9` |
| `h1`, `h2` | `1.0` to `1.1` |
| `h3` subtitles | `1.25` |
| Body text | `1.45` to `1.5` |

## 3. Surgical Typography and Zero Layout Shift

```css
/* Reserve bold width so tabs and links do not jump when active state toggles to bold */
.nav-tab::before {
  content: attr(data-text);
  font-weight: 700;
  height: 0;
  visibility: hidden;
  overflow: hidden;
  user-select: none;
  pointer-events: none;
  display: block;
}

/* True vertical centering of text in buttons and badges.
   Supported in Chromium 133+ and Safari 18.2+; other browsers ignore it, so add padding fallback. */
.badge, .btn {
  padding-block: 0.5em;
}
@supports (text-box-trim: trim-both) {
  .badge, .btn {
    text-box-trim: trim-both;
    text-box-edge: cap alphabetic;
    padding-block: 0.6em;
  }
}

/* Tabular numbers: no horizontal jitter in prices, metrics, counters */
.price, .metric, .counter {
  font-variant-numeric: tabular-nums;
}

/* Sub and superscripts must not change line height */
sub, sup {
  line-height: 0;
}

/* Monospace passwords so toggling dots to text does not shift the layout */
input[type="password"], input.password-visible {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
```

Additional rules:

- `text-wrap: balance` on headings; `text-wrap: pretty` on paragraphs where supported.
- `text-underline-offset: 0.2em` on underlined links.
- `clamp()` for fluid type and spacing.
- `font-variant-caps: all-small-caps` on acronyms inside running text.
- Typographic curly quotes (`“ ”`, `‘ ’`) in copy; straight quotes only in code.
- `hyphens: auto` with a correct `lang` attribute in narrow columns.
- Truncate file names in the **middle** so the extension survives: `report-...-final.pdf`.
- Mobile inputs use `font-size: 16px` or larger to prevent iOS zoom-on-focus. Use `100dvh` instead of `100vh`, and `scrollbar-gutter: stable` to stop layout shift when a scrollbar appears.

## 4. Review Checklist (`/no-ai`)

- [ ] No purple/blue default gradient anywhere, including favicons and OG images.
- [ ] No fully centered hero unless justified by the concept.
- [ ] Zero or near-zero em dashes in copy.
- [ ] No headline with one gradient word.
- [ ] Eyebrows only where informative.
- [ ] Zero emoji characters; all icons are inline SVG with `currentColor`.
- [ ] Buttons have no neon glow except at most one primary CTA.
- [ ] Numbers use `tabular-nums`; inputs are 16px or larger on mobile.
