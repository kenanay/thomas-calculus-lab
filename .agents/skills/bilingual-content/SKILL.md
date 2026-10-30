---
name: bilingual-content
description: Implement or review Turkish-default and English-equivalent routes, UI copy, number parsing, search, accessibility text, and locale behavior for this calculus app.
---

# Bilingual Content

Use `docs/MASTER_PLAN.md` §22–23 as the source of truth.

- Keep `tr` the default at `/`; generate explicit `/tr` and `/en` static routes without browser-language redirects, cookies, or middleware.
- Keep topic IDs, AST identifiers, symbols, LaTeX, numeric results, and simulation state language-independent.
- Require complete TR/EN UI, metadata, errors, labels, and accessibility text. Do not silently invent missing translations.
- Normalize Turkish text with NFC and locale-aware casing/collation.
- Parse localized numbers only in typed numeric fields. Accept unambiguous `1,5` and `1.5`; never apply a global comma replacement to formulas or lists.
- Test Turkish characters, `html lang`, keyboard labels, locale links, stateless reload behavior, and static export routes.
