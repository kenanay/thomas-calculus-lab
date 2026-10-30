---
name: polyglot-examples
description: Produce and verify equivalent Python, C, C++, Rust, and TypeScript examples that compute the same documented mathematical case.
---

# Polyglot Examples

Read `docs/MASTER_PLAN.md` §14 and §25.

- Start from one explicit input, algorithm, expected output, and floating-point tolerance.
- Keep examples idiomatic but semantically equivalent across all required languages.
- Compile or run every claimed example and record the actual commands/output evidence.
- Present C/C++/Rust as verified source or selected precompiled WASM; do not promise a general browser compiler.
- Load Pyodide only on explicit user action; do not imply browser PyTorch support.
