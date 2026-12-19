# 3B WebGL & Blender→GLB Sahne Sözleşmesi — Thomas’ Calculus Lab

**Geliştirici:** Kenan AY | **Referans:** `docs/MASTER_PLAN.md` §13 ve §24.3

## Koordinat ve İşaret Sözleşmesi
- **Koordinat sistemi:** Sağ el (right-handed) 3B Kartezyen sistem `(X, Y, Z)`.
- **Matematiksel eksen eşlemesi:** Matematikteki `(x, y, z)` koordinatları WebGL/glTF görünüm uzayında `(X = x, Y = z, Z = -y)` şeklinde eşlenir; böylece matematikteki $+z$ (yukarı) ekseni ekranda dikey yukarı ($+Y$) görünür ve sağ el kuralı ($\mathbf{i} \times \mathbf{j} = \mathbf{k}$) korunur.
- **Birim ve pivot:** Tüm sahneler orijin `(0, 0, 0)` merkezli ve birim ölçekli (`a = 1.0`) üretilir; canlı ölçek parametresi `scaleA` çalışma zamanında model matrisine uygulanır.
- **Yönelim:** Dışa bakan yüzey normalleri (`+n`) saat yönünün tersine (CCW) üçgen sarımıyla kodlanır.

## Kaynak ve Çalışma Zamanı Ayrımı
- **Blender `bpy` kaynakları:** `assets/blender/export_calculus_scenes.py` (Blender içinde `.blend` üretimi ve dışa aktarım için).
- **Deterministik glTF 2.0 `.glb` üreticisi:** `scripts/generate_glb_scenes.py` (saf Python, Blender kurulu olmayan ortamlarda da birebir aynı matematiksel geometriden geçerli ikili glTF 2.0 `.glb` üretir).
- **Çalışma zamanı varlıkları (`apps/web/public/scenes/`):**
  - `scene-parametric-torus.glb` (§16.5 Parametrik Yüzeyler — $R = 2, r = 0.75$ torus ağı)
  - `scene-stokes.glb` (§16.7 Stokes Teoremi — üst yarım küre + yönlendirilmiş ekvator sınırı)
  - `scene-vector-field.glb` (§16.8 Diverjans Teoremi — birim küp kontrol hacmi + dışa akış yönleri)
  - `scene-quadric-saddle.glb` (§12.6 Kuadrik Yüzeyler — hiperbolik paraboloid $z = 0.5(x^2 - y^2)$)
  - `scene-revolution.glb` (§6.4 Dönel Yüzeylerin Alanları — eksenel dönel yüzey kabuğu)
  - `scene-tangent-surface.glb` (§14.6 Teğet Düzlemler — eliptik paraboloid kubbe)
  - `scene-optimization.glb` (§14.7 Ekstremum ve Eyer Noktaları — çift çukurlu kayıp/optimizasyon yüzeyi)
  - `scene-lagrange-constraint.glb` (§14.8 Lagrange Çarpanları — eliptik kısıt silindiri üzerinde doğrusal amaç kesiti)
  - `scene-spherical-shell.glb` (§15.7 Silindirik ve Küresel Koordinatlar — $270^\circ$ kesitli küresel kabuk)
  - `scene-flux-tube.glb` (§16.2 Vektör Alanları, İş, Dolaşım ve Akı — kapalı akış çizgisi boyunca 3B akı tüpü)

## Performans, Erişilebilirlik ve Fallback
- **Varlık bütçesi:** Her `.glb` dosyası `< 100 KB` (sıkıştırılmış üçgen yoğunluğu).
- **Tembel yükleme (`PERF-001`):** WebGL/GLB görüntüleyici `next/dynamic(..., { ssr: false })` ile yalnızca kullanıcı **3B WebGL Sahnesini Aç** düğmesine bastığında yüklenir.
- **Azaltılmış hareket (`prefers-reduced-motion`):** Otomatik döndürme varsayılan olarak kapalı/durdurulabilir; **Oynat/Durdur** ve **Kamerayı Sıfırla** düğmeleri mevcuttur.
- **2B Fallback:** WebGL bağlamı desteklenmiyorsa veya `.glb` yüklenemezse bileşen otomatik olarak açıklayıcı 2B fallback mesajına geçer; sayfanın birincil 2B SVG diyagramları her zaman görünür kalır.
- **İspat uyarısı:** 3B WebGL sahnesi görsel sezgi içindir; tek başına matematiksel ispat değildir.
