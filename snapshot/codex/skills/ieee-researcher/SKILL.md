---
name: ieee-researcher
description: Routes IEEE-related research, writing, editing, review, and revision tasks to the archived IEEE sub-skills.
---

# IEEE Researcher Router

Use this active entry point for any IEEE-related task. The detailed skills are
archived under `/Users/dieinthesea/.codex/skill-archives/ieee/` and should be
loaded from there as needed.

## Route by intent

| User intent | Archived skill |
|---|---|
| Keyword paper search | `ieee-search` |
| Author, venue, year, DOI, or Boolean filters | `ieee-advanced-search` |
| IEEE/ANSI standards or IEC/ISO counterparts | `ieee-standards-search` |
| Journal, conference, or issue browsing | `ieee-journal-browse` |
| Inspect one paper's metadata | `ieee-paper-detail` |
| Parse the current Xplore result page | `ieee-parse-results` |
| Move, sort, or paginate an active result set | `ieee-navigate-pages` |
| Export citations or push to Zotero | `ieee-export` |
| Download an accessible paper PDF | `ieee-download` |

For IEEE manuscript writing, editing, review, or revision, first identify the
document operation and then use the matching document or writing tool. Add the
archived IEEE skill when the task also needs literature search, standards
checking, paper metadata, citation export, or PDF retrieval. Do not use a
search skill as a substitute for manuscript editing.

## Execution rules

- Load the selected archived `SKILL.md` before performing its workflow.
- Preserve each IEEE article number (`arnumber`) across search, detail,
  export, and download steps.
- Before browser interaction, load and follow `$browser:control-in-app-browser`
  when available. Keep browser operations serial in one browser context.
- Never bypass sign-in, CAPTCHA, paywalls, or access controls. Ask the user to
  complete required verification in the selected browser.
- Use precise quoted phrases, AND between distinct concepts, and OR only for
  synonyms. Reply in the user's language.
