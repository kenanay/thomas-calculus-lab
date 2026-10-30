#!/usr/bin/env python3
"""Small static guard for repository invariants; not a security proof."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = (
    "AGENTS.md",
    "docs/MASTER_PLAN.md",
    "docs/PROJECT_STATUS.md",
    "docs/DECISIONS.md",
    "docs/NEGATIVE_RULES.md",
    "docs/QUALITY_GATES.md",
    "tasks/FND-001.md",
    "apps/web/package.json",
    "apps/web/src/i18n/routing.ts",
)
FORBIDDEN_DEPENDENCIES = re.compile(r"(?:firebase|supabase|segment|mixpanel|amplitude)", re.IGNORECASE)
FORBIDDEN_SOURCE = re.compile(
    r"(?:\blocalStorage\b|\bindexedDB\b|\bnew\s+Function\b|\beval\s*\(|google-analytics|segment\.io)",
    re.IGNORECASE,
)
EXPECTED_SKILLS = {
    "bilingual-content",
    "blender-webgl",
    "interactive-simulation",
    "lesson-authoring",
    "math-verification",
    "polyglot-examples",
}


def fail(message: str, errors: list[str]) -> None:
    errors.append(message)


def main() -> int:
    errors: list[str] = []
    for relative in REQUIRED:
        if not (ROOT / relative).is_file():
            fail(f"Eksik zorunlu dosya: {relative}", errors)

    for package_file in ROOT.glob("**/package.json"):
        if {"node_modules", ".next", "out"}.intersection(package_file.parts):
            continue
        data = json.loads(package_file.read_text(encoding="utf-8"))
        if data.get("author") != "Kenan AY":
            fail(f"Yazar metadata eksik: {package_file.relative_to(ROOT)}", errors)
        dependency_names = " ".join(
            key
            for group in ("dependencies", "devDependencies", "peerDependencies")
            for key in data.get(group, {})
        )
        if FORBIDDEN_DEPENDENCIES.search(dependency_names):
            fail(f"Yasaklı bağımlılık: {package_file.relative_to(ROOT)}", errors)

    routing = ROOT / "apps/web/src/i18n/routing.ts"
    if routing.is_file() and "defaultLocale: Locale = 'tr'" not in routing.read_text(encoding="utf-8"):
        fail("Varsayılan dil tr değil.", errors)

    original_plan = ROOT / "Thomas_Calculus_Etkilesimli_Ogrenme_Uygulamasi_Gelistirme_Plani_v1.2_Kenan_AY_AI_Kurallari.md"
    master_plan = ROOT / "docs/MASTER_PLAN.md"
    if original_plan.is_file() and master_plan.is_file() and original_plan.read_bytes() != master_plan.read_bytes():
        fail("docs/MASTER_PLAN.md, kullanıcı tarafından sağlanan v1.2 planıyla aynı değil.", errors)

    dictionary_dir = ROOT / "apps/web/src/i18n/dictionaries"
    dictionaries = {
        locale: json.loads((dictionary_dir / f"{locale}.json").read_text(encoding="utf-8"))
        for locale in ("tr", "en")
    }
    for namespace, tr_messages in dictionaries["tr"].items():
        en_messages = dictionaries["en"].get(namespace)
        if not isinstance(tr_messages, dict) or not isinstance(en_messages, dict):
            fail(f"Sözlük namespace eşleşmiyor: {namespace}", errors)
            continue
        if set(tr_messages) != set(en_messages):
            fail(f"TR/EN sözlük anahtarları eşleşmiyor: {namespace}", errors)

    skill_files = list((ROOT / ".agents/skills").glob("*/SKILL.md"))
    if {path.parent.name for path in skill_files} != EXPECTED_SKILLS:
        fail("Beklenen altı görev becerisi eksik veya fazla.", errors)
    for skill_file in skill_files:
        text = skill_file.read_text(encoding="utf-8")
        if not re.match(r"^---\nname: [a-z0-9-]+\ndescription: .+\n---\n", text):
            fail(f"Skill frontmatter geçersiz: {skill_file.relative_to(ROOT)}", errors)

    for source_root in (ROOT / "apps", ROOT / "packages"):
        for source_file in source_root.glob("**/*"):
            if (
                source_file.name.startswith("._")
                or source_file.suffix not in {".ts", ".tsx", ".js", ".mjs"}
                or {"node_modules", ".next", "out"}.intersection(source_file.parts)
            ):
                continue
            match = FORBIDDEN_SOURCE.search(source_file.read_text(encoding="utf-8"))
            if match:
                fail(f"Yasaklı kaynak örüntüsü ({match.group(0)}): {source_file.relative_to(ROOT)}", errors)

    if errors:
        print("Policy guard başarısız:")
        for error in errors:
            print(f"- {error}")
        return 1

    print("Policy guard geçti: temel kapsam, atıf, dil ve gizlilik kuralları doğrulandı.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
