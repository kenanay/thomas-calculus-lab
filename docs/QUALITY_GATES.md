# Kalite Kapıları

| Kapı | Asgari kontrol |
|---|---|
| Q0 Kapsam | Aktif iş kartı, izinli dosyalar, kapsam dışı değişiklik yok |
| Q1 Matematik | Varsayım/domain, sınır/negatif durum, golden örnek ve tolerans |
| Q2 Dil | `/` Türkçe; TR/EN eşliği; `İ/ı/ğ/ş/ö/ü`; `1,5`; sembol sabitliği |
| Q3 Kod | strict TypeScript, lint, typecheck, unit test, production build |
| Q4 Simülasyon | Tek state/result; reset; klavye ve reduced-motion/fallback |
| Q5 Gizlilik | Auth/DB/analytics/persist edilmiş öğrenme verisi yok |
| Q6 Kaynak | Thomas bölüm/sayfa doğrulanmış veya `EK`/`KÖPRÜ`; Kenan AY atfı |
| Q7 Yayın | Static export, secrets yok, TR/EN yolları üretildi |

`npm run quality` varsayılan kapsamlı kapıdır. Test edilmemiş davranış kabul edilmiş sayılmaz.
