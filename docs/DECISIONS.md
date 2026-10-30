# Onaylı Kararlar

## ADR-001 — Statik ve durumsuz ürün

- Durum: Kabul edildi (Ana Plan v1.2)
- Karar: Next.js App Router, TypeScript ve `output: 'export'`; zorunlu backend yok.
- Sonuç: Auth, kullanıcı veritabanı, öğrenme geçmişi, analytics ve ilerleme kaydı eklenmez.

## ADR-002 — Türkçe varsayılan, İngilizce eşdeğer

- Durum: Kabul edildi (Ana Plan §22–23)
- Karar: `/` ve `/tr` Türkçe, `/en` İngilizce; otomatik tarayıcı dili yönlendirmesi yok.
- Sonuç: Matematiksel kimlikler ve LaTeX sabit, UI ve öğretici metinler iki dilde eşdeğerdir.

## ADR-003 — Kaynak ve ek içerik ayrımı

- Durum: Kabul edildi (Ana Plan §1)
- Karar: Thomas 13e omurgadır; kaynak dışı içerik `EK`, uygulama bağlantıları `KÖPRÜ` etiketlidir.

## ADR-004 — Tek matematik sonucu

- Durum: Kabul edildi (Ana Plan §8)
- Karar: Formül, tablo ve görsel aynı saf matematik motoru sonucunu tüketir; görsel ispat sayılmaz.

## ADR-005 — Taşınabilir ve kontrollü mimari donma

- Durum: Kabul edildi (kullanıcı talebi, 2026-10-29)
- Karar: Node `22.22.x`, npm `10.9.x`, tam sürüm sabitleme ve `package-lock.json` + `npm ci` tekrar üretim sözleşmesidir.
- Sonuç: `node_modules` platformlar arasında taşınmaz; statik `out/` çalışma zamanı platformundan bağımsızdır.
- Değişiklik sınırı: Framework, paket yöneticisi, locale, persistence ve workspace sınırları görev kartı/onaylı CR olmadan değiştirilmez.
- Bakım: Güvenlik ve destek ömrü güncellemeleri ayrı, küçük, testli bakım göreviyle yapılır; plansız toplu yükseltme yapılmaz.
