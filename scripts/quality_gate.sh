#!/usr/bin/env sh
set -eu

python3 scripts/policy_guard.py
npm run lint
npm run typecheck
npm run test
npm run build
npm run verify:static
npm run test:e2e
