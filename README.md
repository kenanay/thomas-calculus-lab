# Calculus Lab — Etkileşimli Öğrenme Atölyesi

Türkçe varsayılan, İngilizce destekli; statik, kayıtsız ve izleme yapmayan etkileşimli matematik uygulaması. Geliştiren: **Kenan AY**.

## Başlangıç

```sh
npm ci
npm run dev
```

Kalite kapısı:

```sh
npm run quality
```

## IDE / AI yardımcıları

- VS Code, `.vscode/extensions.json` içindeki ESLint, Prettier ve Tailwind önerilerini gösterir.
- Copilot `.github/copilot-instructions.md`, Claude `CLAUDE.md`, diğer araçlar kök `AGENTS.md` sözleşmesini izler.
- Her görevde önce `docs/PROJECT_STATUS.md` ile aktif `tasks/<ID>.md`; sonra `docs/PLAN_INDEX.md` üzerinden yalnız ilgili ana plan bölümü ve görevde adı geçen tek skill okunur.
- Otomatik araçlar commit, push, deploy, kapsam değişikliği veya kullanıcı verisi saklama yetkisi varsayamaz.

Ana plan: `docs/MASTER_PLAN.md` v1.2. İçerik, simülasyonlar ve kod örnekleri özgün olarak yazılır; kalkülüs müfredatı ile `EK` / `KÖPRÜ` ayrımı korunur.

SSD'yi başka işletim sistemine taşıdığınızda mevcut `node_modules` klasörünü kullanmayın; hedef platformda `npm ci` çalıştırın. Ayrıntılı destek ve mimari donma sözleşmesi: `docs/PORTABILITY.md`.
