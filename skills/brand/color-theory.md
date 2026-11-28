# SKILL: COLOR THEORY, 60-30-10, AND GRADIENTS WITHOUT A GRAY ZONE

Load when choosing a palette, building a theme, or writing any gradient.

## 1. The 60-30-10 System

| Share | Role | Typical use |
| :--- | :--- | :--- |
| **60%** dominant (base) | Page background | `#F8FAFC` in light mode, OLED `#09090B` in dark mode |
| **30%** secondary (surface) | Cards, sidebars, grouping | Semi-transparent `rgba` borders and fills |
| **10%** accent | Primary CTAs, active states, critical decision points | One accent only; never decorative |

Define all three as custom properties in `tokens.css` for light and dark, and check contrast (WCAG AA: 4.5:1 for body text, 3:1 for large text and UI boundaries).

## 2. Harmony by the Golden Angle (137.5 degrees)

- Pick the primary hue on the color wheel and rotate by **137.5 degrees** (the golden angle) to get a secondary hue with strong, non-obvious contrast. This is a design heuristic, not a law: always verify contrast and mood by eye.
- For a third supporting color, reduce saturation and raise lightness of the base color.
- Work in `oklch()` so equal lightness steps look equal:

```css
:root {
  --hue-primary: 255;
  --hue-secondary: calc(var(--hue-primary) + 137.5); /* wraps automatically in oklch */
  --accent: oklch(0.62 0.19 var(--hue-primary));
  --accent-2: oklch(0.70 0.14 var(--hue-secondary));
  --accent-support: oklch(0.82 0.06 var(--hue-primary));
}
```

## 3. Gradients Without a Gray Zone

Interpolating directly between two colors on opposite sides of the wheel (for example orange `#FF6B00` to blue `#0066FF`) passes through a muddy gray midpoint in sRGB.

Two fixes (use either or both):

1. **Add an intermediate stop at 50%** with a vivid color that sits between them (for example magenta).
2. **Declare the interpolation space** so the browser avoids the gray zone:

```css
.hero-gradient {
  background: linear-gradient(135deg in oklch, #FF6B00, #0066FF);
}
/* With an explicit third stop and a fallback for older browsers */
.hero-gradient-safe {
  background: linear-gradient(135deg, #FF6B00 0%, #E01E8C 50%, #0066FF 100%);
  background: linear-gradient(135deg in oklch, #FF6B00 0%, #E01E8C 50%, #0066FF 100%);
}
```

Reminder: gradients must also pass the anti-AI rule. No default purple-to-blue, and no single gradient word in a headline.

## 4. Color Semantics

| Color family | Meaning | Use |
| :--- | :--- | :--- |
| Deep blue, indigo | Trust, engineering, infrastructure | Dev tools, B2B, platforms |
| Emerald, mint | Success, growth, finance, safety | Confirmations, positive deltas |
| Amber, burnt orange | Controlled urgency, creative energy, warnings | Alerts, limited offers (never fake scarcity) |
| Crimson, deep red | Critical error, irreversible destructive actions | Delete account, failed payment |

Never use vivid red on simple "Cancel" or "Back" buttons. Never encode meaning with color alone: pair it with an icon or label for color-blind users.
