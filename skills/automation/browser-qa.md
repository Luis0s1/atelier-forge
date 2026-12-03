# SKILL: BROWSER QA, PIXEL INSPECTION & E2E VERIFICATION

Verify every generated interface in a real headless browser before declaring a task complete.

## 1. Visual & Pixel Inspection (`pxpipe` & `agent-browser`)
- **pxpipe:** Inspect computed CSS styles, sub-pixel alignment, nested border radii, contrast ratios, and horizontal overflow across desktop (`1440x900`) and mobile (`390x844`) viewports.
- **agent-browser:** Navigate interactive flows autonomously, verify language switchers (`EN`/`PT`/`ES`), test modal focus traps, and confirm zero console or network errors.

## 2. Automated E2E & Break-UI Testing (`Playwright`)
- Run Playwright checks to validate `/test.ui` stress cases:
  1. Inject 3x longer strings into headings, pills, and cards to confirm zero text clipping or layout collapse.
  2. Throttle network to Slow 3G to verify Nielsen loading states (`<1s` none, `1-3s` shimmer skeleton, `>10s` progress + cancel).
  3. Toggle `prefers-reduced-motion: reduce` and verify all animations settle cleanly.
