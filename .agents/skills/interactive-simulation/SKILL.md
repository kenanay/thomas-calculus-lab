---
name: interactive-simulation
description: Build interactive math simulations whose controls, formula, table, proof steps, and visuals consume one validated pure-math result.
---

# Interactive Simulation

Read `docs/MASTER_PLAN.md` §8, §16.3, and the relevant simulation catalog entry.

- Define typed input, validated pure computation, typed result, then presentation adapters.
- Never evaluate user input with `eval`, `Function`, Python `exec`, or shell.
- Handle domain, dimension, singular, non-finite, and unsupported inputs explicitly.
- Keep interaction state in page memory only; provide reset and no progress persistence.
- Provide keyboard/numeric alternatives, reduced-motion support, and a textual/table equivalent for important visual output.
- Prove correctness with golden cases before relying on visual inspection.
