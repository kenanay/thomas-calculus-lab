# Platform Bağımsızlığı ve Mimari Donma Politikası

## Taşınabilir olanlar

- Kaynak kodu, içerik, testler ve kilit dosyası SSD üzerinde macOS, Linux ve Windows arasında taşınabilir.
- `apps/web/out/` yalnız statik HTML/CSS/JavaScript içerir; işletim sisteminden bağımsız bir statik web sunucusunda çalışır.
- Uygulamanın çalışma zamanında Node.js, Python, veritabanı veya backend gerekmez.

## Taşınabilir olmayanlar

- `node_modules/`, `.next/` ve Playwright tarayıcıları işletim sistemi/CPU'ya özgü ikili dosya içerebilir. SSD başka platforma takıldığında bunlar kopya çalışma ortamı sayılmaz.
- Statik çıktı `file://` ile açılmamalıdır; mutlak asset yolları nedeniyle bir HTTP statik sunucusu kullanılmalıdır.
- Git executable bitleri exFAT/NTFS gibi dosya sistemlerinde korunmayabilir; hook gerekirse yeniden etkinleştirilir.

## Desteklenen geliştirme sözleşmesi

1. Node `22.22.x`, npm `10.9.x` kurulur (`.nvmrc` ve `.node-version`).
2. Platform değiştiğinde eski `node_modules` kullanılmaz; depo kökünde `npm ci` çalıştırılır.
3. Playwright ilk kez kullanılacaksa o platformda `npx playwright install chromium` çalıştırılır.
4. macOS ve Linux doğrudan; Windows 11 için WSL2 önerilir. Üretilen statik uygulama modern Chrome, Firefox ve Safari ailesini hedefler.
5. `npm run quality` geçmeden build taşınabilir kabul edilmez.

## Mimari donma

- Framework, paket yöneticisi, locale modeli, state/persistence modeli ve workspace sınırları görev kartı ve gerekiyorsa onaylı CR olmadan değiştirilmez.
- Doğrudan bağımlılıklar tam sürüme sabitlenir; tekrar üretilebilir kurulum `package-lock.json` + `npm ci` ile yapılır.
- Yeni bağımlılık yalnız mevcut saf TypeScript/React çözümü yetersizse ve görev kartında gerekçesi/testi varsa eklenir.
- Güvenlik güncellemeleri toplu plansız yükseltme yerine ayrı, küçük ve geri alınabilir bakım göreviyle yapılır.
- `math-core` sunumdan; locale metinleri matematiksel kimlik ve sonuçlardan ayrı kalır.

Bu politika "hiç güncelleme yapılmayacağı" anlamına gelmez. Güvenlik ve destek ömrü bakımını kontrollü görevlere dönüştürerek rastgele mimari değişikliği ve teknik borcu engeller.
