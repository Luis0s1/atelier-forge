# STYLE: NEO-BRUTALISM AND HIGH VISUAL TENSION

## 1. Characteristics

- **Solid borders** of `2px` to `3px` in high contrast (near-black on light, near-white on dark).
- **Hard shadows with no blur:** `box-shadow: 4px 4px 0 #09090B`.
- **Sharp corners or a small controlled radius** (`0` to `8px`). No continuous-corner softness.
- **Heavy grotesque display type**, tight leading, uppercase only for short labels.
- **Flat, saturated color blocks** on a neutral base. Keep to the 60-30-10 rule: one dominant neutral, one secondary, one loud accent.

## 2. Interaction: Mechanical Key

On `:hover` and `:active`, the element moves by exactly the shadow offset, so it looks like a physical key being pressed:

```css
.brut-btn {
  border: 3px solid #09090B;
  background: var(--accent);
  box-shadow: 4px 4px 0 #09090B;
  transition: transform 0.1s ease-out, box-shadow 0.1s ease-out;
}
.brut-btn:hover  { transform: translate(2px, 2px); box-shadow: 2px 2px 0 #09090B; }
.brut-btn:active { transform: translate(4px, 4px); box-shadow: 0 0 0 #09090B; }
.brut-btn:focus-visible { outline: 3px solid #09090B; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .brut-btn { transition: none; } }
```

## 3. Guardrails

- Contrast stays at WCAG AA or better; brutalism is loud, not illegible.
- Do not combine with soft gradients or glass. Tension comes from flatness.
- Keep layouts rigid and asymmetric, but keep reading order logical for keyboard and screen-reader users.
