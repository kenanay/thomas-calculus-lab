#!/usr/bin/env python3
"""Verify locale-critical invariants in generated static HTML."""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CASES = (
    ("apps/web/out/index.html", '<html lang="tr">', "Geliştiren: Kenan AY"),
    ("apps/web/out/tr/index.html", '<html lang="tr">', "Geliştiren: Kenan AY"),
    ("apps/web/out/en/index.html", '<html lang="en">', "Developed by Kenan AY"),
    ("apps/web/out/tr/konular/matris/index.html", '<html lang="tr">', "Matris çarpımı çalışma alanı"),
    ("apps/web/out/en/topics/matrices/index.html", '<html lang="en">', "Matrix multiplication workspace"),
    ("apps/web/out/tr/konular/fonksiyonlar/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/functions/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/fonksiyon-bilesimi/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/composite-functions/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/trigonometri/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/trigonometric-functions/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/grafik-yazilimlari/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/graphing-software/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/ustel-fonksiyonlar/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/exponential-functions/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/ters-fonksiyonlar-ve-logaritma/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/inverse-functions-and-logarithms/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/degisim-oranlari-ve-tegetler/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/rates-of-change-and-tangents/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/fonksiyonun-limiti-ve-limit-yasalari/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/limit-of-a-function-and-limit-laws/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/bir-limitin-kesin-tanimi/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/the-precise-definition-of-a-limit/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/tek-tarafli-limitler/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/one-sided-limits/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/sureklilik/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/continuity/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/sonsuzluk-iceren-limitler-ve-asimptotlar/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/limits-involving-infinity-and-asymptotes/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/tegetler-ve-bir-noktada-turev/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/tangents-and-the-derivative-at-a-point/index.html", '<html lang="en">', "Kenan AY"),
    ("apps/web/out/tr/konular/bir-fonksiyon-olarak-turev/index.html", '<html lang="tr">', "Kenan AY"),
    ("apps/web/out/en/topics/the-derivative-as-a-function/index.html", '<html lang="en">', "Kenan AY"),
)


def main() -> int:
    errors: list[str] = []
    for relative, language_marker, attribution in CASES:
        path = ROOT / relative
        if not path.is_file():
            errors.append(f"Eksik statik çıktı: {relative}")
            continue
        html = path.read_text(encoding="utf-8")
        for marker in (language_marker, attribution, 'rel="alternate"'):
            if marker not in html:
                errors.append(f"{relative} içinde beklenen işaret yok: {marker}")

    if errors:
        print("Statik çıktı doğrulaması başarısız:")
        for error in errors:
            print(f"- {error}")
        return 1

    print("Statik çıktı doğrulandı: ana sayfalar ile TR/EN matris rotaları, atıf ve dil alternatifleri mevcut.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
