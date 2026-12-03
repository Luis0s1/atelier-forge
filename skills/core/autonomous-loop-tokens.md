### SKILL: PERIODIC TOKEN BURN MONITOR, PLAN-FIRST GATE & AUTONOMOUS LOOP (`/loop` ... `/stop`)
Load for every multi-file build, token-constrained session, or continuous `/loop` execution.

#### 1. Plan-First Confirmation Gate (Before Writing Any Code)
* **Blueprint First:** Before generating code for any new feature, game, or site, present a concise architectural plan covering: file tree, minimalist performance-first visual direction, scroll/pointer mechanics, and core features.
* **Ask Permission:** Explicitly ask *"Deseja que eu comece a implementar este plano?"* and wait for user approval before writing files.

#### 2. Periodic Token Burn Rate Monitor & Safe 90%–99% Flush
* **Deliver Only Necessary Files (Diff-Only):** Never re-output untouched files or the entire repository unless the user explicitly asks for all files. Output only the exact files created or modified.
* **Compact High-Signal Code (Ponytail):** Avoid verbose boilerplate, heavy glass/blur bloat, or redundant wrappers to save tokens and keep 120fps performance.
* **Periodic Minute-by-Minute Burn Rate Check:**
  1. Check current context/token usage at the start of a loop cycle, pause briefly between major passes, and re-measure on the next cycle to calculate **token burn rate per minute/cycle** and **remaining percentage**.
  2. As usage approaches **85%–90%**, increase check frequency before every single file write.
  3. **Hard Stop & Deliver at 90%–99%:** The moment estimated token/context usage reaches **90%, 95%, or 99%**, **immediately stop generating new features**, close all syntax cleanly, verify tests, and deliver the completed files to the user before hitting 100% truncation.

#### 3. Continuous Build -> Test -> Visual Check -> Refine Loop (`/loop` & `/stop`)
* **Single-File Verification:** After writing each file, verify balanced brackets/parentheses, valid DOM IDs, and responsive CSS rules before moving to the next file.
* **Post-Build QA & Visual Inspection:** Run automated checks (DOM/route integrity, scroll progress `[0..1]`, desktop & mobile viewport simulation, and visual layout inspection). Fix any bug immediately and re-test.
* **Autonomous `/loop` Mode:** When the user activates `/loop [objetivo]`, research references/mechanics, plan iteratively, build, test, fix errors, and progressively enrich details in cycles **until either the user sends `/stop` OR token usage reaches the 90%–99% safe flush threshold**.
