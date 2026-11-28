# SKILL: MASCOT ENGINEERING AND GAMIFICATION

Load for `/create.mascot` and any request for a brand character. Well-placed characters can improve engagement and retention in gamified flows. Treat any specific retention figure you have seen quoted (for example +37%) as an anecdote to test with your own analytics, not a guarantee.

## 1. Mandatory Discovery: 3 Questions

Ask before generating anything:

1. **Brand personality:** technical, welcoming, or irreverent?
2. **Visual style:** minimalist vector, tactile 3D, pixel art, or editorial illustration? (Must match the chosen system from `.skills/styles/index.md`.)
3. **Role:** onboarding guide, tutor, or achievement celebrator?

## 2. Shape Language and 4 Expressions

- Design for a recognizable **silhouette** first: it must read as a solid black shape.
- Use one dominant primitive (circle for friendly, square for stable, triangle for energetic) and keep proportions consistent across all states.
- Produce four emotional states:

| State | Used for |
| :--- | :--- |
| `idle` / `loading` | Waiting, background work |
| `confused` / `error` | Failures, 404 pages |
| `curious` / `empty` | Empty states, first-run prompts |
| `celebrate` / `success` | Goals reached, completed milestones |

- Deliver as inline SVG using `currentColor` plus CSS custom properties for accent parts. No emojis, no raster sprites.

## 3. The 4-Point Appearance Rule (zero pollution)

Show the mascot **only** in these four places:

1. **Loading or waiting** states
2. **Error or 404** pages
3. **Empty states** (screens with no data yet)
4. **Gamification** moments (celebrating goals and milestones)

Never place the mascot in the navigation bar, in marketing hero sections as decoration, on forms, in checkout, or on any screen where the user is completing a critical task.

## 4. Motion and Accessibility

- Mascot animation follows `.skills/motion/kowalski.md`: short, purposeful, interruptible, and disabled under `prefers-reduced-motion`.
- Provide descriptive `aria-label` or `<title>` text, or `aria-hidden="true"` when purely decorative beside a text message.
- The message must be fully understandable without the mascot.
