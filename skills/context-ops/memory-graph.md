# SKILL: PERSISTENT MEMORY & CODEBASE GRAPH INDEXING

Keep AI coding agents grounded across long sessions and large repositories without losing architectural rules or blowing up the context window.

## 1. Cross-Session Memory (`claude-mem` & `gbrain`)
- Persist key architectural decisions, naming conventions, approved color tokens, and user design preferences across sessions.
- Never store raw secrets, `.env` values, or API keys in memory files.
- Before starting a refactor, query stored session memory to avoid reverting previously approved user choices.

## 2. Codebase Packing & AST Graph Indexing (`Repomix`, `CodeGraph`, `jCodeMunch`)
- **Repomix:** Pack targeted directories (e.g., `src/` or `.skills/`) into a single clean, token-counted snapshot when onboarding a new AI session or performing a full security/design audit.
- **CodeGraph & jCodeMunch:** Build dependency and symbol graphs so the agent inspects only the exact functions, components, and CSS tokens connected to the requested edit—preventing blind full-file rewrites and accidental deletions.
