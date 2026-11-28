# SKILL: EMIL KOWALSKI DESIGN ENGINEERING (19 SKILLS, GESTURES, CURVES)

Load for `/test.gm`, `/test.ui`, and any animation, gesture, toast, sheet, or interaction work.

> **Fallback rule:** this file summarizes the catalog. If the user asks for a technique that is not expanded here, say so and ask before consulting the official repository: `https://github.com/emilkowalski/skills` (install with `npx skills@latest add emilkowalski/skills`). Do not invent upstream details. Entries marked "(verify upstream)" are listed by name only; their descriptions here are working summaries, so confirm them against the repository before relying on them.

## 1. Map of the 19 Official Skills (`aiforui.dev/skills`)

### Before building

| Skill | Purpose |
| :--- | :--- |
| `animation-vocabulary` | Turns a vague description of a motion effect into its exact name (for example "bouncy thing when a popover opens" becomes "pop in"), so you can prompt precisely. |
| `pick-ui-library` | Chooses the right library for a frontend task from a curated opinionated list (numbers, OTP inputs, charts, command menus, virtualization, drag and drop, toasts, state, styling). |
| `prototype` | Builds several genuinely different versions of a UI piece behind a visual picker so you can flip through them live and promote one. Run only when explicitly invoked. |
| `ask-emil` | Question-and-answer access to Emil's design engineering opinions (verify upstream). |

### Building the interface

| Skill | Purpose |
| :--- | :--- |
| `emil-design-eng` | Core philosophy on UI polish, component design, animation decisions, and the invisible details that make software feel great. |
| `animate` | Builds an animation from scratch in the order that matters: should it animate at all, purpose, tool, properties, curve and duration, interruption, exit. |
| `choreograph` | Sequencing and staging of multiple animated elements together (verify upstream). |
| `apple-design` | Apple-style interface design and fluid, physical motion for the web: springs, drag, sheets, momentum, materials, typography, reduced motion. |
| `gestures` | Drag, swipe, and sheet interaction patterns with velocity-based decisions (verify upstream). |
| `mobile-native` | Makes a web app feel native on phones: sticky hover, tap highlight, `100vh` bug, input zoom, pull-to-refresh, safe areas, status bar, real-device testing. |

### Refining and reviewing

| Skill | Purpose |
| :--- | :--- |
| `animation-performance` | Keeps animation inside the frame budget: composite-only properties, CSS vs WAAPI vs `requestAnimationFrame`, `will-change`, finding the cause of dropped frames. |
| `break-ui` | Stress-tests UI with worst-case data (long names, huge counts, empty fields, non-Latin text) and reports what broke with fixes. This is the basis of `/test.ui`. |
| `review-animations` | Reviews motion code against a high craft bar; default to flagging, approval is earned. |

### Other recipes

| Skill | Purpose |
| :--- | :--- |
| `find-animation-opportunities` | Read-only search for places that should animate but do not, and rejection of those that should not. Proposes exact values. |
| `improve-animations` | Audits a codebase's motion and produces a prioritized plan with self-contained implementation steps. |
| `remove-animations` | Identifies and removes motion that adds friction, especially for high-frequency actions (verify upstream). |
| `animate-expo` | Animation in React Native and Expo with Reanimated, Gesture Handler, Expo Router, and haptics. Use `animate` for web. |
| `ask-sonner` | Guide to Sonner, the React toast library: setup, promise and loading toasts, theming, positioning, common failures. |
| `learn-taste` | Develops and records a personal taste profile for design decisions (verify upstream). |

## 2. Laws of Physics and Timing

- **Duration:** micro-interactions run between `150ms` and `300ms` and stay under `400ms` (Doherty Threshold: feedback under about 400ms keeps users in flow).
- **Official curves:**

| Use | Curve |
| :--- | :--- |
| Drawers, sheets, modals | `cubic-bezier(0.32, 0.72, 0, 1)` |
| Fast entrances, popovers | `cubic-bezier(0.16, 1, 0.3, 1)` |

- Never use `linear` on UI elements. Exceptions: continuous progress bars, marquees, shimmer, and spinners.
- **Frequency-of-use rule:** the more frequent and repetitive the action (a `Cmd+K` shortcut, switching tabs), the **shorter or absent** the animation should be. Rare, high-meaning moments (first-run, success) can afford more.
- **Spatial continuity (no hard cuts):** menus and popovers originate from the click point via `transform-origin` or CSS Anchor Positioning. Elements that appear should come from somewhere and leave toward somewhere.
- **Safe Triangle:** in diagonal submenus, keep the submenu open while the pointer travels within the triangle between the cursor and the submenu so a straight move to it does not close it.
- **Exits are faster than entrances** (roughly 60 to 70% of the entrance duration), and every animation is interruptible: a new input retargets from the current value instead of restarting.
- **Reduced motion:** always provide `@media (prefers-reduced-motion: reduce)`. Replace movement with an instant change or a short opacity fade; never remove the state change itself.

```css
.popover {
  transform-origin: var(--origin-x, 50%) var(--origin-y, 0%);
  transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease-out;
}
.popover[data-state="closed"] { transform: scale(0.96); opacity: 0; transition-duration: 120ms; }
@media (prefers-reduced-motion: reduce) {
  .popover { transition: opacity 120ms ease-out; transform: none; }
}
```

## 3. Velocity-Based Gestures and Sliders

Decide by **velocity as well as distance**, so a fast short flick works as well as a slow long drag.

- **Drawers (Vaul style):** dismiss when `distance > 45%` of the drawer height **or** `velocity > 0.45 px/ms`. Treat both numbers as tunable tokens and compare with Vaul's current defaults upstream before shipping.
- **Destructive actions (delete account):** use a velocity-gated slider. If released slowly or before the threshold, it springs back to the start and cancels. Pair with an explicit confirmation naming what will be deleted.

```javascript
// Pointer-event drag that measures velocity
let startY = 0, startT = 0, lastY = 0, lastT = 0;
function onDown(e) { startY = lastY = e.clientY; startT = lastT = performance.now(); e.target.setPointerCapture(e.pointerId); }
function onMove(e) {
  const now = performance.now();
  lastY = e.clientY; lastT = now;
  sheet.style.transform = `translateY(${Math.max(0, e.clientY - startY)}px)`;
}
function onUp() {
  const distance = lastY - startY;
  const velocity = distance / Math.max(lastT - startT, 1);       // px per ms
  const shouldClose = distance / sheet.offsetHeight > 0.45 || velocity > 0.45;
  shouldClose ? closeSheet() : snapBack();
}
```

- Use `touch-action` and `overscroll-behavior` correctly so drags do not fight page scroll.
- Add rubber-banding past the limits (diminishing returns on overscroll) instead of a hard stop.
- Provide a keyboard and non-gesture alternative for every gesture (close button, Escape key).

## 4. Springs and Toasts

- Prefer spring physics for gestures and drag releases (retains velocity), and short eased tweens for state changes. Tune with stiffness and damping, not durations, when using springs.
- **Sonner** for toasts: queue calmly, auto-dismiss by reading time, keep messages short, and offer Undo for reversible actions. See `ask-sonner`.

## 5. `/test.gm` and `/test.ui` Procedures

`/test.gm` (motion and FPS):
1. List every animated property. Flag anything other than `transform` and `opacity` that animates continuously.
2. Check durations and curves against section 2. Check frequency-of-use for repeated actions.
3. Confirm reduced-motion handling and interruptibility.
4. Measure on a mid-range mobile device or with CPU throttling in DevTools. Report real numbers; if not measured, say so.

`/test.ui` (break test):
1. Feed worst-case data: 80-character names, unbroken emails, zero items, thousands of items, non-Latin text.
2. Test 320px width, 200% text zoom, and landscape phone.
3. Interrupt animations mid-flight (rapid open/close) and test keyboard-only use.
4. Report each break with the fix.
