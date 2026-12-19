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
