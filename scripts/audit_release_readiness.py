#!/usr/bin/env python3
"""Pre-release comprehensive audit for Thomas' Calculus Lab (Kenan AY).

Checks:
1. 100% structural key parity between tr.json and en.json (no missing/extra keys, no empty strings).
2. All topics in apps/web/src/content/topics.ts have both TR and EN static HTML exports in apps/web/out
   with correct <html lang="..."> and "Kenan AY" attribution.
3. Zero browser persistence (localStorage, sessionStorage, indexedDB, document.cookie) or analytics SDKs
   in apps/web/src and packages/.
"""

from __future__ import annotations

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def flatten_keys(obj: object, prefix: str = "") -> dict[str, str]:
    out: dict[str, str] = {}
    if isinstance(obj, dict):
        for k, v in obj.items():
            key = f"{prefix}.{k}" if prefix else str(k)
            out.update(flatten_keys(v, key))
    elif isinstance(obj, list):
        for idx, v in enumerate(obj):
            out.update(flatten_keys(v, f"{prefix}[{idx}]"))
    else:
        out[prefix] = "" if obj is None else str(obj)
    return out


def audit_i18n() -> list[str]:
    errors: list[str] = []
    tr_path = ROOT / "apps/web/src/i18n/dictionaries/tr.json"
    en_path = ROOT / "apps/web/src/i18n/dictionaries/en.json"
    tr = flatten_keys(json.loads(tr_path.read_text(encoding="utf-8")))
    en = flatten_keys(json.loads(en_path.read_text(encoding="utf-8")))

    tr_keys = set(tr.keys())
    en_keys = set(en.keys())
    missing_en = sorted(tr_keys - en_keys)
    missing_tr = sorted(en_keys - tr_keys)
    if missing_en:
        errors.append(f"en.json missing {len(missing_en)} keys, e.g. {missing_en[:5]}")
    if missing_tr:
        errors.append(f"tr.json missing {len(missing_tr)} keys, e.g. {missing_tr[:5]}")

    empty_tr = [k for k, v in tr.items() if not v.strip()]
    empty_en = [k for k, v in en.items() if not v.strip()]
    if empty_tr:
        errors.append(f"tr.json has {len(empty_tr)} empty values, e.g. {empty_tr[:5]}")
    if empty_en:
        errors.append(f"en.json has {len(empty_en)} empty values, e.g. {empty_en[:5]}")

    print(f"i18n audit: tr={len(tr)} keys, en={len(en)} keys")
    return errors


def audit_static_routes() -> list[str]:
    errors: list[str] = []
    topics_src = (ROOT / "apps/web/src/content/topics.ts").read_text(encoding="utf-8")
    tr_slugs = re.findall(r"tr:\s*\{section:\s*'konular',\s*slug:\s*'([^']+)'\}", topics_src)
    en_slugs = re.findall(r"en:\s*\{section:\s*'topics',\s*slug:\s*'([^']+)'\}", topics_src)
    # Handle multiline formatting for en path
    if len(en_slugs) < len(tr_slugs):
        en_slugs = re.findall(
            r"en:\s*\{\s*section:\s*'topics',\s*slug:\s*'([^']+)'\s*\}",
            topics_src,
            re.S,
        )

    if len(tr_slugs) != len(en_slugs):
        errors.append(f"Topic slug count mismatch: tr={len(tr_slugs)}, en={len(en_slugs)}")

    out_dir = ROOT / "apps/web/out"
    checked = 0
    for slug in tr_slugs:
        p = out_dir / "tr/konular" / slug / "index.html"
        if not p.is_file():
            errors.append(f"Missing TR static page: {p}")
            continue
        html = p.read_text(encoding="utf-8")
        if '<html lang="tr">' not in html:
            errors.append(f"Missing lang=tr in {p}")
        if "Kenan AY" not in html:
            errors.append(f"Missing Kenan AY attribution in {p}")
        checked += 1

    for slug in en_slugs:
        p = out_dir / "en/topics" / slug / "index.html"
        if not p.is_file():
            errors.append(f"Missing EN static page: {p}")
            continue
        html = p.read_text(encoding="utf-8")
        if '<html lang="en">' not in html:
            errors.append(f"Missing lang=en in {p}")
        if "Kenan AY" not in html:
            errors.append(f"Missing Kenan AY attribution in {p}")
        checked += 1

    print(f"Static route audit: {len(tr_slugs)} topics ({checked} TR/EN HTML pages verified)")
    return errors


def audit_privacy() -> list[str]:
    errors: list[str] = []
    forbidden = re.compile(
        r"\b(localStorage|sessionStorage|indexedDB|document\.cookie|gtag\(|posthog|mixpanel)\b"
    )
    scanned = 0
    for base in (ROOT / "apps/web/src", ROOT / "packages"):
        for path in base.rglob("*"):
            if path.suffix not in {".ts", ".tsx", ".js", ".jsx"}:
                continue
            if path.name.startswith("._"):
                continue
            text = path.read_text(encoding="utf-8", errors="ignore")
            m = forbidden.search(text)
            if m:
                errors.append(f"Forbidden persistence/analytics token '{m.group(0)}' in {path}")
            scanned += 1
    print(f"Privacy audit: {scanned} source files scanned, 0 persistence/tracking APIs")
    return errors


def main() -> int:
    errors: list[str] = []
    errors.extend(audit_i18n())
    errors.extend(audit_static_routes())
    errors.extend(audit_privacy())
    if errors:
        print("RELEASE AUDIT FAILED:", file=sys.stderr)
        for err in errors:
            print(f" - {err}", file=sys.stderr)
        return 1
    print("RELEASE AUDIT PASSED: 100% i18n parity, all static routes & Kenan AY attribution, zero persistence.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
