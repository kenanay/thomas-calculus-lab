# Değişiklik Yönetimi

Plan içi küçük uygulamalar görev kartıyla yapılır. Kapsam, mimari, teknoloji veya müfredat değişikliği için aşağıdaki kayıt Kenan AY tarafından onaylanmadan uygulanmaz.

```md
## CR-XXX
- Talep:
- Neden:
- Etkilenen plan/ADR:
- Kapsam ve ilgili dosyalar:
- Alternatif:
- Risk:
- Test:
- Geri dönüş:
- Durum: Taslak | Onaylandı | Reddedildi
- Onaylayan:
```

Kritik güvenlik veya matematik doğruluğu hatasında en küçük güvenli düzeltme uygulanır, ardından kayıt tamamlanır.

## CR-001
- Talep: `next` ve `eslint-config-next` paketlerinin `16.4.3` sürümünden güvenlik düzeltmeli `16.5.3` sürümüne yükseltilmesi (`SEC-001`).
- Neden: Next.js `16.4.3` bilinen güvenlik açığı uyarısı vererek `next build` / `next dev` komutlarını kesintiye uğratıyor.
- Etkilenen plan/ADR: `docs/MASTER_PLAN.md` §23 (yalnız aynı ana sürüm 16.x güvenlik yaması; mimari değişmez).
- Kapsam ve ilgili dosyalar: `package.json`, `apps/web/package.json`, `package-lock.json`.
- Alternatif: `16.4.3` sürümünde kalmak (güvenlik uyarısı ve build çıkış kodu 1 riski devam eder).
- Risk: Düşük (aynı Next.js 16.x serisi; `next-intl` ve statik export davranışı tam testlerle doğrulanacak).
- Test: `policy_guard`, `lint`, `typecheck`, `vitest` (237 dosya / 1.155 test), `npm run build` (239 statik sayfa, exit 0), `verify_static_export`, `audit_release_readiness`, `release-readiness.spec.ts`.
- Geri dönüş: `git revert` ile `16.4.3` + `package-lock.json` sürümüne anında dönülebilir.
- Durum: Onaylandı
- Onaylayan: Kenan AY (kullanıcı talebi)

## CR-003
- Talep: Uygulamanın bağımsız eğitim kimliğine (`Calculus Lab` / `calculus-lab`) geçirilmesi; repo, paket ve dağıtım adlarından `thomas` ibaresinin çıkarılması; tüm sayfa başlıkları, rozetler, ders metinleri ve sözlüklerden `Thomas` ve kitap sayfa belirteçlerinin (`(s. ...)`, `(p. ...)`, `13e`) kaldırılması; yalnızca ana sayfa alt açıklamasında kısa *"Thomas’ Calculus’tan esinlenilmiştir"* notunun bırakılması.
- Neden: Uygulamanın kitabın resmi/eşlikçi uygulaması gibi görünmesini önlemek ve bağımsız açık eğitim projesi kimliğini netleştirmek.
- Etkilenen plan/ADR: `docs/MASTER_PLAN.md` §1, §2, §22 (yalnız arayüz metinleri, rozetler ve repo/paket adı güncellenir; 117 laboratuvar, 239 rota, matematik motoru ve mimari değişmez).
- Kapsam ve ilgili dosyalar: `package.json`, `wrangler.toml`, `README.md`, `apps/web/src/i18n/dictionaries/{tr,en}.json`, `apps/web/src/components/`, `tests/e2e/`, `scripts/audit_release_readiness.py`.
- Alternatif: Mevcut `Thomas’ Calculus 13e §... (s. ...)` rozetlerini korumak (kitabın resmi uygulaması izlenimi devam eder).
- Risk: Düşük (URL rotaları, iç `TopicId` anahtarları ve `math-core` hesaplama mantığı değiştirilmez).
- Test: `policy_guard`, `lint`, `typecheck`, `vitest`, `npm run build` (`239/239`), `verify_static_export`, `audit_release_readiness`, `release-readiness.spec.ts` ve tüm statik HTML çıktılarında konu sayfalarında `0` Thomas geçişi doğrulaması.
- Geri dönüş: `git revert` ve `gh repo rename` ile önceki duruma dönülebilir.
- Durum: Onaylandı
- Onaylayan: Kenan AY (kullanıcı talebi)

## CR-002
- Talep: Dolaylı geliştirme/derleme bağımlılıklarındaki 10 `npm audit` açığının (`cross-spawn`, `minimatch`, `semver`, `vite`) kırıcı olmayan `npm audit fix` ile giderilmesi (`SEC-002`).
- Neden: `npm audit` raporunda 2 kritik (`cross-spawn`, `vite`) ve 8 orta (`minimatch`, `semver`) düzey dolaylı dev/build bağımlılığı uyarısı mevcut.
- Etkilenen plan/ADR: Yok (doğrudan bağımlılık sürümleri ve mimari değişmez; yalnız `package-lock.json` güncellenir).
- Kapsam ve ilgili dosyalar: `package-lock.json`, `docs/CHANGE_CONTROL.md`, `tasks/SEC-002.md`, `docs/PROJECT_STATUS.md`.
- Alternatif: Dolaylı uyarıları açık bırakmak (geliştirme/CI ortamında bilinen güvenlik açıkları kalır).
- Risk: Çok düşük (yalnız semver uyumlu lockfile yamaları; `--force` kullanılmaz).
- Test: `npm audit` (0 açık), `policy_guard`, `lint`, `typecheck`, `vitest` (237 dosya / 1.155 test), `npm run build` (239 statik sayfa, exit 0), `verify_static_export`, `audit_release_readiness`.
- Geri dönüş: `git revert` ile önceki `package-lock.json` sürümüne dönülebilir.
- Durum: Onaylandı
- Onaylayan: Kenan AY (kullanıcı talebi)

## CR-003
- Talep: Uygulamanın bağımsız eğitim kimliğine (`Calculus Lab` / `calculus-lab`) geçirilmesi; repo, paket ve dağıtım adlarından `thomas` ibaresinin çıkarılması; tüm sayfa başlıkları, rozetler, ders metinleri ve sözlüklerden `Thomas` ve kitap sayfa belirteçlerinin (`(s. ...)`, `(p. ...)`, `13e`) kaldırılması; yalnızca ana sayfa alt açıklamasında kısa *"Thomas’ Calculus’tan esinlenilmiştir"* notunun bırakılması.
- Neden: Uygulamanın kitabın resmi/eşlikçi uygulaması gibi görünmesini önlemek ve bağımsız açık eğitim projesi kimliğini netleştirmek.
- Etkilenen plan/ADR: `docs/MASTER_PLAN.md` §1, §2, §22 (yalnız arayüz metinleri, rozetler ve repo/paket adı güncellenir; 117 laboratuvar, 239 rota, matematik motoru ve mimari değişmez).
- Kapsam ve ilgili dosyalar: `package.json`, `wrangler.toml`, `README.md`, `apps/web/src/i18n/dictionaries/{tr,en}.json`, `apps/web/src/components/`, `tests/e2e/`, `scripts/audit_release_readiness.py`.
- Alternatif: Mevcut `Thomas’ Calculus 13e §... (s. ...)` rozetlerini korumak (kitabın resmi uygulaması izlenimi devam eder).
- Risk: Düşük (URL rotaları, iç `TopicId` anahtarları ve `math-core` hesaplama mantığı değiştirilmez).
- Test: `policy_guard`, `lint`, `typecheck`, `vitest`, `npm run build` (`239/239`), `verify_static_export`, `audit_release_readiness`, `release-readiness.spec.ts` ve tüm statik HTML çıktılarında konu sayfalarında `0` Thomas geçişi doğrulaması.
- Geri dönüş: `git revert` ve `gh repo rename` ile önceki duruma dönülebilir.
- Durum: Onaylandı
- Onaylayan: Kenan AY (kullanıcı talebi)
