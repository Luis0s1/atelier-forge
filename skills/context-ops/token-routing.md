# SKILL: CONTEXT COMPRESSION, TOKEN OPS & MODEL ROUTING

Optimize agent latency, context hygiene, and multi-model execution using structured context engineering workflows.

## 1. Context Window Optimization (`Headroom`, `context-mode`, `Caveman`)
- **Headroom & context-mode:** Strip redundant boilerplate, lockfiles, and build artifacts (`node_modules/`, `dist/`, `.next/`) from agent reads so active context stays focused on live source code.
- **Caveman Mode:** When executing rapid terminal tasks, bug fixes, or repetitive refactors, switch to ultra-concise output mode (code + exact diff summary only, zero filler prose) unless the user asks for an explanation.

## 2. Skill & Execution Observability (`Skill Inspector`, `Task Observer`, `Code Burn`)
- **Skill Inspector:** Audit active `.skills/` files for conflicting instructions, duplicate rules, or bloated token footprints.
- **Task Observer & Code Burn:** Track multi-step agent execution plans and monitor token consumption per task; split heavy generation tasks into modular steps when approaching context limits.

## 3. Multi-Provider Routing (`OmniRoute` & `free-claude-code`)
- Route heavy architectural reasoning and visual design audits to frontier reasoning models, while delegating repetitive boilerplate, translations, and formatting checks to fast, low-cost, or free-tier endpoints via `OmniRoute`.
