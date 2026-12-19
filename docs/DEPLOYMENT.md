# Statik Yayın Kılavuzu — Thomas’ Calculus Lab (Kenan AY)

Bu uygulama saf statik Next.js (`output: 'export'`, `trailingSlash: true`) mimarisindedir. Zorunlu backend, kullanıcı hesabı, veritabanı veya analitik SDK içermez. Tüm **239** statik sayfa (`apps/web/out`) hem **Cloudflare Pages** hem **GitHub Pages** üzerinde doğrudan yayınlanabilir.

---

## 1. Cloudflare Pages (Önerilen — Kök Alan Adı / `*.pages.dev`)

### A) Git Bağlantısı ile Otomatik Yayın
1. Depoyu GitHub/GitLab üzerine gönderin.
2. **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git** yolunu izleyin.
3. Yapılandırma alanlarını aşağıdaki gibi girin:
   - **Framework preset:** `None` (veya `Next.js (Static HTML Export)`)
   - **Build command:** `npm ci && npm run build`
   - **Build output directory:** `apps/web/out`
   - **Environment variables:** `NODE_VERSION = 22`
4. `apps/web/public/_headers` dosyası derleme sırasında `apps/web/out/_headers` olarak kopyalanır; güvenlik başlıkları (`nosniff`, `DENY`, `no-referrer`, `Permissions-Policy`) ve `/_next/static/*` önbelleklemesi otomatik uygulanır.
5. **Gizlilik notu (`PRIV-001`):** Cloudflare panelinde **Web Analytics** seçeneğini **kapalı** tutun.

### B) Wrangler CLI ile Doğrudan Yayın
```bash
npm ci
npm run build
npx wrangler pages deploy apps/web/out --project-name=thomas-calculus-lab
```
`wrangler.toml` kök dizinde hazırdır (`pages_build_output_dir = "apps/web/out"`).

---

## 2. GitHub Pages (GitHub Actions ile)

1. Depoyu GitHub’a gönderdikten sonra **Settings → Pages → Build and deployment → Source** ayarını **GitHub Actions** seçin.
2. **Actions → Deploy to GitHub Pages → Run workflow** adımını çalıştırın:
   - `https://<kullanici>.github.io/<depo>/` alt yolunda yayınlayacaksanız `use_repo_subpath = true` bırakın (`NEXT_PUBLIC_BASE_PATH=/<depo>` otomatik ayarlanır).
   - Özel alan adı (Custom Domain) veya kök kullanıcı sitesi (`<kullanici>.github.io`) kullanıyorsanız `use_repo_subpath = false` seçin.
3. `apps/web/public/.nojekyll` dosyası `apps/web/out/.nojekyll` olarak kopyalandığı için GitHub Pages `_next/` statik varlıklarını korur.

---

## Yayın Öncesi Yerel Doğrulama

```bash
python3 scripts/policy_guard.py
npm run lint
npm run typecheck
npm run test
npm run build
python3 scripts/verify_static_export.py
python3 scripts/audit_release_readiness.py
```
