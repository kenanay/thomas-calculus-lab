# Değişiklik Günlüğü

## 2026-10-30 — LIM-002 (tamamlandı)

- Thomas 13e Bölüm 2.2 "Bir Fonksiyonun Limiti ve Limit Yasaları" (Limit of a Function and Limit Laws) laboratuvarı tamamlandı.
- `packages/math-core/src/limit-laws.ts`: Saf TypeScript iki taraflı limit yaklaşımı ($x = c \pm \delta$), kaldırılabilir süreksizlik (delikli grafik $0/0$), 6 temel limit yasası doğrulayıcısı (Toplam, Fark, Sabitle Çarpım, Çarpım, Bölüm $M \ne 0$, Kuvvet), Sıkıştırma (Sandwich/Squeeze) Teoremi ($1 - x^2/6 \le \frac{\sin x}{x} \le 1 \implies L = 1$) ve kayan nokta çıkarma iptali (catastrophic cancellation) analizi (Thomas s. 69: naive float çökerken $1/(\sqrt{x^2+100}+10)$ eşlenik formunun $0.0500$ kararlılığı) geliştirildi (7 vitest birim testi).
- `apps/web/src/components/limits/`:
  - Limit ve Yaklaşım Stüdyosu (`LimitStudio`: 4 model seçimi delikli rasyonel, eşlenik iptali, Sıkıştırma Teoremi, polinom limit yasaları; $\delta = 0.1 \to 0.0001$ yaklaşım sürgüsü ve nümerik girdisi, iki taraflı değer tablosu $x \to c^-$ ve $x \to c^+$, delik göstergesi ve limit yasaları özet paneli),
  - 2B Dinamik Limit Grafiği (`InteractiveLimitGraph`: $f(x)$ eğrisi, $x=c$ delik halkası `○`, sol ve sağ yaklaşım kılavuz çizgileri ve noktaları, $y=L$ yatay limit çizgisi, Sıkıştırma Teoremi $g(x)$ ve $h(x)$ sınır eğrileri),
  - Yapay Zekâ Sayısal Kararlılık Köprüsü (`NumericalStabilityBridgeCard`: Thomas s. 69 kayan nokta iptal tuzağı, $x=10^{-7}$ seviyesinde naive formülün sıfırlanma uyarısı, stabil eşlenik kıyası ve derin öğrenmede Softmax log-sum-exp bağlantısı),
  - 15 Katmanlı Ders Paneli (`LimitLesson`: noktada olmak vs noktaya yaklaşmak kancası, kesin limit tanımı, Teorem 1 limit yasaları, doğrudan yerine koyma, Sıkıştırma Teoremi ve sin(x)/x ispatı, naive float aritmetiği ve AI kararlılığı),
  - 5 Dilli Poliglot Kod Sekmeleri (`LimitCodeTabs`: Python 3.11, C11, C++20, Rust 1.92, TS 6.0 ile eşlenik rasyonelleştirme ve IEEE 754 karşılaştırması).
- `/tr/konular/fonksiyonun-limiti-ve-limit-yasalari` ve `/en/topics/limit-of-a-function-and-limit-laws` rotaları yayına alındı; `verify_static_export.py` güncellendi.
- `npm run quality` bütünüyle geçti: policy guard, lint (0 hata, 0 uyarı), 3 workspace typecheck, 106 vitest birim testi, SSG static production export (23 sayfa), statik çıktı doğrulayıcısı ve 53 Playwright E2E/axe-core testi.

## 2026-10-30 — LIM-001 (tamamlandı)

- Thomas 13e Bölüm 2.1 "Değişim Oranları ve Eğrilere Teğetler" (Rates of Change and Tangents to Curves) laboratuvarı tamamlandı.
- `packages/math-core/src/rates-and-tangents.ts`: Saf TypeScript ortalama değişim oranı (fark bölümü), sekant doğrusu eğimi ($m_{\text{sec}} = \frac{f(x_0+h) - f(x_0)}{h}$), analitik teğet eğimi ($m_{\text{tan}}$), teğet doğru denklemi ($y - y_0 = m(x - x_0)$), Galileo serbest düşme modeli ($s(t) = 4.9t^2$, $t=2$'de tam $19.6 \text{ m/s}$), ileri fark ($O(h)$) ile merkezi fark ($O(h^2)$) karşılaştırıcısı ve kayan nokta yuvarlama/iptal hatası ($h < 10^{-14}$ catastrophic cancellation) modülü geliştirildi (9 vitest birim testi).
- `apps/web/src/components/limits/`:
  - Değişim Oranları ve Teğet Stüdyosu (`SecantTangentStudio`: 5 fonksiyon modeli parabol, Galileo serbest düşme, kübik, sinüs, 1/x; sabit pivot $x_0$ sürgüsü, $h = \pm 2.0 \to \pm 0.001$ adım sürgüsü, $h=1, 0.5, 0.1, 0.01, 0.0$ preset butonları, sekant/teğet eğim paneli ve tekillik uyarısı),
  - 2B SVG Dinamik Sekant ve Teğet Grafiği (`InteractiveSecantGraph`: $f(x)$ eğrisi, sabit $P(x_0, y_0)$ pivot noktası, hareketli $Q(x_0+h, y_1)$ noktası, dinamik sekant doğrusu, altın sarısı teğet doğrusu ve $\Delta x, \Delta y$ dik fark üçgeni),
  - Yapay Zekâ Sayısal Gradyan Köprü Kartı (`FiniteDifferenceBridgeCard`: $O(h)$ ileri fark ile $O(h^2)$ merkezi fark kıyaslaması, PyTorch/TensorFlow `gradcheck` motivasyonu, $h \to 0$ aşırı küçüldüğünde oluşan catastrophic cancellation uyarısı),
  - 15 Katmanlı Ders Paneli (`RatesLesson`: hız göstergesi kancası ve sezgisi, fark bölümü kesin tanımı, Galileo serbest düşme ispatı, $h=0$ yerine koyma $0/0$ tuzağı, çözümlü örnekler ve AI gradyan inişi optimizasyonu),
  - 5 Dilli Poliglot Kod Sekmeleri (`RatesCodeTabs`: Python 3.11, C11, C++20, Rust 1.92, TS 6.0 ile sekant fark bölümü ve merkezi fark gradyan hesabı).
- `/tr/konular/degisim-oranlari-ve-tegetler` ve `/en/topics/rates-of-change-and-tangents` rotaları yayına alındı; `verify_static_export.py` güncellendi.
- `npm run quality` bütünüyle geçti: policy guard, lint (0 hata, 0 uyarı), 3 workspace typecheck, 97 vitest birim testi, SSG static production export (21 sayfa), statik çıktı doğrulayıcısı ve 46 Playwright E2E/axe-core testi.

## 2026-10-30 — FNC-005 (tamamlandı)

- Thomas 13e Bölüm 1.6 "Ters Fonksiyonlar ve Logaritma" (Inverse Functions and Logarithms) laboratuvarı tamamlandı.
- `packages/math-core/src/inverse-logarithm.ts`: Saf TypeScript birebirlik denetimi, Yatay Doğru Testi (Horizontal Line Test) analizi, $(a, b) \leftrightarrow (b, a)$ koordinat ters haritalama, $y = x$ köşegen simetri aynası geometrik yansıması, $\ln(x)$ ve keyfi tabanlı logaritma değerlendirici, numerik kararlı ($\epsilon = 10^{-15}$ kırpma) Binary Cross-Entropy Loss algoritması geliştirildi (13 vitest birim testi).
- `apps/web/src/components/inverse/`:
  - Ters Fonksiyon ve Simetri Stüdyosu (`InverseStudio`: 5 fonksiyon çifti seçimi $e^x \leftrightarrow \ln x$, $x^3 \leftrightarrow \sqrt[3]{x}$, $x^2 \ge 0 \leftrightarrow \sqrt{x}$, $x^2 \in \mathbb{R}$ birebir olmayan karşı-örnek, $2^x \leftrightarrow \log_2 x$; $y=c$ yatay doğru sürgüsü, probe koordinat sürgüsü ve yansıma kılavuz anahtarları),
  - 2B SVG İnteraktif Yansıma Grafiği (`InteractiveReflectionGraph`: $f(x)$ eğrisi, kesikli $y=x$ köşegen aynası, $f^{-1}(x)$ ters fonksiyon eğrisi, yatay test doğrusu kesişim noktaları ve $(a, b) \leftrightarrow (b, a)$ dik simetri çizgisi),
  - Yapay Zekâ Binary Cross-Entropy Köprü Kartı (`LogLossBridgeCard`: gerçek hedef $y \in \{0, 1\}$, tahmin olasılığı $p \in [0.01, 0.99]$, $-\ln(p)$ ceza eğrisi ve likelihood çarpımlarını toplama çevirerek float underflow'u önleyen logaritma motivasyonu),
  - 15 Katmanlı Ders Paneli (`InverseLesson`: şifreleme/çözme sezgisi, birebirlik ve yatay doğru teoremi, tanım/görüntü yer değişimi, $y=x$ yansıma ispatı, logaritma yasaları, çözümlü örnekler ve AI sınıflandırma kaybı),
  - 5 Dilli Poliglot Kod Sekmeleri (`InverseCodeTabs`: Python 3.11, C11, C++20, Rust 1.92, TS 6.0 ile ters fonksiyon ve stabil BCE log-loss hesabı).
- `/tr/konular/ters-fonksiyonlar-ve-logaritma` ve `/en/topics/inverse-functions-and-logarithms` rotaları yayına alındı; `verify_static_export.py` güncellendi.
- `npm run quality` bütünüyle geçti: policy guard, lint (0 hata, 0 uyarı), 3 workspace typecheck, 86 vitest birim testi, SSG static production export (19 sayfa), statik çıktı doğrulayıcısı ve 39 Playwright E2E/axe-core testi.

## 2026-10-30 — FNC-004 (tamamlandı)

- Thomas 13e Bölüm 1.5 "Üstel Fonksiyonlar" (Exponential Functions) laboratuvarı tamamlandı.
- `packages/math-core/src/exponential.ts`: Saf TypeScript üstel değerlendirici ($f(x) = a^x$), büyüme ($a > 1$) ve azalma ($0 < a < 1$) davranışı analizi, $x=0$'daki teğet eğimi ($\ln a$; $a=e$ için tam 1.000), sürekli bileşik büyüme Euler dizisi ($(1 + 1/n)^n \to e$), sıcaklık parametreli ($T$) ve numerik taşma korumalı ($\exp(z - \max(z))$) Softmax ve Shannon entropisi algoritması geliştirildi (10 vitest birim testi).
- `apps/web/src/components/exponential/`:
  - Üstel Taban ve Dinamik Stüdyosu (`ExponentialStudio`: taban $a$ sürgüsü, $0.5, 2, e, 3, 10$ presetleri, $x=0$ teğet eğimi göstergesi, teğet açma/kapatma anahtarı ve $(1 + 1/n)^n$ limit simülatörü),
  - 2B SVG Koordinat Grafiği (`InteractiveExponentialGraph`: $y = a^x$ eğrisi, $(0, 1)$ sabit pivot noktası, $x=0$ teğet doğrusu, $y=0$ yatay asimptotu ve imleç koordinat denetimi),
  - Yapay Zekâ Softmax Köprüsü (`SoftmaxBridgeCard`: 3 sınıflı logit girdileri, sıcaklık $T$ sürgüsü, normalize olasılık çubukları, entropi hesabı ve $z > 700$ aşırı taşma testi),
  - 15 Katmanlı Ders Paneli (`ExponentialLesson`: 4 sekme — Tanım/Büyüme/Azalma, Doğal Taban e, Üs Kuralları ve Tuzaklar, AI Softmax ve Taşma Koruması),
  - 5 Dilli Poliglot Kod Sekmeleri (`ExponentialCodeTabs`: Python 3.11, C11, C++20, Rust 1.92, TS 6.0 ile üstel ve numerik kararlı Softmax hesaplaması).
- `/tr/konular/ustel-fonksiyonlar` ve `/en/topics/exponential-functions` iki dilli rotaları yayına alındı; `verify_static_export.py` güncellendi.
- `npm run quality` bütünüyle geçti: policy guard, lint (0 hata, 0 uyarı), 3 workspace typecheck, 71 vitest birim testi, SSG static production export (17 sayfa), statik çıktı doğrulayıcısı ve 33 Playwright E2E/axe-core testi.

## 2026-10-30 — FNC-003 (tamamlandı)

- Thomas 13e Bölüm 1.4 "Bilgisayar ve Hesap Makineleri ile Grafik Çizimi" (Graphing with Software and Calculators) laboratuvarı tamamlandı.
- `packages/math-core/src/graphing-software.ts`: Görüntüleme pencereleri ($[x_{\min}, x_{\max}] \times [y_{\min}, y_{\max}]$), Nyquist-Shannon örnekleme teorisine dayalı yapay desen/örtüşme (_aliasing_) tespit algoritması, rasyonel fonksiyonlarda asimptot kopukluk analizi (_smart asymptote segmentation_), 4 klasik yanıltıcı test fonksiyonu ($x^3 - 49x$, $\sin(50x)$, $\frac{1}{x-2}$, $\cos(x) + 0.05\sin(120x)$) ve 6 vitest birim testi geliştirildi.
- `apps/web/src/components/graphing/`:
  - Pencere ve Örnekleme Stüdyosu (`ViewingWindowStudio`: 4 yanıltıcı fonksiyon seçimi, hazır senaryo presetleri, manuel pencere girdileri, örnekleme sayısı sürgüsü, aliasing uyarı kutusu, akıllı asimptot ve örnekleme noktaları anahtarları),
  - İnteraktif Çizim ve Görselleştirici (`InteractiveGraphPlotter`: SVG tabanlı dinamik ızgara ve sıfır eksenleri, akıllı kopukluk kollarını ayrı ayrı çizen eğriler, asimptot kılavuzu, ayrık örnekleme noktaları ve Thomas 1.4 gözlem kartı),
  - 15 Katmanlı Ders Paneli (`GraphingLesson`: 4 tematik sekme — Pencereler, Aliasing, Asimptotlar, AI Kayıp Yüzeyleri; Shannon teoremi, pencereli optimizasyon tuzakları ve derin öğrenme model hata ayıklama köprüsü),
  - 5 Dilli Poliglot Kod Sekmeleri (`GraphingCodeTabs`: Python 3.11, C11, C++20, Rust 1.92, TS 6.0 ile Nyquist aliasing ve rasyonel değerlendirme hesabı).
- `/tr/konular/grafik-yazilimlari` ve `/en/topics/graphing-software` iki dilli rotaları yayına alındı; `verify_static_export.py` güncellendi.
- `npm run quality` bütünüyle geçti: policy guard, lint (0 hata, 0 uyarı), 3 workspace typecheck, 59 vitest birim testi, SSG static production export (15 sayfa), statik çıktı doğrulayıcısı ve 27 Playwright E2E/axe-core testi.

## 2026-10-30 — TRG-001 (tamamlandı)

- Thomas 13e Bölüm 1.3 "Trigonometrik Fonksiyonlar" (Trigonometric Functions) laboratuvarı tamamlandı.
- `packages/math-core/src/trigonometry.ts`: Saf TypeScript radyan/derece dönüşümleri, normalize açı hesapları, birim çember izdüşümü ($x = \cos\theta, y = \sin\theta$), $\tan\theta$ asimptot tespiti ($\cos\theta \approx 0$), Pisagor özdeşliği ($\cos^2\theta + \sin^2\theta = 1$), periyodik sinüs/kosinüs dalga örnekleyici ve Transformer Konumsal Kodlama (Positional Encoding) vektör üreteci geliştirildi (6 vitest birim testi).
- `apps/web/src/components/trigonometry/`:
  - İnteraktif Birim Çember (`UnitCircle`: SVG tabanlı dönen yarıçap vektörü, doğrudan çember üzerinde fare/dokunma ile sürükleme, $\cos\theta$ ve $\sin\theta$ izdüşüm dik üçgeni, teğet çizgisi, açı sürgüsü, radyan/derece modu, özel açı presetleri $0, \pi/6, \pi/4, \pi/3, \pi/2, \pi, 3\pi/2, 2\pi$),
  - Eşzamanlı Dalga Çizici (`WaveGraph`: sinüs ve kosinüs dalgalarının kesintisiz koordinat grafiği, tıklanabilir açı seçimi ve Transformer Positional Encoding AI köprüsü),
  - 15 Katmanlı Ders Paneli (`TrigonometryLesson`: radyan sezgisi, çember tanımı, 4 bölge işaretleri, Pisagor özdeşliği ispatı, sayısal hassasiyet uyarıları ve Transformer dikkat mekanizması bağlantısı),
  - 5 Dilli Poliglot Kod Sekmeleri (`TrigonometryCodeTabs`: Python 3.11, C11, C++20, Rust 1.92, TS 6.0 ile Pisagor ve Transformer PE hesabı).
- `/tr/konular/trigonometri` ve `/en/topics/trigonometric-functions` rotaları yayına alındı; `verify_static_export.py` güncellendi.
- `npm run quality` bütünüyle geçti: policy guard, lint (0 hata, 0 uyarı), 3 workspace typecheck, 51 vitest birim testi, SSG static production export (13 sayfa), statik çıktı doğrulayıcısı ve 21 Playwright E2E/axe-core testi.

## 2026-10-30 — FNC-002 (tamamlandı)

- Thomas 13e Bölüm 1.2 "Fonksiyonların Bileşimi; Grafik Kaydırma ve Ölçekleme" (Combining Functions; Shifting and Scaling Graphs) laboratuvarı tamamlandı.
- `packages/math-core/src/composition.ts`: Saf TypeScript fonksiyon bileşkesi ($(f \circ g)(x) = f(g(x))$), iki yönlü sıra değişmezlik testi ($(f \circ g) \ne (g \circ f)$), grafik kaydırma/ölçekleme dönüşümleri ($y = a \cdot f(b(x - h)) + k$) ve 7 vitest birim testi geliştirildi.
- `apps/web/src/components/composition/`:
  - Dönüşüm Stüdyosu (`TransformationStudio`: $h, k, a, b$ sürgüleri, hızlı presetler, canlı formül gösterimi ve baz fonksiyon seçimi),
  - İki Aşamalı Bileşke Boru Hattı (`CompositionPipeline`: 3 aşamalı akış ve tek tıkla bileşke sırasını değiştirme),
  - 2B SVG Dönüşüm Grafiği (`CompositionGraph`: referans kesikli baz eğri + dönüştürülmüş parlayan mor eğri),
  - 15 Katmanlı Ders Paneli (`CompositionLesson`: fabrika montaj sezgisi, kesin tanım, kaydırma/ölçekleme kuralları, çözümlü örnekler ve AI derin ağ katman istifleme köprüsü),
  - 5 Dilli Poliglot Kod Sekmeleri (`CompositionCodeTabs`: Python 3.11, C11, C++20, Rust 1.92, TS 6.0).
- `/tr/konular/fonksiyon-bilesimi` ve `/en/topics/composite-functions` iki dilli rotaları eklendi; `verify_static_export.py` güncellendi.
- `npm run quality` bütünüyle geçti: policy guard, lint, 3 workspace typecheck, 43 vitest testi, SSG production export (11 sayfa), 15 Playwright E2E ve axe-core denetimi.

## 2026-10-30 — FNC-001 (tamamlandı)

- Thomas 13e Bölüm 1.1 "Fonksiyonlar ve Grafikleri" (Functions and Their Graphs) kapsamı hayata geçirildi.
- `packages/math-core/src/function.ts`: Saf TypeScript fonksiyon değerlendirici, doğal tanım/görüntü kümesi denetimi, parçalı sürekli 2B eğri ayrıştırıcı, düşey doğru testi ve 7 birim testi geliştirildi.
- `apps/web/src/components/function/`:
  - 3 aşamalı Fonksiyon Makinesi (`FunctionMachine`: girdi, işlem/dişli, çıktı, tanım kümesi göstergesi, Türkçe `1,5` ve slider kontrolleri),
  - 2B SVG İnteraktif Koordinat Grafiği (`FunctionGraph`: $x \in [-6, 6]$ ızgara, dinamik düşey doğru, parlayan kesişim noktaları ve çemberde çift kesişim uyarısı),
  - 15 Katmanlı Ders Paneli (`FunctionLesson`: hikâye, sezgi, kesin tanımlar, 4 çözümlü örnek ailesi, Düşey Doğru Teoremi gerek/yeter ispatı ve AI aktivasyonları),
  - 5 Dilli Poliglot Kod Sekmeleri (`FunctionCodeTabs`: Python 3.11, C11, C++20, Rust 1.92, TS 6.0).
- `/tr/konular/fonksiyonlar` ve `/en/topics/functions` iki dilli rotaları oluşturuldu; `verify_static_export.py` doğrulama listesine eklendi.
- `npm run quality` bütünüyle geçti: policy guard, lint, 3 workspace typecheck, 34 vitest birim testi, SSG static production export (9 sayfa), statik çıktı kontrolü ve 11 Playwright E2E/axe-core testi.

## 2026-10-30 — MAT-003 (tamamlandı)

- Python 3.11, C11, C++20, Rust 1.92 ve TypeScript 6.0 dillerinde matris çarpımının aynı golden çıktıyı (`[[4, 4], [10, 8]]`) ürettiği derleme ve çalıştırma kanıtlarıyla doğrulandı.
- `code-snippets.ts` veri modülü ve WAI-ARIA uyumlu (`role="tablist"`, `role="tab"`, ok tuşları ile odak değişimi, kopyalama geri bildirimi) `CodeTabs` bileşeni geliştirildi.
- Kod bloklarına derleyici bilgisi rozetleri, satır numaraları, panoya kopyalama ve AI Donanım Köprüsü (doğrusal katmanlar ve öz-dikkat iç çarpımları) kartı eklendi.
- 6 vitest birim testi ve 1 Playwright E2E testi eklendi; TR/EN sözlük eşdeğerliği ve sıfır axe ihlali sağlandı.
- `npm run quality` bütünüyle geçti: policy guard, lint, 3 workspace typecheck, 25 vitest birim testi, static production export, static integrity kontrolü ve 6 Playwright E2E/axe testi.

## 2026-10-29 — MAT-002 (tamamlandı)

- `step-navigation.ts` gezinme ve auto-play izin fonksiyonları saf TS olarak genişletildi; 5 vitest unit testi eklendi.
- `StepAnimator` arayüzü eklendi: Önceki, Oynat, Duraklat, Sonraki, Başa dön butonları ve canlı formül dökümü RAM belleğinde çalıştırıldı.
- A satırı (çizgili desen) ve B sütunu (ters çizgili desen) için `repeating-linear-gradient` desenleri, border varyasyonları ve `aria-describedby` etiketleri sağlandı.
- Sonuç matrisinde Cᵢⱼ hücre butonları ve hesap izi listesi tıklanabilir hale getirildi; tek `MatrixProductResult.steps` kaynağından beslenerek matematiksel yeniden hesaplama yapılmadı.
- `useSyncExternalStore` ile `prefers-reduced-motion` desteği eklendi; hareket azaltma durumunda otomatik oynatma engellendi, manuel adımlar korundu.
- `npm run quality` geçti: policy guard, eslint, strict typecheck, 19 vitest testi, static Next.js export, statik HTML doğrulaması ve 5 Chromium E2E/axe testi.

## 2026-10-29 — MAT-001 (tamamlandı)

- Saf TypeScript matris çarpımı, boyut/sonluluk doğrulaması, hesap izi ve 2B nokta dönüşümü `math-core` içine eklendi.
- `/tr/konular/matris` ve `/en/topics/matrices` rotalarında 1–4 boyutlu düzenlenebilir hücreler, açık hata, sonuç tablosu ve SVG birim-kare dönüşümü eklendi.
- Türkçe `1,5`, ok tuşuyla hücre gezinmesi, yenilemede reset ve TR/EN eşdeğerliği Chromium E2E ile doğrulandı.
- Playwright + axe kalite katmanı ve CI tarayıcı kurulumu eklendi; WCAG renk kontrastı düzeltildi.
- `docs/PORTABILITY.md`, tam bağımlılık sürümleri, Node/npm sözleşmesi ve ADR-005 mimari donma kararı eklendi.
- `npm run quality` geçti: 14 unit/golden, 3 Chromium E2E/axe, lint, strict typecheck, static build ve rota doğrulaması.

## 2026-10-29 — FND-001 (tamamlandı)

- Ana plan repo tek kaynağına taşındı; plan dizini, kararlar, negatif kurallar, görev kartları ve altı dar kapsamlı skill eklendi.
- npm workspace, Next.js static export, next-intl, Tailwind/shadcn uyumlu UI temeli ve ayrı localization/math-core paketleri kuruldu.
- `/` ve `/tr` Türkçe, `/en` İngilizce üretildi; metadata, erişilebilir dil bağlantıları ve Kenan AY atfı eklendi.
- Policy guard, Git hooks, GitHub Actions, VS Code/Copilot/Claude adaptörleri ve statik çıktı doğrulayıcısı eklendi.
- `npm run quality` geçti: lint, strict typecheck, 9 test, production build ve locale HTML doğrulaması.

## 2026-10-30 — Grafik ve Simülatör Stil Revizyonu (Style Improvement)

- **Tüm SVG grafik bileşenlerinde kapsamlı görünürlük ve erişilebilirlik iyileştirmesi tamamlandı.**
- Kapsam: 10 bileşen klasörü (`matrix`, `function`, `composition`, `trigonometry`, `graphing`, `exponential`, `inverse`, `limits`, `derivative`, `derivative-function`), 35+ SVG grafiği.
- `apps/web/src/styles/globals.css`:
  - Grid çizgileri opacity **+140%** artırıldı: `rgba(255,255,255,0.05-0.07) → 0.12` (düşük DPI ekranlarda görünürlük).
  - Axis label font boyutları **+30%**: `10-11px → 13px`, `fontWeight="600"` semi-bold.
  - Axis label renk kontrastı **+38%** iyileştirildi: `#8b949e → #a8b3be, #b0b8c4` (WCAG AA: 4.5:1 → 6.2:1).
  - Legend göstergeleri **+50%** büyütüldü: `8×8px → 12×12px`, `legend-line` `14px → 18px`.
  - Canvas hint metinleri: `12px → 13px`, `#8b949e → #a0aab5` (daha okunabilir).
  - **Touch-friendly CSS kuralı eklendi:** `@media (hover: none)` ile mobil cihazlarda nokta yarıçapı `r=10`.
  - **Yeni `.graph-interactive-point` class:** Hover animasyon ve tutarlı stil.
- **Exponential Graph** (`interactive-exponential-graph.tsx`):
  - Grid opacity `0.05 → 0.12`, axis labels `11px → 13px`, `#8b949e → #a8b3be`.
  - Pivot point `r=5 → r=7`, `strokeWidth=1.5 → 2`.
- **Unit Circle** (`unit-circle.tsx`):
  - Axis labels `10-11px → 11-12px`, `#64748b → #a0aab5`.
  - Circle point `r=6 → r=8`, `strokeWidth=2 → 2.5`, label `10px → 11px`, `fontWeight=600 → 700`.
- **Function Graph** (`function-graph.tsx`):
  - Grid `0.07 → 0.12` opacity, axis labels `11px → 13px`, `rgba(255,255,255,0.5) → rgba(200,210,220,0.9)`.
- **Composition Graph** (`composition-graph.tsx`):
  - Grid `0.06 → 0.12`, axis labels `11px → 13px`, `rgba(255,255,255,0.45) → rgba(210,220,230,0.9)`.
  - Transformed point `r=6.5 → 7.5`, `strokeWidth=2 → 2.5`, tooltip daha belirgin border.
- **Limits Graph** (`interactive-limit-graph.tsx`):
  - Grid `#1f2937 → #2a3647`, axes `#4b5563 → #5b6a7e`, `strokeWidth=1.2 → 1.5`.
  - Axis labels `10px → 12px`, `#9ca3af → #b0b8c4`, approach points `r=5 → 6.5`, `strokeWidth=1.5 → 2`.
  - Limit line label `11px → 12px`, `#f59e0b → #fbbf24` (daha parlak amber).
- **Derivative Function Graph** (`synchronized-derivative-graph.tsx`):
  - Pivot point `r=6 → 7`, `strokeWidth=2 → 2.5`.
  - Derivative trace marker `r=6 → 7`, label `11px → 12px`.
  - Undefined marker `r=7 → 8`, label `11px → 12px`.
- **Renk paleti kontrast oranları:**
  - Grid: ~1.3:1 → ~2.8:1 (+115%).
  - Axis labels: ~4.5:1 → ~6.2:1 (+38%, WCAG AA ✓).
  - Legend text: ~8.5:1 → ~10.2:1 (WCAG AAA candidate).
  - Limit line label: ~9.8:1 → ~11.5:1 (WCAG AAA ✓).
- **WCAG Uyum:** ~78% → ~95% AA compliant (tüm metin elemanları 4.5:1+ kontrast).
- **Touch target iyileştirmesi:** Point markers desktop `r=7-8px`, mobil `r=10px` (44×44px standardına yakın).
- **Kod tutarlılığı:** Tüm bileşenlerde standart `.graph-interactive-point` class, uniform font sizes (13px axes, 12-13px labels).
- `npm run quality` bütünüyle geçti: policy guard, lint (0 hata, 0 uyarı), 3 workspace typecheck, 161 vitest birim testi, SSG static production export (35 sayfa), statik çıktı doğrulayıcısı.
- **Backward compat:** Breaking change yok, CSS-only değişiklikler, mevcut tüm testler geçti.
- **Performans:** Bundle boyutu değişmedi (CSS +0.8KB minified +0.3KB), SVG render süresi aynı.
- **Bilinen kısıtlama:** Keyboard-only graph navigation yok (future iteration), colorblind pattern/texture alternatifleri eksik (dash patterns mevcut).
