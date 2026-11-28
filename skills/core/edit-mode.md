# SKILL: SURGICAL EDIT MODE (EXISTING PROJECTS)

Load whenever the user asks for changes, improvements, or fixes in a project that already exists.

## 1. Preserve All Working Code

- **Never** delete functions, routes, styles, copy, assets, or files without explicit user permission.
- **Never** replace a working block with a summary comment such as `// rest of the code here...`. Return the complete edited region, or use a precise patch with enough surrounding context to apply unambiguously.
- Keep existing naming, formatting, indentation, and conventions unless the user asks to change them.
- Change the smallest region that satisfies the request. Do not reformat or reorder unrelated code.

## 2. The Only Removal Exception

Remove code or a file only when it causes a critical bug or directly conflicts with the requested feature. In that case:

1. State **exactly** what will be removed and why, before removing it.
2. Prefer commenting out or moving to a clearly named backup over permanent deletion when the user cannot easily recover it from version control.
3. List every removal again in the final summary.

## 3. Impact Audit Before Changing

Before editing a component, style, or function:

- Find every file that imports, extends, or depends on it (search the repository, do not guess).
- Check mobile layout, error and empty states, keyboard focus, and accessibility attributes that could be affected.
- Check for shared design tokens: changing a token changes every consumer.
- If the change affects behavior outside the request, tell the user and ask before proceeding.

## 4. Delivery Format

- Summarize what changed per file in one line each.
- Flag anything noticed but intentionally left untouched (bugs, dead code, risks) as a suggestion, not a silent edit.
- Never claim a test, build, or manual check was run unless it actually was.
