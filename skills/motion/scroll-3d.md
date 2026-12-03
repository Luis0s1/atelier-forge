# SKILL: SMOOTH SCROLL (LENIS), GSAP, GLOWING CARD, AND WEBGL / 3D

Load for smooth scrolling, scroll-driven choreography, shaders, and 3D scenes.

## 1. Lenis Smooth Scroll (`github.com/darkroomengineering/lenis`)

Install: `npm i lenis`. Use `autoRaf: true` for standalone use. When GSAP ScrollTrigger is present, drive Lenis from the GSAP ticker instead so there is one animation loop.

```javascript
import Lenis from 'lenis';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;

if (!reduce) {
  lenis = new Lenis({ autoRaf: true });
}
```

With GSAP ScrollTrigger:

```javascript
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();                       // autoRaf off: GSAP drives the loop
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

Rules:

- Never enable smooth scroll for users with `prefers-reduced-motion: reduce`.
- Keep native behavior for nested scrollable areas (add `data-lenis-prevent` to modals, code blocks, and maps).
- Verify keyboard scrolling, anchor links, and `scroll-margin-top` still work.
- Call `lenis.destroy()` on component unmount in SPAs.

## 2. GSAP and Animated Micro-Components

- **GSAP skills plugin:** `/plugin marketplace add greensock/gsap-skills`.
- Use `ScrollTrigger` only for complex choreography (pinning, scrubbed timelines, multi-element sequences). For simple reveals, prefer native CSS scroll-driven animation with a safe fallback:

```css
.reveal { opacity: 1; transform: none; }
@supports (animation-timeline: view()) {
  .reveal {
    animation: reveal-in linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 60%;
  }
  @keyframes reveal-in {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
}
@media (prefers-reduced-motion: reduce) {
  .reveal { animation: none; opacity: 1; transform: none; }
}
```

### GlowingCard (Motion, formerly Framer Motion)

A rotating conic-gradient border. The glow stays restrained (one accent, low opacity) to respect the anti-AI lock.

```tsx
import { motion, useReducedMotion } from 'motion/react';

export function GlowingCard({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <div className="glow-card">
      <motion.div
        className="glow-card__ring"
        aria-hidden="true"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      <div className="glow-card__body">{children}</div>
    </div>
  );
}
```

```css
.glow-card { position: relative; border-radius: 20px; padding: 1px; overflow: hidden; isolation: isolate; }
.glow-card__ring {
  position: absolute; inset: -50%; z-index: -1;
  background: conic-gradient(from 0deg, transparent 0 70%, var(--accent) 85%, transparent 100%);
  opacity: 0.6;
}
.glow-card__body { background: var(--surface); border-radius: 19px; padding: 24px; }
```

## 3. 3D, Shaders, and Creative Tools

| Tool | Use for | Notes |
| :--- | :--- | :--- |
| **Spline** | Light interactive 3D scenes designed visually | Export or embed; always set a static poster image and lazy-load below the fold |
| **React Three Fiber (R3F)** | Custom WebGL scenes inside React | Use `frameloop="demand"` for mostly static scenes; dispose geometries and materials on unmount |
| **ShaderGradient** | Fluid animated gradient backgrounds | Heavy on mobile; cap device pixel ratio and provide a static gradient fallback |
| **Liquid Logo** | Metallic or liquid brand marks | Use for a single hero mark, never repeated |

Performance and accessibility rules for any WebGL element:

- Lazy-load and mount only when near the viewport (`IntersectionObserver`). Pause the render loop when off screen or when `document.hidden`.
- Cap `devicePixelRatio` (for example `Math.min(devicePixelRatio, 2)`).
- Provide a non-WebGL fallback (poster or CSS gradient) for unsupported devices, low-power mode, and reduced motion.
- Never place essential content or navigation inside a canvas.
- Keep 3D payloads small (compressed textures, Draco or Meshopt for geometry) and see `.skills/core/perf.md`.
### SKILL: SCROLL-LINKED CHOREOGRAPHY, 3D TRANSITIONS & MOTION PREFERENCE DISCOVERY
Load whenever implementing scroll-driven animations, sticky stages, 3D device transitions, or horizontal project rails.

#### 1. Mandatory Discovery Question: Motion & Battery-Saver Policy
Whenever a user asks for custom scroll animations or 3D scroll choreography, **always ask before or alongside setup**:
> *"Deseja incluir nas configurações/topo do site um botão para o usuário ativar/desativar as animações de rolagem ou obedecer automaticamente ao modo de economia de bateria / redução de movimento do celular (`prefers-reduced-motion`)?"*

* **If YES (User Control + System Sync):** Provide a toggle (`active` | `system` | `off`) saved in `localStorage` that toggles a `body.reduce-motion` class, disabling `position: sticky` tracks cleanly when set to `off` or when `prefers-reduced-motion: reduce` is active in `system` mode.
* **If NO (Always Active):** Do NOT wrap sticky scroll layouts in unconditional `@media (prefers-reduced-motion: reduce)` overrides that freeze animations on phones in battery-saver mode.

#### 2. Technical Architecture (Zero-Lag Mobile & Desktop)
* **Sticky Anchor Rule:** Always set `overflow-x: clip` on `body` (never `overflow-x: hidden`). Keep tall sticky scroll zones (`height: 220vh`) as full-width sections (never trapped inside short grid rows).
* **On-Demand Scroll Tick:** Drive `transform` and `opacity` inside a `requestAnimationFrame` throttle triggered by `scroll`, `touchmove`, and `resize` events (no infinite idle frame loops).
* **Choreography Patterns:**
  1. *3D Device Handoff:* Rotate 3D Laptop (`rotateX`/`rotateY`) while rising and launching a 3D Smartphone upward on scroll progress $p \in [0, 1]$.
  2. *Slow-Motion Card Reveal:* Ease scroll curve to `0.30x` in the middle of a sticky zone while staggering 3 linked cards into view.
  3. *Opposite Horizontal Rails:* Translate top rail by `-easedP * maxShift` and bottom rail by `-(1 - easedP) * maxShift`.