# THOMAS' CALCULUS TEMELLİ ETKİLEŞİMLİ MATEMATİK VE YAPAY ZEKÂ ÖĞRENME ATÖLYESİ
## Kitaba Bağlı Müfredat, Hikâyeleştirme, Görselleştirme, Simülasyon ve Yazılım Mimarisi – Geliştirme Ana Planı (Kenan AY)

**Sürüm:** 1.2 · **Tarih:** 29 Ekim 2026 · **Geliştirici:** **Kenan AY** · **Dil:** Türkçe (varsayılan) + İngilizce  
**Birincil akademik kaynak:** *Thomas' Calculus: Early Transcendentals*, 13th Edition; Maurice D. Weir, Joel Hass; based on George B. Thomas Jr.; Pearson, 2014. ISBN 978-0-321-88407-7.  
**İncelenen dosya:** `Thomas_Calculus.pdf` (1205 PDF sayfası; basılı kitap sayfa numaralarıyla PDF sayfa numaralarını birbirine karıştırmayın).  
**Ürün tipi:** Bireysel, hesap gerektirmeyen, durumsuz/stateless, Türkçe varsayılan ve İngilizce destekli etkileşimli öğrenme web uygulaması.  
**Kapsam kuralı:** Kitap **omurga**, temel eksikleri tamamlayan Algebra/Trigonometry/Linear Algebra hazırlığı ve AI/Programming/Blender uygulamaları **açıkça etiketlenmiş özgün ek katmandır**.

> **Karar:** Ürün bir LMS, kullanıcı yönetim sistemi veya öğrenme takip sistemi **değildir**. Kullanıcı formülleri değiştirir, simülasyonlarla oynar, örnekleri çözer ve algoritmaları görür; ancak öğrenme oturumları, kullanıcı kimlikleri ve ilerleme geçmişi kaydedilmez.

---

## 1. Kaynağa Sadakat, Kapsam ve Sınırlar

### 1.1 Kitaptan doğrudan doğrulanan kapsam

- **16 basılı ana bölüm:** Functions; Limits and Continuity; Derivatives; Applications of Derivatives; Integrals; Applications of Definite Integrals; Integrals and Transcendental Functions; Techniques of Integration; First-Order Differential Equations; Infinite Sequences and Series; Parametric Equations and Polar Coordinates; Vectors and the Geometry of Space; Vector-Valued Functions and Motion in Space; Partial Derivatives; Multiple Integrals; Integrals and Vector Fields.
- **116 basılı alt bölüm** (1.1–16.8). Bölüm ve alt bölüm başlıkları aşağıdaki ayrıntılı katalogda kaynak sırayla korunur.
- **17. Bölüm:** *Second-Order Differential Equations* kitabın içindekilerinde **online** olarak işaretlenir: 17.1–17.5. Yüklenen PDF'nin basılı ana gövdesinde tam bölüm bulunmadığından içerik yayımlanmış metin gibi sunulmayacak; ayrıca orijinal kaynağa erişilirse doğrulanarak eklenebilir.
- **Appendices:** A.1–A.9, gerçek sayılar, tümevarım, analitik geometri, limit teoremlerinin ispatları, karmaşık sayılar ve iki/çok değişkenli ispat destekleri içerir.
- Kitabın önsözünde **kavramsal anlama, sezgiselden formale geçiş, görsel sunum, problem çözme, hesaplama teknolojisi, mühendislik ve bilimsel uygulamalar** vurgulanır. Bu planın öğretim mimarisi aynı pedagojik çerçeveyi korur.
- Kitabın ilgili bölümlerinde teknoloji projeleri bulunur; örneğin Bölüm 5'te Riemann sums ve hareket animasyonları, Bölüm 12'de 3B sahnenin 2B izdüşümü. Bunlar birebir kopyalanmayacak; özgün simülatör fikirlerine dönüştürülecek.

### 1.2 Kitaba sonradan eklenecek fakat karıştırılmayacak konular

**Etiket: `EK / Thomas dışı tamamlayıcı içerik`**: aritmetik ve Algebra hazırlığı; kapsamlı Trigonometry başlangıcı; Matrix operations, Linear transformations, determinant, inverse, rank, eigensystem, SVD, tensors; automatic differentiation, computational graphs, gradient descent, neural networks, embeddings, attention, numerical linear algebra. Bu alanlar Thomas'ın bağımsız üniteleriymiş gibi numaralandırılmaz.

**Etiket: `KİTAP / Thomas §X.Y`**: kitapta gerçekten bulunan özgün konu başlığı, kitap basılı sayfa numarası, matematiksel önerme ve öğrenme hedefi.

**Etiket: `KÖPRÜ / AI–Programming–Graphics`**: Thomas'daki matematiğin modern uygulamasına kurulan özgün bağlantı; kitabın böyle bir örneği içerdiği ileri sürülmez.

### 1.3 Telif ve bilimsel doğruluk

1. Kaynak bölüm numarası ve başlıkları referans alınır; kitap metni, özgün alıştırmaları, çizimleri ve çözümleri topluca uygulamaya kopyalanmaz. Özgün anlatım, özgün örnek, yeniden çizilmiş diyagram ve yeniden oluşturulmuş simülasyon üretilir.
2. Kitapta bulunan **kanıt**, **kanıta yönlendirme**, **yalnızca sezgisel gerekçe** ve **kanıtsız verilen teorem** birbirinden ayrılır; kitapta bulunmayan bir ispat, açıkça `Ek ispat` olarak yazılır.
3. PDF metin çıkarmada kök, integral, eşitsizlik, alt/üst indis gibi semboller yanlış ayrışabildiği için önemli teorem ve formüller baskı sayfasının **görselinden** ayrıca kontrol edilir.
4. Basılı sayfa `s. 704` ile `PDF'nin 704. sayfası` aynı referans değildir. Ekranda `Thomas, 13e, §12.1, basılı s. 704` gösterilir; isteğe bağlı ayrıca dosya içi konum saklanabilir.
5. Örneklerin çalıştığından emin olmak için sembolik, sayısal ve görsel çıktılar birbiriyle çapraz doğrulanır. 3B görsel bir matematiksel ispatın yerine geçmez.

---

## 2. Ürün Vizyonu ve Değişmez Gereksinimler

### 2.1 Bir cümlelik değer önerisi

**"Matematiği oku → hikâyede ihtiyacını gör → kendin değiştir → grafik/3B olarak izle → neden doğru olduğunu ispatla → kodda çalıştır → yapay zekâdaki rolünü keşfet."**

### 2.2 Üründe bulunacaklar

- Ücretsiz veya açık içerik sunumuna uygun **doğrudan konu kataloğu**; başlangıç, orta, ileri ve araştırma düzeyinde gezinme.
- **Kademeli açıklama:** günlük sezgi → temel kavram → tanım → matematiksel ifade → hesap adımları → geometrik anlam → koşullar/sınırlamalar → ispat → ileri genelleme.
- Her alt konu için asgari **bir gerçek etkileşimli deney**: parametre değiştirme, sürükleme, sayı girişi, grafik güncelleme ve adım adım hesap akışı.
- İnteraktif matematik nesneleri: sayılar, aralıklar, fonksiyonlar, koordinatlar, açılar, vektörler, köşeli parantez içinde düzenlenebilir matrix hücreleri, integral sınırları, parametrik eğriler, 3B yüzeyler, vektör alanları.
- Eşzamanlı **formül + tablo + 2B/3B çizim + hesap açıklaması**; olabildiğince aynı matematiksel durumdan beslenmeleri.
- Ana kavramlar için **orijinal mikro hikâyeler**; lise düzeyinde yalın başlayıp üniversite/AI düzeyine evrilme.
- Her kavram için örnek aileleri: günlük yaşam, geometri/fizik, programlama/AI, sınır durumu/yanılgı.
- Özgün kod örnekleri: **Python, C, C++, Rust** zorunlu; **TypeScript/JavaScript, PyTorch** bağlama göre; JAX, GLSL/WGSL, CUDA ek seviyede.
- Matematiksel terminoloji İngilizce olarak korunur ve Türkçe eşdeğerleri verilir; simgeler `notation` sözlüğünden tekil olarak yönetilir.
- Türkçe ana anlatım, matematik ve programlama terminolojisinde İngilizce arama/atıf desteği.
- Her teoremde varsayımlar, karşı örnekler ve mümkünse adımlı ispat.
- Erişilebilirlik: klavyeyle kullanım, kontrolün numerik alternatifi, renk dışı ayırt etme, altyazı, hareket azaltma, 3B için 2B alternatif.

### 2.3 Özellikle bulunmayacaklar

`Login` / `Register` / `Profile` / `User ID` / `Progress dashboard` / `Learning analytics` / `User scores` / `Streak` / `Achievements` / `Tracked assessments` / `Classroom management` / `Learning history` / `User database` / `Personalization by past behavior` / `LocalStorage-based progress records` / `Tracking cookies` / `Third-party analytics pixels`.

**Durum yönetimi:** açık sayfadaki girişler yalnızca tarayıcı belleğinde (React component state gibi) tutulur. Sayfa yeniden yüklendiğinde sıfırlanır. `Reset`, `Random Example` ve `Share formula` işlevleri isteğe bağlıdır; URL'ye örnek parametresi koyulacaksa **sadece açıkça kullanıcı tarafından tetiklenen paylaşma** ile ve kişisel bilgi içermeyen değerlerle yapılır. `Service Worker` yalnız statik uygulama kaynaklarını önbelleğe alabilir; öğrenme durumunu saklamaz. Sunucu/barındırma katmanının standart erişim logları da ayrıca yapılandırma ile en aza indirilmelidir.

---

## 3. Bilgiyi Sunma Mimarisi: Her Konu İçin Zorunlu 15 Katman

| Sıra | Katman | Beklenen çıktı |
|---|---|---|
| 01 | **Story / Hikâye** | İlk soruyu doğuran sahne, gerçek problem ve hedef |
| 02 | **Intuition / Sezgi** | Ön bilgi gerektirmeyen kavramsal açıklama |
| 03 | **Prerequisites / Ön koşullar** | Konuyla ilgili kısa ve tek tıkla açılan hazırlık bağlantıları |
| 04 | **Definitions / Tanımlar** | İngilizce ad, Türkçe karşılık ve kesin matematiksel tanım |
| 05 | **Notation / Simgeler** | Her sembolün telaffuzu, anlamı, kısıtı, alternatif kullanımı |
| 06 | **Visual explanation / Görselleştirme** | Statik ilk görünüm + hareket/ok/renk kodları |
| 07 | **Interactive laboratory / Deney** | Kullanıcının gerçek değer değiştirdiği matematiksel araç |
| 08 | **Formula anatomy / Formül çözümlemesi** | Terim terim açıklama, birim, değişken ve geçerlilik koşulları |
| 09 | **Worked examples / Çözümlü örnekler** | En az 4 özgün örnek: çok kolay, orta, zor, AI/teknoloji |
| 10 | **Derivation / Proof / Türetim ve ispat** | İspatın türü, varsayımları, adımları, gerekli karşı örnekler |
| 11 | **Try it / Kendin dene** | Kayıtsız, anlık geri bildirim veren küçük etkileşim |
| 12 | **Code twins / Kod karşılıkları** | Python / C / C++ / Rust; aynı girdi ve beklenen sonuç |
| 13 | **AI connection / Yapay zekâ bağı** | Bu matematik AI'da hangi sorunu çözer, ne zaman kullanılır? |
| 14 | **Beyond / İleri bağlantı** | Sonraki calculus ve grafik/AI kavramlarına bağ |
| 15 | **Source & limitations / Kaynak** | `Thomas §...` / `Ek konu`; varsayımlar, sınırlar, telif durumu |

**Kural:** Hikâye formülün süslü anlatımı değil, formülün neden gerekli olduğunu hissettiren bir problemdir. 3B görsel güzel diye konu anlatımı atlanmaz. Her büyük simülasyonda `Neyi görüyorsun? → Neden oluyor? → Hangi formül bunu söylüyor? → Ne zaman çalışmaz?` döngüsü yer alır.

### 3.1 Dört öğretim derinliği

- **D0 – Sezgisel:** 7–12 cümle, resim/animasyon, 1 doğrudan değiştirme; minimum cebir.
- **D1 – Matematiksel temel:** tanım, sembol açıklaması, sayı örnekleri, formülün parçaları.
- **D2 – Üniversite düzeyi:** ispat/türetim, koşullar, istisnalar, kıyaslamalı yöntemler.
- **D3 – Computational & AI:** sayısal yöntemler, floating point, algoritma maliyeti, automatic differentiation, neural-network bağlantısı, kod ve performans.

Katmanlar birer `öğrenme geçmişi` değil, aynı konu ekranının açılıp kapanabilen anlatım düzeyleridir. Varsayılan sıralama kolaydan zora ilerler; kullanıcı istediği konuya doğrudan gidebilir.

### 3.2 Hikâye şablonu

```text
HİKÂYE ID: story/limits/car-speed-v1
Karakter/bağlam : Anlık hızı bulmak isteyen bir araç tasarımcısı
Çatışma         : İki zaman arasındaki ortalama hız anlık hızı söylemiyor
Soru            : Zaman aralığını sıfıra yaklaştırırsak ne buluruz?
İlk deney       : Δt sürgüsünü 2, 1, 0.5, 0.1, 0.01 yap
Matematik       : average rate → limit → derivative
Görsel          : secant line → tangent line
AI köprüsü      : Modelin loss değerinin bir parametreye duyarlılığı
Bitiş           : Yeni soru: Hız biliniyorsa konum nasıl hesaplanır? (integral)
Kaynak          : Thomas §2.1; §3.1
```

---

## 4. Bilimsel İçerik Dili, Sembol ve Terim Standardı

### 4.1 Adlandırma ilkeleri

- Türkçe arayüzün ana başlığında **`Türev (Derivative)`**, İngilizce arayüzde **`Derivative`**; alt açıklamada **`derivative / türev`**; `Gradient (Gradyan)`, `Jacobian (Jakoben matrisi)`, `Chain Rule (Zincir kuralı)` gibi.
- *Domain (Tanım kümesi)*, *Range (Görüntü kümesi)*, *Limit (Limit)*, *Continuity (Süreklilik)*, *Integral (İntegral)*, *Antiderivative (Ters türev/ilkel fonksiyon)*, *Vector (Vektör)*, *Matrix (Matris)*.
- Alanın standart terimlerinin kullanım farklılıkları da belirtilir: `range` bazen `image` olarak anılır; `codomain` ile aynı kavram değildir. `gradient` bir vektördür, `derivative` her bağlamda tek sayı değildir.
- Bazen Türkçe çeviri açıklayıcı olmayabilir: `backpropagation (geri yayılım)`, `eigenvalue (özdeğer)`, `tensor (tensör)` birlikte gösterilir.
- Semboller **konuya ve bağlama bağlıdır**. Aynı `λ` hem Lagrange multiplier hem eigenvalue anlamına gelebilir; mutlak olarak sabit tek anlam yüklenmez.
- `Radians (radyan)` ve `degrees (derece)` ayarı açıkça görünür; calculus trigonometrik türevlerinin standart ifadelerinde radyan esas alınır.

### 4.2 Çekirdek semboller sözlüğü

| Sembol | English | Türkçe / Açıklama |
|---|---|---|
| `x, y, t` | variable | değişken; zaman çoğu kez `t` |
| `f(x)` | function value | `x` girdisindeki fonksiyon değeri |
| `D, Dom(f)` | domain | tanım kümesi |
| `range(f)` | range/image | görüntü kümesi; codomain'den ayrılır |
| `\mathbb{R}` | real numbers | gerçek sayılar |
| `\in` | element of | kümenin elemanı |
| `\forall`, `\exists` | for all, exists | her / en az bir |
| `\Delta x` | finite change | sonlu değişim |
| `\lim_{x\to a}` | limit | `x`, `a`'ya yaklaşırken limit |
| `\varepsilon`, `\delta` | epsilon, delta | kesin limit tanımındaki pozitif toleranslar |
| `f'(x)` | derivative | birinci türev |
| `f''(x)` | second derivative | ikinci türev |
| `d/dx` | differentiation operator | `x`'e göre türev operatörü |
| `dy/dx` | derivative notation | `y`'nin `x`'e göre türevi |
| `\partial` | partial derivative | kısmi türev sembolü |
| `\nabla` | nabla / del | gradyan/diverjans/rotasyoneli oluşturan operatör |
| `\int` | integral sign | integral sembolü |
| `\int_a^b` | definite integral | sınırları olan belirli integral |
| `\sum` | summation | toplam gösterimi |
| `\prod` | product | çarpım gösterimi |
| `\infty` | infinity | sonsuzluk; reel sayı değildir |
| `\vec v`, `\mathbf v` | vector | yönlü büyüklük, vektör |
| `\|v\|` | vector norm | vektörün normu/uzunluğu |
| `u\cdot v` | dot product | skaler çarpım |
| `u\times v` | cross product | vektörel çarpım (R³ bağlamında) |
| `A\in\mathbb R^{m\times n}` | matrix dimensions | `m` satır `n` sütunlu matris |
| `A^T` | transpose | transpoz |
| `A^{-1}` | inverse | ters matris; yalnız uygun terslenebilir kare `A` için |
| `\det(A)` | determinant | determinant; kare matris için |
| `\lambda` | eigenvalue / multiplier | bağlamla özdeğer / Lagrange çarpanı |
| `\mathbf J` | Jacobian | çok değişkenli türev matrisi |
| `\mathbf H` | Hessian | ikinci kısmi türevler matrisi |
| `\theta` | parameter | parametre; AI'da model parametresi |
| `L(\theta)` | loss function | kayıp fonksiyonu |
| `\eta` | learning rate | öğrenme oranı/adım büyüklüğü |
| `\approx` | approximately equal | yaklaşık eşit |
| `\Rightarrow` | implies | sonuç doğurur / gerektirir |
| `\iff` | if and only if | ancak ve ancak |

Her terim için ayrıca arama eşanlamlıları, ilk görüldüğü Thomas bölümü, telaffuz, LaTeX gösterimi, tip (`scalar`/`vector`/`matrix`/`operator`), SI birimi (varsa) ve kısa/ileri açıklama saklanır. Sembol çözümleyicisi aynı sayfadaki `i` birim vektörü ile `i` sanal birim kullanımlarını karıştırmaz.

---

## 5. Kitabı Yeniden Öğrenme Sırasına Yerleştirme

Kitabın özgün sıra numarası **hiç değişmez**; uygulamanın `learning_path.order` sırası ön koşullara göre yeniden düzenlenir.

| Öğrenme aşaması | İçerik | Kaynak ve konum | Önerilen geçiş |
|---|---|---|---|
| **S0: Matematiksel dil** | sayı kümeleri, işaretler, aralıklar, üslü/köklü ifadeler, temel Algebra, koordinat, doğrular | Thomas Appendices A.1, A.3 + EK | önce |
| **S1: Fonksiyon** | fonksiyon, grafik, fonksiyon dönüşümü, trigonometrik, üstel, logaritmik | Thomas Ch. 1 | S0 sonrası |
| **S1b: Görsel Trigonometry Lab** | birim çember, sin/cos/tan, açı ve 3B yönelim | Thomas §1.3 + EK hazırlık | §1.3 ile paralel |
| **S2: Limit** | sekant/tanjant sezgisi, limit, süreklilik, sonsuzda davranış | Thomas Ch. 2 | S1 sonrası |
| **S3: Türev** | değişim hızı, kurallar, chain rule, implicit, inverse, approximation | Thomas Ch. 3 | S2 sonrası |
| **S4: Türev uygulamaları** | ekstremum, MVT, optimizasyon, Newton, antiderivative | Thomas Ch. 4 | S3 sonrası |
| **S5: İntegral** | Riemann toplamları, belirli integral, FTC, substitution | Thomas Ch. 5 | S4 sonrası |
| **S6: İntegral uygulamaları** | hacim, dönel yüzey, yay uzunluğu, iş, kütle merkezi | Thomas Ch. 6 | S5 sonrası |
| **S7: Transcendentals** | integral-logaritma bağı, büyüme, separable ODE, hyperbolic | Thomas Ch. 7 | S5 sonrası |
| **S8: Teknikler** | integration by parts, trig, numerical, improper, probability | Thomas Ch. 8 | S5–S7 sonrası |
| **S9: Differential Equations** | Euler, slope fields, lineer denklem, faz düzlemi | Thomas Ch. 9 | S3–S8 |
| **S10: Sonsuz seriler** | sequences, convergence, Taylor/Maclaurin | Thomas Ch. 10 | S5 sonrası |
| **S11: Parametrik/polar** | parametric curve, polar, conics | Thomas Ch. 11 | S1–S10 |
| **S12a: Linear Algebra hazırlığı** | matris, dönüşüm, determinant, eigenvalue, tensor | EK; Ch. 12/14'e hazırlık | S1 sonrası başlayabilir |
| **S12b: 3B vektörler** | 3B koordinat, dot/cross product, planes, quadrics | Thomas Ch. 12 | S1b + S12a |
| **S13: Uzayda hareket** | vector-valued function, curvature, acceleration | Thomas Ch. 13 | S3 + Ch. 12 |
| **S14: Multivariable calculus** | partials, gradient, Jacobian, extrema, Lagrange, Taylor | Thomas Ch. 14 | Ch. 12 + Ch. 3 |
| **S15: Multiple integrals** | 2B/3B integral, coordinate changes, Jacobian | Thomas Ch. 15 | Ch. 14 |
| **S16: Vector calculus** | line/surface integral, Green, Stokes, Divergence | Thomas Ch. 16 | Ch. 12–15 |
| **S17: Ek ileri** | second-order ODE | Thomas Ch. 17 yalnız **online başlık**; bağımsız doğrulama gerekir | en son |
| **S18: AI matematik köprüleri** | loss/gradients, autodiff, optimization, probabilities, representations | Tamamı EK, Thomas bağı açık | ilgili matematiğin hemen yanında |

**Önemli uygulama kararı:** Matris deneyleri, tüm Calculus'u bitirince görülecek bir son modül değil; fonksiyon ve cebir altyapısından hemen sonra erişilebilecek **yan rota** olmalı. `Thomas Ch. 12` ile karıştırılmadan `LA-01...LA-12` olarak numaralandırılır.

---

## 6. Uygulamanın Ana Ekranları

```text
┌────────────────────────────────────────────────────────────────────────────┐
│ CALCULUS LAB              Ara: function / türev / gradient ...      TR|EN │
├─────────────────────┬──────────────────────────────────────────────────────┤
│ KONU HARİTASI       │ Başlık: Türev (Derivative)  | Thomas §3.1             │
│ S0 Temeller         │ [Hikâye] [Sezgi] [Tanım] [İspat] [Kod] [AI]          │
│ S1 Fonksiyon        │                                                      │
│ S2 Limit            │  ① Gerçek problem ve etkileşimli açıklama           │
│ S3 Türev            │  ② FORMÜL (tıklanabilir terimler, MathLive)           │
│ ...                 │                                                      │
│ LA Matris Atölyesi  │  ③ EŞ ZAMANLI CANLI DENEY                            │
│                    │  [sürgü] [girdi] [reset] [animate] [step-by-step]      │
│                    │  [Grafik/3B]              [Tablo/Hesap adımları]      │
│                    │                                                      │
│                    │  ④ Çözümlü örnekler / ispat / edge cases              │
│                    │  ⑤ Python | C | C++ | Rust | TS | PyTorch             │
│                    │  ⑥ AI bağlantısı / Blender sahnesi / kaynak           │
└─────────────────────┴──────────────────────────────────────────────────────┘
```

**Dil kararı:** Türkçe varsayılan ve eksiksizdir. İngilizceye geçiş aynı konu ve aynı simülasyonun İngilizce anlatımını açar. Detaylar §22–§26.

**Navigasyon:** Sol bölüm gezgini, sağda konunun kendi çalışma masası. Mobilde alt sayfa sekmeleri. Konular birbirine `Önce:` ve `Sonra:` ile bağlanır; ama ilerleme zorunluluğu/kapı kilidi bulunmaz.

**Görsel kurallar:** aynı öğe tüm ekranlarda aynı renkle kodlanır (`x` girdisi, `f(x)` çıktısı, `derivative` eğimi, `integral` alanı); renkler erişilebilir kontrastlıdır. Matematiksel yönler her zaman eksen okları ve işaretlerle de belirtilir. Kullanıcı sürgüye dokunduğu anda sayısal değer, formül ve görsel tutarlı güncellenir.

---

## 7. Ayrıntılı Örnek Modül – Matrix (Matris) ve Linear Transformation

**Kimlik:** `LA-03`  
**Kaynak durumu:** `EK – Linear Algebra`; Thomas §12.2–12.4 (vektör, dot/cross product) ile geometrik köprü.  
**Hikâye:** "Bir görüntüyü yatay büyütmek, eğmek veya döndürmek istiyorsun. Her pikseli tek tek tarif etmek yerine bütün noktaları değiştiren tek bir matematiksel makine kurabilir misin?"  
**Ana soru:** Matris sayılardan oluşan bir tablo mu, yoksa bir dönüşüm mü? **Her ikisi de, bağlam ve tanıma göre**; sıradan her sayı tablosu geometrik dönüşüm olarak yorumlanmak zorunda değildir.

### 7.1 Ekran yerleşimi: Hücreleri düzenlenebilir köşeli parantezli matrix

```text
                     A (2 × 2)                         B (2 × 2)
                 ┌             ┐                   ┌             ┐
                 │ [ 1 ] [ 2 ] │                   │ [ 2 ] [ 0 ] │
                 │ [ 3 ] [ 4 ] │                   │ [ 1 ] [ 2 ] │
                 └             ┘                   └             ┘

   [ + ] [ − ] [ × ] [ × vector ] [ transpose ] [ determinant ] [ inverse ]
   [2×2] [3×3] [2×3] [3×2]        [Identity] [Zero] [Random] [Reset]

   C = A × B                          C₁₁ = 1×2 + 2×1 = 4
   ┌            ┐                    C₁₂ = 1×0 + 2×2 = 4
   │  4     4   │                    C₂₁ = 3×2 + 4×1 = 10
   │ 10     8   │                    C₂₂ = 3×0 + 4×2 = 8
   └            ┘

   [2B koordinat düzlemi: grid ve vektörler]   [Adım adım animasyon ▶]
```

**Etkileşim şartları:**

- Satır/sütun sayısı arttırma-azaltma (MVP: en fazla 4×4; AI ileri lab: yapılandırılabilir daha büyük). `2×3` ve `3×2` çarpımında boyut uyumu otomatik doğrulanır.
- Hücrelerde ondalık, negatif, kesir, `π` ve mümkünse sembolik terimler; saklanan temsil AST/rasyonel/sayı olarak belirlenir, görsel metin olarak kalmaz.
- Tab/ok tuşlarıyla matris üzerinde dolaşma, hızlı sıfırlama, preset senaryolar.
- Çarpım algoritmasında seçilen `Cᵢⱼ` için soldaki satır ve sağdaki sütun eş zamanlı vurgulanır. "Satır × sütun" terimleri tek tek animasyonla toplanır.
- Toplam/çarpım gibi işlemler boyut uyuşmadığında "`A: 2×3, B: 2×2 → AB tanımsız; iç boyutlar 3 ve 2 eşleşmeli`" biçiminde açık hata verir.
- Her işlem için otomatik gösterilen **tanım, boyut kuralı, doğrulama, hesap süreci, geometri**.
- `AB` ve `BA` yan yana; genellikle eşit olmadığını somut karşı örnekle göster; bütün boyutlarda `BA` tanımlı olmak zorunda değildir.
- Sonuçları yeniden kullanarak zincir dönüşümü kurabilme; **kullanıcı geçmişi değildir**, yalnız etkin ekranın çalışma belleğidir.

### 7.2 Öğretim sırası

1. **Array/table** gösterimi ve `aᵢⱼ` okunuşu: satır, sütun, giriş.
2. **Shape/dimensions** `m×n`, scalar ile çarpım, element-wise addition.
3. Matrix–vector multiplication; bir vektörün dönüşmesi.
4. Matrix multiplication; dönüşümlerin bileşimi, sıranın önemi.
5. Basis vectors `e₁,e₂` ve bir matrisin sütunlarının anlamı.
6. Identity / zero / transpose ve koşulları.
7. Determinant: **kare** matris; yön ve alan/hacim ölçekleme; 0 ise boyut çökmesi.
8. Inverse: **var olduğunda** ters dönüşüm; determinantı 0 olan 2×2 örneğinde ters yoktur.
9. Rotation, scaling, shear, reflection; 2B grid uygulaması.
10. 3B 3×3 dönüşümler, kamera ve sahne.
11. Homogeneous coordinates (3×3 in 2D, 4×4 in 3D): öteleme gösterimi – ek konu.
12. Linear system `Ax=b`, rank, eigenvalues/eigenvectors; daha ileri lab.
13. Matrix broadcasting ve element-wise vs matrix multiplication; tensor ve AI bağlantısı.

### 7.3 Güvenilir matematiksel örnekler

**Çarpım:** `A=[[1,2],[3,4]]`, `B=[[2,0],[1,2]]` ise `AB=[[4,4],[10,8]]`.  
**Determinant:** `det(A)=1×4−2×3=−2`; birim karenin yönü ters çevrilir ve alanı **2 kat** olur.  
**Shear:** `S=[[1,1],[0,1]]`, `v=(1,2)` için `Sv=(3,2)`; alan ölçeği `det(S)=1`.  
**Döndürme:** `R(θ)=[[cosθ,−sinθ],[sinθ,cosθ]]`; `θ=90°` için `(1,0) → (0,1)`. Çizim yönü ve kullanılan koordinat sistemi açık gösterilir.

**İspat kartları:**

- Matrix multiplication neden satır–sütun kuralıyla tanımlanır? Linear map composition üzerinde bileşen hesaplaması.
- `det([[a,b],[c,d]])=ad−bc` formülünün birim kare görüntüsündeki **işaretli alan** ile bağı.
- `R(θ)^T R(θ)=I` gösterimi; trigonometrik özdeşlikler ve ortogonallik.
- `det(A)=0` ile geometrik çökme / inverse yokluğu arasındaki bağın 2×2 düzeyinde açıklanması.

### 7.4 İki boyutlu ve Blender destekli üç boyutlu deneyler

- 2B `Unit Grid Lab`: birim kare, eksenler, kırmızı/yeşil baz vektörler ve dönüştürülmüş kare aynı grafikte.
- `Transformation Sequencer`: A sonra B / B sonra A; 2B/3B dünyada **sıra etkisi**.
- `Image Transform Lab`: resim/piksel koordinatlarını döndür, shear, ölçekle; aliasing ve yeniden örnekleme bilgilendirmesi.
- `Blender 3D Scene`: 3B koordinat aksları, küp, kamera, grid; glTF/glb olarak uygulamaya gömülebilen varlıklar. Düzenlenebilir matematiksel sayılar sahneye gerçek zamanlı JavaScript/Three.js üzerinden aktarılır. `Blender` tüm etkileşim için zorunlu çalışma zamanı değildir.
- Ek ileri: Eigenvectors ve eigenspaces animasyonu, yüksek boyutlu dönüşümün 2B izdüşümü; görsel analoji ile gerçek boyut ayrımı net gösterilir.

### 7.5 Aynı işlemin dil bazlı kod eşlemesi

Aynı örnek `A=[[1,2],[3,4]], B=[[2,0],[1,2]]`; **hedef çıktı her dilde** `[[4,4],[10,8]]`.

**Python (built-in, dependency-free)**

```python
def matmul2(a, b):
    return [[sum(a[i][k] * b[k][j] for k in range(2))
             for j in range(2)] for i in range(2)]

A = [[1, 2], [3, 4]]
B = [[2, 0], [1, 2]]
print(matmul2(A, B))  # [[4, 4], [10, 8]]
```

**C (C11)**

```c
#include <stdio.h>
int main(void) {
    int A[2][2] = {{1, 2}, {3, 4}};
    int B[2][2] = {{2, 0}, {1, 2}};
    int C[2][2] = {{0, 0}, {0, 0}};
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 2; j++)
            for (int k = 0; k < 2; k++)
                C[i][j] += A[i][k] * B[k][j];
    printf("[[%d, %d], [%d, %d]]\n", C[0][0], C[0][1], C[1][0], C[1][1]);
    return 0;
}
```

**C++ (C++17)**

```cpp
#include <array>
#include <iostream>
using M = std::array<std::array<int, 2>, 2>;
int main() {
    const M A{{{{1, 2}}, {{3, 4}}}};
    const M B{{{{2, 0}}, {{1, 2}}}};
    M C{};
    for (int i = 0; i < 2; ++i)
        for (int j = 0; j < 2; ++j)
            for (int k = 0; k < 2; ++k)
                C[i][j] += A[i][k] * B[k][j];
    std::cout << "[[" << C[0][0] << ", " << C[0][1] << "], ["
              << C[1][0] << ", " << C[1][1] << "]]\n";
}
```

**Rust (stable)**

```rust
fn main() {
    let a = [[1, 2], [3, 4]];
    let b = [[2, 0], [1, 2]];
    let mut c = [[0; 2]; 2];
    for i in 0..2 {
        for j in 0..2 {
            for k in 0..2 {
                c[i][j] += a[i][k] * b[k][j];
            }
        }
    }
    println!("{:?}", c); // [[4, 4], [10, 8]]
}
```

**Kod standardı:** `Algorithm`/`same input`/`same output`/`complexity`/`memory layout`/`floating-point considerations`/`AI library version`. `O(mnp)` genel matris çarpımı üç döngülü temel algoritma için; gerçek BLAS ve GPU algoritmalarının optimize edilmiş farklı stratejileri olduğu belirtilir. Örneklerde boyut hata kontrolü öğretim seviyesiyle artar.

### 7.6 AI köprüsü: Matris neden önemli?

`x` giriş vektörü, `W` ağırlık matrisi, `b` bias vektörü olmak üzere `z=Wx+b`: çok sayıda girdinin çok sayıda çıktıya lineer katkısı tek işlemle gösterilir. Ardından `a=σ(z)` aktivasyonu eklenir. **`Wx+b` tek başına bütün neural network değildir.** Matris çarpımı `linear layer`, batched matrix multiplication, `embedding` izdüşümü, `attention` içindeki doğrusal dönüşümlerle bağlanır. 2B nokta dönüşümü ile yüksek boyutlu özellik vektörü dönüşümü arasındaki **analojinin sınırı** açık yazılır.

---

## 8. Simülasyon Motoru ve Bileşen Kütüphanesi

### 8.1 Tekrar kullanılabilir interaktif bileşenler

| Component ID | Kontrol ve açıklama | Kullanıldığı konular |
|---|---|---|
| `NumberField` | gerçel, kesir, aralık, geçerlilik kontrolü | tamamı |
| `FunctionEditor` | matematik klavyesi + güvenli AST parser | functions, limits, derivative, integrals |
| `SliderWithInput` | sürgü + kesin numerik giriş | limit, secant, Riemann, optimization |
| `Graph2D` | eksenler, zoom, pan, işaretçi, discontinuity-aware plotting | 1–11 |
| `Graph3D` | orbit, axes, slicing, scene states | 6, 11–16 |
| `MatrixEditor` | `m×n` düzenlenebilir köşeli parantez | LA, 12, 14, AI |
| `VectorEditor` | bileşen veya drag-to-position | trig, LA, 12–16 |
| `StepAnimator` | adım adım ispat/algoritma | tüm konular |
| `ProofViewer` | assumptions, step, justification | limit, derivative, FTC vb. |
| `AreaPartitioner` | Riemann rectangle partitioning | 5, 6, 8 |
| `TangentLab` | secant → tangent, derivative trace | 2, 3 |
| `FieldVisualizer` | scalar field, vector field, streamlines | 9, 14, 16 |
| `CoordinateSystemSwitch` | Cartesian/polar/cylindrical/spherical | 11, 12, 15 |
| `CodeTabs` | Python/C/C++/Rust/TS/PyTorch | tamamı |
| `BlenderSceneViewer` | glTF sahne, kontrolle parametrik dönüşüm | trig, matrix, spatial calculus |
| `AccuracyCompare` | exact/symbolic vs numerical error | 4, 8, 9, 10 |

### 8.2 Gerçek zamanlı hesaplama modeli

```text
[User input] → [Parse & Validate] → [Typed Math AST] → [Pure Math Engine]
                                       │                  ├─ numeric results
                                       │                  ├─ symbolic result (supported cases)
                                       │                  ├─ proof/explanation step metadata
                                       │                  ├─ sampled geometry
                                       │                  └─ alerts / domain / undefined
                                       ▼
                         [Shared scene state in RAM]
                                       │
                   ┌───────────────────┼─────────────────────┐
                [Formula]            [Plot]              [Table]
                   │                   │                     │
                [Proof]             [3D scene]            [Code input]
```

**Tek doğruluk kaynağı:** aynı işleme ait sonuç görsel/LaTeX/tablo tarafından ayrı ayrı hesaplanmaz; matematik motorunun tek `result` nesnesinden türetilir. İnteraktif çizim salt boyama işidir; teorem doğruluğunu belirlemez.

### 8.3 Teknik seçim (nihai teknoloji kararı; v1.1)

- **Web çatısı:** **Next.js (App Router) + React + TypeScript**, başlangıçta **static export** (`output: 'export'`). Sayfa/konu içerikleri derleme anında üretilir; etkileşimli simülasyonlar kullanıcı tarayıcısında çalışır. İlk sürümde Node uygulama sunucusu şart değildir.
- **İki dil:** **next-intl**, `tr` ve `en`, **varsayılan `tr`**, sunucuda otomatik tarayıcı dili seçimi yoktur. Statik yayında `/tr/...` ve `/en/...` önceden derlenir; `/` statik Türkçe giriş sayfasıdır. Next.js static export, middleware/proxy veya dinamik yönlendirme çalıştırmadığından bu işlemleri gerektiren i18n modeli kullanılmaz.
- **Arayüz:** Tailwind CSS + shadcn/ui (erişilebilir bileşenler), responsive düzende konu gezgini ve öğrenme çalışma alanı.
- **Matematik girişi:** MathLive; özel `MatrixEditor` hücreleri; girdiden LaTeX ve denetlenmiş matematik AST oluşturma. Görsel formül için KaTeX; semantik açıklamalar/alternatif metinler ayrıca.
- **Matematik motoru:** Saf TypeScript algoritmaları + math.js (matrisler/nümerik işlemler); gerekli yerlerde Python / SymPy / NumPy için isteğe bağlı Pyodide. Tek motor sonucu tüm görsellere kaynak olur.
- **2B:** SVG/Canvas temel simülasyonları; Plotly.js karmaşık grafikler ve analizler için talebe göre yüklenen opsiyonel katman.
- **3B:** Three.js + React Three Fiber; Blender'dan optimize edilmiş `.glb` modelleri. Gerçek zamanlı matematiksel dönüşüm kodu tarayıcıda uygulanır; Blender son kullanıcıda kurulu olmak zorunda değildir.
- **Kod:** TypeScript ve seçili Python örnekleri tarayıcıda yürütülebilir. C, C++ ve Rust için başlangıçta doğrulanmış, kopyalanabilir kaynak ve isteğe bağlı önceden derlenmiş WASM demoları; genel amaçlı online derleyici vaadi yoktur. PyTorch kodları gösterilir ancak tarayıcıda PyTorch çalışma garantisi verilmez.
- **İçerik:** MDX/YAML/JSON; iki dilin metinleri birbirinden ayrı; bütün dillerde aynı değişmez konu ID'si, formül ID'si ve simülasyon ID'si kullanılır.
- **Test:** Vitest, Playwright, `axe-core`, matematik golden testleri, Türkçe karakter/ondalık testleri, Firefox/Chrome/Safari mobil masaüstü çapraz testleri.
- **Dağıtım:** Static hosting veya Nginx + CDN; isteğe bağlı Docker ve PWA. Hesap, oturum, öğrenme geçmişi veya veritabanı yoktur. Barındırma erişim logları ayrıca gizlilik açısından yapılandırılır.

**Önemli uyumluluk uyarısı:** Next.js'in `output: 'export'` modu ile sunucu tarafında çalışan locale yönlendirme middleware'i, istek başına oturum/çerez okuma, dinamik API uç noktaları kullanılamaz. Bu nedenle dil seçimi **URL tabanlıdır**. Gelişmiş sunucu özellikleri ileride istenirse dağıtım mimarisi ayrıca değişir. Tam uygulama mimarisi §23'te verilmiştir.

### 8.4 Performans ve güvenlik

- Kullanıcı fonksiyonunu **`eval`, `new Function`, Python `exec` veya shell** ile değerlendirme; denetlenmiş AST ile işleme.
- `1/0`, `sqrt(-1)` (reel düzlem), `ln(0)`, taşma ve `NaN` görselde hatasız/yanıltıcı çizilmez; alan sınırlamaları gösterilir.
- Sonsuzluk/asimptotlarda komşu örnekleri kesintisiz çizgiyle **yanlış birleştirme**; discontinuity-aware segmentation.
- Integral ve ODE gibi işlemlerde hata tahmini, adım büyüklüğü, iterasyon sınırı ve durdurma; ana arayüz kilitlenmez (Web Worker).
- Ön belleğe alınan `GLB` varlıkları boyut/LOD sınırlarıyla yüklenir. Erişilebilir animasyon kontrolü gerekir; `prefers-reduced-motion` dikkate alınır.
- Gerçel sayı hesaplarındaki `floating-point` hatası açıklanır. Yaklaşımın **tahmin** olduğu, matematiksel kanıtın **kesin** olduğu ayrılır.
- MathLive/LaTeX girişleri sanitization ve uzunluk/karmaşıklık sınırına tabi; HTML olarak keyfi kullanıcı içeriği render edilmez.

---

## 9. Thomas Kitabındaki **116 Alt Bölüm İçin Tam Simülasyon Kataloğu**

**Okuma notu:** Aşağıdaki *bölüm adları ve basılı başlangıç sayfaları* kitaba aittir. **Simülasyon tasarımları ve AI bağlantıları** özgün ürün önerileridir, kitaptan alıntı değildir. Her satır 15 katmanlı konu şablonuyla uygulamaya dönüştürülecek bağımsız bir `topic` kaydını temsil eder.

### 9.1 · Bölüm 1: Functions (Fonksiyonlar)

**Hikâye çatısı:** Bir makineye girdi verdiğinde neden tek bir sonuç bekliyorsun?  
**Köprü:** Girdi-çıktı modeli, veri dönüşümü, aktivasyon fonksiyonları.  
**Kaynak:** Thomas Ch. 1.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **1.1**, s. 1 | Functions and Their Graphs | Fonksiyon makinesi, tanım/görüntü kümesi eşleştirmesi ve düşey doğru testi | Veri işleme ve activation function temel benzetmesi |
| **1.2**, s. 14 | Combining Functions; Shifting and Scaling Graphs | İki fonksiyonu yan yana sürgüyle kaydır, ölçekle ve bileşke sırasını değiştir | Feature transformation ve katman bileşimi |
| **1.3**, s. 21 | Trigonometric Functions | Birim çember, açı sürgüsü, dönen yarıçap ve sinüs/kosinüs dalgaları | Positional encoding ve periyodik sinyal |
| **1.4**, s. 29 | Graphing with Software | Aynı fonksiyonu farklı örnekleme sıklığı ve eksen ölçekleriyle çiz, yanıltıcı grafikleri keşfet | Data visualization ve model debugging |
| **1.5**, s. 36 | Exponential Functions | `a^x` taban sürgüsü, büyüme/azalma animasyonu ve fonksiyon karşılaştırması | Exponential smoothing ve softmax için hazırlık |
| **1.6**, s. 41 | Inverse Functions and Logarithms | `y=x` doğrusuna göre ters fonksiyon yansıması ve logaritmik ölçek | Log-likelihood ve log loss temeli |

### 9.2 · Bölüm 2: Limits and Continuity (Limit ve Süreklilik)

**Hikâye çatısı:** İki fotoğraf karesi arasındaki hız biliniyor; tam bir anda ne oluyor?  
**Köprü:** İnce adımlama, stabilite ve eğim öncesi sezgi.  
**Kaynak:** Thomas Ch. 2.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **2.1**, s. 59 | Rates of Change and Tangents to Curves | `Δx` küçülürken sekant doğrusunun teğete yaklaşmasını animasyonla göster | Gradient motivasyonu ve loss eğimi |
| **2.2**, s. 66 | Limit of a Function and Limit Laws | Fonksiyona soldan/sağdan yaklaşan değer tablosu ve grafik | Numerical stability ve continuity checks |
| **2.3**, s. 77 | The Precise Definition of a Limit | `ε` bandı ve `δ` komşuluğunu sürükleyerek formal limit koşulunu dene | Tolerance ve hesaplama hatası kavramını ayır |
| **2.4**, s. 86 | One-Sided Limits | Soldan/sağdan yaklaşım yollarını ayrı renk ve tablolarla göster | Discontinuity ve piecewise model davranışı |
| **2.5**, s. 93 | Continuity | Fonksiyonda delik, sıçrama ve giderilebilir süreksizlik oluştur | Optimization assumptions ve smooth approximations |
| **2.6**, s. 104 | Limits Involving Infinity; Asymptotes of Graphs | `|x|` büyüdükçe davranışı yakınlaştır ve dikey/yatay asimptotları ayır | Numerical overflow ve normalization |

### 9.3 · Bölüm 3: Derivatives (Türevler)

**Hikâye çatısı:** Bir otonom araç hızını hangi anda değiştirmeli?  
**Köprü:** Loss duyarlılığı, chain rule ve geri yayılım öncesi yapı.  
**Kaynak:** Thomas Ch. 3.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **3.1**, s. 123 | Tangents and the Derivative at a Point | `x=a` noktasında sekantı teğete dönüştür, anlık eğimi ölç | Loss slope single-parameter demo |
| **3.2**, s. 128 | The Derivative as a Function | `f(x)` ile `f'(x)` grafiklerini aynı hareketli işaretçiye bağla | Derivative tracing ve autodiff kavrayışı |
| **3.3**, s. 136 | Differentiation Rules | Kuvvet, toplam, çarpım ve bölüm türev kurallarını adım adım uygula | Computational differentiation rules |
| **3.4**, s. 146 | The Derivative as a Rate of Change | Konum, hız ve ivme grafiklerini eşzamanlı hareket ettir | Dynamic system, changing parameter sensitivity |
| **3.5**, s. 156 | Derivatives of Trigonometric Functions | Birim çemberden sinüs/kosinüs türev eğimlerini izlet | Periodic loss/feature derivatives |
| **3.6**, s. 163 | The Chain Rule | İç içe fonksiyon kutuları ve ara türevlerin çarpımı | Backpropagation computational graph |
| **3.7**, s. 171 | Implicit Differentiation | Kapalı tanımlı eğride nokta sürükle, teğet eğimini karşılaştır | Implicit models and level sets |
| **3.8**, s. 177 | Derivatives of Inverse Functions and Logarithms | Fonksiyon ve tersinin eğimlerini `y=x` simetrisiyle göster | Log gradients and inverse transforms |
| **3.9**, s. 187 | Inverse Trigonometric Functions | Ters trigonometrik fonksiyonun tanım aralığını seç ve nokta taşı | Angle recovery in robot localization |
| **3.10**, s. 193 | Related Rates | Dolan depo, hareketli merdiven ve büyüyen çemberde ilişkili hızları izle | Coupled-rate physical systems |
| **3.11**, s. 202 | Linearization and Differentials | Gerçek eğriyle teğet yaklaşımını ve yaklaşım hatasını karşılaştır | First-order model approximation |

### 9.4 · Bölüm 4: Applications of Derivatives (Türev Uygulamaları)

**Hikâye çatısı:** En az malzemeyle en yüksek faydayı nasıl elde ederiz?  
**Köprü:** Optimizasyon, Newton yöntemi ve hata minimizasyonu.  
**Kaynak:** Thomas Ch. 4.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **4.1**, s. 223 | Extreme Values of Functions | Aralık uçlarını değiştir, yerel ve global ekstremumları işaretle | Loss minima/maxima and constraints |
| **4.2**, s. 231 | The Mean Value Theorem | Kiriş ile aynı eğimdeki teğeti göster; varsayımlar bozulunca örneği değiştir | Mean change and smoothness bounds intuition |
| **4.3**, s. 239 | Monotonic Functions and the First Derivative Test | Türev işaretiyle artan/azalan aralıkları birlikte boya | Optimization direction from gradient |
| **4.4**, s. 244 | Concavity and Curve Sketching | `f`, `f'`, `f''` grafiklerinde içbükeylik ve dönüm noktalarını bağla | Curvature of a loss landscape |
| **4.5**, s. 255 | Indeterminate Forms and L’Hôpital’s Rule | `0/0`, `∞/∞` belirsizlikleri ve L’Hôpital koşullarını deneylerle karşılaştır | Limit evaluation and stability |
| **4.6**, s. 264 | Applied Optimization | Bir kutunun boyutlarını değiştirerek maliyet/alan optimumunu ara | Gradient-based tuning and design optimization |
| **4.7**, s. 276 | Newton’s Method | Newton teğet adımlarıyla köke yaklaş, başarısız başlangıcı da göster | Root finding, parameter update analogy |
| **4.8**, s. 281 | Antiderivatives | Türevi verilen fonksiyonun ilkel fonksiyon ailesini `+C` ile göster | Accumulating changes from gradients |

### 9.5 · Bölüm 5: Integrals (İntegraller)

**Hikâye çatısı:** Bir sensörün her saniye ölçtüğü akış toplamda kaç birim eder?  
**Köprü:** Kümülatif sinyal, alan, beklenen değer öncesi sezgi.  
**Kaynak:** Thomas Ch. 5.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **5.1**, s. 299 | Area and Estimating with Finite Sums | Sol/sağ/orta nokta dikdörtgenlerini artır, hata farklarını gör | Numerical accumulated metrics |
| **5.2**, s. 309 | Sigma Notation and Limits of Finite Sums | `Σ` toplamını tek tek bloklara aç ve `n` sürgüsüyle topla | Vectorized reduction and summation |
| **5.3**, s. 316 | The Definite Integral | Riemann dikdörtgenleri küçülürken işaretli integral değerini göster | Integrating signals and expectations |
| **5.4**, s. 328 | The Fundamental Theorem of Calculus | Büyüyen alan fonksiyonunu ve bu alanın türevini birlikte çiz | Continuous aggregation vs local rate |
| **5.5**, s. 339 | Indefinite Integrals and the Substitution Method | `u=g(x)` iç dönüşümünü ve değişken dönüşümü adımlarını göster | Change of variable and compositional functions |
| **5.6**, s. 347 | Definite Integral Substitutions and the Area Between Curves | İki eğri arasındaki pozitif/negatif fark alanını görselleştir | Comparing two continuously valued models |

### 9.6 · Bölüm 6: Applications of Definite Integrals (Belirli İntegralin Uygulamaları)

**Hikâye çatısı:** Eğri biçimli bir tankın içine kaç litre sıvı sığar?  
**Köprü:** 3B hacim, kütle merkezi, fizik tabanlı grafik.  
**Kaynak:** Thomas Ch. 6.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **6.1**, s. 365 | Volumes Using Cross-Sections | 3B bir katı tarayan kesit düzlemiyle hacmi biriktir | Volume of modeled 3D shapes |
| **6.2**, s. 376 | Volumes Using Cylindrical Shells | İç içe silindirik kabukları döndür, kalınlığı değiştir | 3D accumulated geometry |
| **6.3**, s. 384 | Arc Length | Çokgen yaklaşımının parça sayısıyla gerçek yay uzunluğuna yaklaşımını çiz | Trajectory distance numerical integration |
| **6.4**, s. 390 | Areas of Surfaces of Revolution | Profili döndürerek oluşan yüzeye ince şeritler yerleştir | Mesh area and graphics geometry |
| **6.5**, s. 395 | Work and Fluid Forces | Değişken kuvvet, yay gerilmesi ve sıvı basıncını derinliğe göre değiştir | Physics simulation and force integration |
| **6.6**, s. 404 | Moments and Centers of Mass | Yoğunluk ağırlıklarını taşı, kütle merkezinin hareketini izle | Center of mass and weighted averages |

### 9.7 · Bölüm 7: Integrals and Transcendental Functions (İntegraller ve Aşkın Fonksiyonlar)

**Hikâye çatısı:** Bir popülasyon neden bazen sabit oranda büyür?  
**Köprü:** Üstel değişim, logaritma ve dinamik modeller.  
**Kaynak:** Thomas Ch. 7.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **7.1**, s. 420 | The Logarithm Defined as an Integral | `1/x` eğrisinin altında biriken alanı `ln(x)` ile eş zamanlı göster | Log probability and log-scale interpretation |
| **7.2**, s. 430 | Exponential Change and Separable Differential Equations | Nüfus/soğuma fonksiyonlarının hız alanı ve çözümünü izle | Continuous growth models |
| **7.3**, s. 439 | Hyperbolic Functions | `sinh`/`cosh` grafiklerini ve özdeşliklerini sürgüyle karşılaştır | Neural activation tanh, distinguishing definition |
| **7.4**, s. 448 | Relative Rates of Growth | Polinom, üstel ve logaritmik büyüme oranlarını aynı eksende karşılaştır | Algorithmic complexity and gradient scaling |

### 9.8 · Bölüm 8: Techniques of Integration (İntegral Teknikleri)

**Hikâye çatısı:** Aynı toplamı farklı yollardan hesaplayabilir miyiz?  
**Köprü:** Sayısal integral, dağılım, hata analizi.  
**Kaynak:** Thomas Ch. 8.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **8.1**, s. 456 | Using Basic Integration Formulas | Temel integral formülünü seç, türev alarak sonucu doğrula | Symbolic computation rules |
| **8.2**, s. 461 | Integration by Parts | `u` ile `dv` seçimini değiştir, parçalı integrasyon adımlarını izle | Manipulating analytical expected-value expressions |
| **8.3**, s. 469 | Trigonometric Integrals | Trigonometrik özdeşliği açıp çarpım integraline uygula | Fourier-like oscillatory signal analysis |
| **8.4**, s. 475 | Trigonometric Substitutions | Dik üçgen üzerinden trigonometrik değişken dönüşümünü göster | Coordinate substitutions in numeric methods |
| **8.5**, s. 480 | Integration of Rational Functions by Partial Fractions | Rasyonel ifadeyi basit kesirlerine parçalayarak grafikleri karşılaştır | Analytic model decomposition |
| **8.6**, s. 489 | Integral Tables and Computer Algebra Systems | CAS sembolik sonucu ve sayısal sonucu aynı soruda karşılaştır | Computer algebra with validation |
| **8.7**, s. 494 | Numerical Integration | Trapez ve Simpson yöntemlerinin hata-yakınsama grafiği | Numerical quadrature and error control |
| **8.8**, s. 504 | Improper Integrals | Sonsuz sınır veya tekillik etrafındaki kesme sınırlarını değiştir | Integrability of probability tails |
| **8.9**, s. 515 | Probability | Olasılık yoğunluğu altında kalan alanı boyayarak CDF'yi izle | Probability distributions / likelihood |

### 9.9 · Bölüm 9: First-Order Differential Equations (Birinci Derece Diferansiyel Denklemler)

**Hikâye çatısı:** Değişim yasasını biliyorsak gelecekteki davranışı bulabilir miyiz?  
**Köprü:** Diferansiyel modeller, Euler yöntemi, sürekli sistemler.  
**Kaynak:** Thomas Ch. 9.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **9.1**, s. 536 | Solutions, Slope Fields, and Euler’s Method | Eğim alanı çiz, Euler yaklaşımını gerçek çözümle karşılaştır | Continuous-time simulation and solver errors |
| **9.2**, s. 544 | First-Order Linear Equations | İntegrating factor adımlarını ve sonuç çözüm eğrisini birlikte göster | Time-varying systems |
| **9.3**, s. 550 | Applications | Soğuma/karışım/nüfus ODE senaryolarının parametrelerini değiştir | System identification illustration |
| **9.4**, s. 556 | Graphical Solutions of Autonomous Equations | Denge noktalarını ve kararlılık yön oklarını faz doğrusunda göster | Stable and unstable fixed points |
| **9.5**, s. 563 | Systems of Equations and Phase Planes | 2B faz düzlemindeki başlangıç noktasını sürükleyerek yörüngeleri izle | Dynamical systems and continuous ML models |

### 9.10 · Bölüm 10: Infinite Sequences and Series (Sonsuz Diziler ve Seriler)

**Hikâye çatısı:** Sonsuz adımın toplamı sonlu olabilir mi?  
**Köprü:** Yaklaşım algoritmaları, Taylor, yakınsama.  
**Kaynak:** Thomas Ch. 10.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **10.1**, s. 572 | Sequences | `n` arttıkça dizi noktalarını ve sınır davranışını gör | Iterative algorithm convergence |
| **10.2**, s. 584 | Infinite Series | Kısmi toplam çubuklarını ve seri yakınsama davranışını karşılaştır | Accumulated error and infinite approximation |
| **10.3**, s. 593 | The Integral Test | Azalan pozitif terimler için seri dikdörtgenlerini integral alanıyla karşılaştır | Convergence tests for approximations |
| **10.4**, s. 600 | Comparison Tests | Karşılaştırma dizilerini aynı grafikte, gerekli eşitsizliklerle göster | Bounding truncation error |
| **10.5**, s. 604 | Absolute Convergence; The Ratio and Root Tests | Oran/kök testinde terim davranışını ve yakınsama koşullarını gör | Series stability |
| **10.6**, s. 610 | Alternating Series and Conditional Convergence | Alternanslı serinin kısmi toplamlarının hedef çevresinde salınmasını izle | Alternating numerical approximation |
| **10.7**, s. 616 | Power Series | Kuvvet serisini terim terim ekle, yakınsama yarıçapını göster | Local function representations |
| **10.8**, s. 626 | Taylor and Maclaurin Series | Taylor derecesini artır, sinüs/üstel/kosinüs yaklaşım hatasını çiz | Function approximations in AI computing |
| **10.9**, s. 631 | Convergence of Taylor Series | Taylor kalan terimini, teorik sınırla gerçek hatayı karşılaştır | Approximation validity and stability |
| **10.10**, s. 638 | The Binomial Series and Applications of Taylor Series | Binom serisi açılımını ve geçerli aralığını deneyerek göster | Approximations in numerical kernels |

### 9.11 · Bölüm 11: Parametric Equations and Polar Coordinates (Parametrik ve Kutupsal Koordinatlar)

**Hikâye çatısı:** Bir robotun çizdiği yol koordinatlar yerine zamanla tarif edilirse?  
**Köprü:** Robotik rota, kamera ve açısal konum.  
**Kaynak:** Thomas Ch. 11.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **11.1**, s. 653 | Parametrizations of Plane Curves | Parametre `t` ile düzlem eğrisinde nokta ve yön okunu hareket ettir | Motion planning and parametric trajectories |
| **11.2**, s. 661 | Calculus with Parametric Curves | Noktayla birlikte `dx/dt`, `dy/dt` ve `dy/dx` değerlerini göster | Velocity vectors in simulation |
| **11.3**, s. 671 | Polar Coordinates | Kartesyen/kutupsal dönüşümü düzenlenebilir koordinat kutularıyla göster | Angle/distance features in sensors |
| **11.4**, s. 675 | Graphing Polar Coordinate Equations | `r(θ)` gül eğrisi ve sarmal gibi örnekleri açı animasyonuyla çiz | Radial patterns and sensing geometry |
| **11.5**, s. 679 | Areas and Lengths in Polar Coordinates | Kutupsal sektörlerde alan ve eğri uzunluğu biriktir | Polar coordinate integration |
| **11.6**, s. 683 | Conic Sections | Odak ve doğrultman çizgisini değiştirerek konikleri oluştur | Computer vision geometric models |
| **11.7**, s. 692 | Conics in Polar Coordinates | Odak merkezli koordinatlarla konik/yörünge şeklini değiştir | Orbit tracking and path modeling |

### 9.12 · Bölüm 12: Vectors and the Geometry of Space (Vektörler ve Uzayın Geometrisi)

**Hikâye çatısı:** Bir drone hem yönünü hem de konumunu nasıl tarif eder?  
**Köprü:** Embeddings, geometri, ray casting ve izdüşüm.  
**Kaynak:** Thomas Ch. 12.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **12.1**, s. 704 | Three-Dimensional Coordinate Systems | Döndürülebilir 3B eksenlerde `xyz` noktası ve koordinat düzlemleri | 3D data representations |
| **12.2**, s. 709 | Vectors | Vektör ucunu sürükle, bileşen ve uzunluklarını hesapla | Feature vectors and embeddings |
| **12.3**, s. 718 | The Dot Product | Açı ve dik izdüşüm sürgüsüyle dot product değerini değiştir | Cosine similarity and attention score precursor |
| **12.4**, s. 726 | The Cross Product | İki 3B oktan yüzey normalini oluştur, sağ el kuralını göster | Surface normals and graphics |
| **12.5**, s. 732 | Lines and Planes in Space | 3B doğru ve düzlemlerin kesişimini parametre kaydırıcısıyla göster | Ray tracing, geometry and camera planes |
| **12.6**, s. 740 | Cylinders and Quadric Surfaces | Yüzey katsayılarını değiştirerek kuadrik 3B yüzeyi oluştur | Quadratic surfaces and optimization geometry |

### 9.13 · Bölüm 13: Vector-Valued Functions and Motion in Space (Vektör Değerli Fonksiyonlar ve Uzayda Hareket)

**Hikâye çatısı:** Drone’un hızı yalnız büyüklük değilse hangi yöne uçuyor?  
**Köprü:** Sürekli hareket, yörünge, fizik simülasyonu.  
**Kaynak:** Thomas Ch. 13.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **13.1**, s. 751 | Curves in Space and Their Tangents | 3B hareketli nokta, konum ve teğet/hız vektörünü çiz | 3D motion model trajectories |
| **13.2**, s. 759 | Integrals of Vector Functions; Projectile Motion | Atış açısı, ilk hız ve yerçekimiyle 3B hareket simülasyonu | Physics engines, numerical integration |
| **13.3**, s. 768 | Arc Length in Space | Uzaysal eğriyi çokgen parçalara bölerek mesafe hesapla | Robot route path cost |
| **13.4**, s. 772 | Curvature and Normal Vectors of a Curve | Frenet normali ve oskülatör çember animasyonu | Smooth path planning |
| **13.5**, s. 778 | Tangential and Normal Components of Acceleration | İvmeyi teğetsel ve normal bileşenlerine ayır | Turning/acceleration control |
| **13.6**, s. 784 | Velocity and Acceleration in Polar Coordinates | Radyal/açısal hız ve ivme oklarını polar düzlemde göster | Robotics tracking in polar coordinates |

### 9.14 · Bölüm 14: Partial Derivatives (Kısmi Türevler)

**Hikâye çatısı:** İki ayarı aynı anda değiştirince modelin hatası nasıl değişir?  
**Köprü:** Gradient descent, Jacobian, constrained optimization.  
**Kaynak:** Thomas Ch. 14.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **14.1**, s. 793 | Functions of Several Variables | `z=f(x,y)` 3B yüzeyi ve eş yükselti eğrilerini birlikte çiz | Loss landscape for two parameters |
| **14.2**, s. 801 | Limits and Continuity in Higher Dimensions | Aynı `(x,y)` noktasına farklı yollarla yaklaş, limiti karşılaştır | Multidimensional model continuity |
| **14.3**, s. 810 | Partial Derivatives | 3B yüzeyi x/y yönlerinde kesip iki kısmi eğimi göster | Per-weight sensitivity |
| **14.4**, s. 821 | The Chain Rule | Çok girdili fonksiyon için zincir kuralı bağımlılık ağacı | Backpropagation and computation graphs |
| **14.5**, s. 830 | Directional Derivatives and Gradient Vectors | Eş yükselti eğrilerinde gradient okunu ve yön seçim sürgüsünü göster | Steepest descent direction |
| **14.6**, s. 839 | Tangent Planes and Differentials | 3B yüzey üzerine teğet düzlem yerleştir, doğrusal yaklaşımı izle | Local linear models and Jacobians |
| **14.7**, s. 848 | Extreme Values and Saddle Points | Çanak ve saddle yüzeylerde kritik noktaları işaretle | Loss landscape saddle points |
| **14.8**, s. 857 | Lagrange Multipliers | Kısıt eğrisi ile eş yükselti eğrisinin teğetliğini göster | Constrained optimization |
| **14.9**, s. 866 | Taylor’s Formula for Two Variables | 3B yüzeyde birinci/ikinci derece Taylor yaklaşım yüzeylerini kıyasla | Second-order optimization and Hessian bridge |
| **14.10**, s. 870 | Partial Derivatives with Constrained Variables | Kısıt yüzeyinde bağlı değişkenlerin türevini görselleştir | Implicit sensitivity under constraints |

### 9.15 · Bölüm 15: Multiple Integrals (Çok Katlı İntegraller)

**Hikâye çatısı:** Düz bir alan değil, üç boyutlu bir ortam toplamda ne taşıyor?  
**Köprü:** Çok boyutlu olasılık, normalizasyon, Monte Carlo.  
**Kaynak:** Thomas Ch. 15.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **15.1**, s. 882 | Double and Iterated Integrals over Rectangles | Dikdörtgen üzerinde yükseklik karoları ve integrasyon sırasını değiştir | Integrating 2D density |
| **15.2**, s. 887 | Double Integrals over General Regions | Düzensiz bölge maskesini değiştirip toplamı yeniden hesapla | Irregular-domain probability |
| **15.3**, s. 896 | Area by Double Integration | 2B bir bölgenin alanını küçük alan karolarıyla doldur | Area-based normalization |
| **15.4**, s. 900 | Double Integrals in Polar Form | Kutupsal sektörlerle `r` faktörünü görünür kılarak integral al | Radial probability densities |
| **15.5**, s. 906 | Triple Integrals in Rectangular Coordinates | 3B voxel dilimleriyle hacim içindeki alanı/toplamı oluştur | 3D occupancy and field volume |
| **15.6**, s. 915 | Moments and Centers of Mass | 3B yoğunluğu değiştir, kütle merkezi konumunu izle | Weighted spatial distributions |
| **15.7**, s. 922 | Triple Integrals in Cylindrical and Spherical Coordinates | Kartezyen, silindirik, küresel parçalara ayırma biçimlerini değiştir | Spherical coordinate data integration |
| **15.8**, s. 934 | Substitutions in Multiple Integrals | Koordinat grid'ini eğip Jacobian alan/hacim faktörünü göster | Change of variables in probability |

### 9.16 · Bölüm 16: Integrals and Vector Fields (İntegraller ve Vektör Alanları)

**Hikâye çatısı:** Rüzgâr alanında bir parçacık neden bükülen yolu izler?  
**Köprü:** Akış alanları, korunum, fizik ve simülasyon.  
**Kaynak:** Thomas Ch. 16.

| § / Basılı s. | Kitaptaki özgün alt başlık (English) | Bu başlığın etkileşimli laboratuvarı | Bağımsız AI / yazılım bağlantısı |
|---|---|---|---|
| **16.1**, s. 950 | Line Integrals | Bir skaler alan içinden geçen eğri boyunca integral hesapla | Path cost in spatial models |
| **16.2**, s. 957 | Vector Fields and Line Integrals: Work, Circulation, and Flux | Kuvvet alanında yol, dolaşım ve yönlü akıyı ayrı görselleştir | Vector field simulation |
| **16.3**, s. 969 | Path Independence, Conservative Fields, and Potential Functions | Aynı uçlar arasındaki iki farklı yolun integralini karşılaştır | Potential fields and energy landscapes |
| **16.4**, s. 980 | Green’s Theorem in the Plane | Kapalı sınır integraliyle içerideki curl toplamını bağla | Flow and field circulation |
| **16.5**, s. 992 | Surfaces and Area | Parametrik yüzey parçası ve normal vektörlerini 3B çiz | Surface mesh geometry |
| **16.6**, s. 1003 | Surface Integrals | Hareketli yüzeyden geçen vektör akısını hesapla | Fluid and physical field integration |
| **16.7**, s. 1014 | Stokes’ Theorem | Yüzey curl değeriyle sınırdaki dolaşımı eş zamanlı göster | 3D field differential relationships |
| **16.8**, s. 1027 | The Divergence Theorem and a Unified Theory | 3B hacim/sınır üzerinde kaynak, yutak ve dışa akış okları | Conservation and differential physical modeling |

**Katalog toplamı:** 116 basılı alt bölüm = 6 + 6 + 11 + 8 + 6 + 6 + 4 + 9 + 5 + 10 + 7 + 6 + 6 + 10 + 8 + 8.

## 10. Kitabın Ekleri (Appendices), İspat Kaynağı ve 17. Bölüm

### 10.1 Appendix temelli hazırlık mini modülleri

| Kaynak | Başlık (kitaptaki English) | Uygulama tasarımı | Hangi ana konu için? |
|---|---|---|---|
| A.1, AP-1 | Real Numbers and the Real Line | sayı doğrusu, aralık, mutlak değer, küme işlemleri; erişilebilir sayı çizgisi | Limits, functions |
| A.2, AP-6 | Mathematical Induction | domino etkisi, başlangıç adımı + tümevarım adımı | Summations, sequences, series |
| A.3, AP-10 | Lines, Circles, and Parabolas | iki noktadan doğru, çember/konik parametreleri | Functions, conics, vector geometry |
| A.4, AP-19 | Proofs of Limit Theorems | epsilon-delta ve limit teoremlerinin izlenebilir ispat ağaçları | Chapter 2 |
| A.5, AP-22 | Commonly Occurring Limits | örnek limitler, karşı örnek ve yaklaşımlar | Chapter 2–3 |
| A.6, AP-23 | Theory of the Real Numbers | üst sınır, completeness, teorem ön koşulları | Limit/continuity proofs |
| A.7, AP-26 | Complex Numbers | Argand plane, complex multiplication and polar view | Series, advanced numerical mathematics |
| A.8, AP-35 | The Distributive Law for Vector Cross Products | vektör geometrisi ve adımlı cebirsel/geometrik ispat | §12.4 |
| A.9, AP-36 | The Mixed Derivative Theorem and the Increment Theorem | kısmi türev koşulları, `f_xy` ve `f_yx` görselleştirmesi | §14.3–14.10 |

**A.2 özellikle önemlidir:** Doğal sayı ve toplam formüllerinin neden doğru olduğu anlaşıldığında `Σ`, series ve algoritmalar daha anlamlı olur. Ancak tüm ispatların tümevarımla yapılmadığı açıkça açıklanır.

### 10.2 Chapter 17 – Second-Order Differential Equations

Kitabın içindekilerinde, **online** olduğu açıkça yazılan alt başlıklar:

| Online § | English başlık | Gelecek içerik/lab önerisi | Durum |
|---|---|---|---|
| 17.1 | Second-Order Linear Equations | sönümlü salınım ve iki başlangıç koşulu | Kaynak metin incelenmeden yazılmayacak |
| 17.2 | Nonhomogeneous Linear Equations | zorlanmış harmonik hareket | Kaynak metin incelenmeden yazılmayacak |
| 17.3 | Applications | yay–kütle–sönümleyici 3B | Kaynak metin incelenmeden yazılmayacak |
| 17.4 | Euler Equations | değişken katsayı ve çözüm yolları | Kaynak metin incelenmeden yazılmayacak |
| 17.5 | Power Series Solutions | terim terim seri yaklaşımı | Kaynak metin incelenmeden yazılmayacak |

Bu satırlar, PDF içinde bulunmayan 17. bölümün metninin incelendiği anlamına gelmez. 17. bölüm ileride orijinal erişim doğrulandığında kaynaklı olarak genişletilir; o zamana dek `EK ileri atölye` olarak yayımlanması daha uygundur.

---

## 11. Thomas Dışı Hazırlık ve Linear Algebra Eklenti İçeriği

**Amaç:** Calculus anlatımı ile özellikle yapay zekâ programlaması arasında eksik kalacak matematiği, kitapla karıştırmadan tamamlamak.

### 11.1 Matematiksel altyapı katalogu

| ID | Ünite (English / Türkçe) | Canlı deney | Temel bağlantı |
|---|---|---|---|
| PR-01 | Arithmetic / Aritmetik | sayı doğrusu, işlem önceliği | sayısal değerlerin yorumlanması |
| PR-02 | Fractions & Ratios / Kesirler ve oranlar | pay/payda hücreleri ve oran çubukları | mean, probability |
| PR-03 | Powers & Roots / Üsler ve kökler | üstel eğri ve tamsayı kuvvet | log, exponential |
| PR-04 | Equations & Inequalities / Denklemler ve eşitsizlikler | iki kefeli terazi, aralık üzerinde çözüm | domains, optimization constraints |
| PR-05 | Algebraic Factorization / Çarpanlara ayırma | alan kutuları ve çarpan gruplama | limits, rational integration |
| PR-06 | Coordinates & Lines / Koordinatlar ve doğrular | nokta sürükleme, eğim kontrolü | graph and derivative |
| PR-07 | Geometry & Similarity / Geometri ve benzerlik | benzer üçgenler, açı sürgüsü | trigonometry and limit |
| PR-08 | Trigonometry Basics / Trigonometri temelleri | unit circle, radyan, sin/cos/tan | Thomas §1.3, §3.5 |
| PR-09 | Trigonometric Identities / Trigonometrik özdeşlikler | aynı sonuç veren iki grafik ifadesi | integration techniques |
| PR-10 | Scientific Notation & Precision / Bilimsel gösterim | mantissa, yuvarlama, numeric error | floating-point numerical algorithms |
| PR-11 | Logic & Proof / Mantık ve ispat | doğru/yanlış varsayım seçerek gerekçe zinciri | calculus rigor |
| PR-12 | Units & Dimensional Analysis / Birimler | metre–saniye–birim denetimi | derivatives/integrals in physics |

### 11.2 Linear Algebra ünite kataloğu

| ID | Ünite | Simülasyon | AI/teknoloji bağlantısı |
|---|---|---|---|
| LA-01 | Scalars, Vectors and Coordinates / Skaler, vektör, koordinatlar | drag vector, length, direction | feature vector |
| LA-02 | Matrix Shape and Entries / Matris boyutu ve elemanları | interaktif köşeli parantezler, satır/sütun | tensor shape |
| LA-03 | Addition, Scalar & Matrix Multiplication / Toplama ve çarpma | adımlı satır-sütun vurgusu | linear layers, batched multiplication |
| LA-04 | Linear Transformations / Doğrusal dönüşümler | 2B grid dönüşüm ve birim kare | data transformation |
| LA-05 | Composition & Identity / Bileşke ve birim matris | `AB` / `BA` yer değiştirme | layer order |
| LA-06 | Transpose and Inverse / Transpoz ve ters | ters dönüştürme, singular warning | solving inverse problems |
| LA-07 | Determinants / Determinantlar | işaretli alan, çökme | Jacobian intuition |
| LA-08 | Linear Systems / Doğrusal denklem sistemleri | satır işlemleri, `Ax=b` | parameter estimation |
| LA-09 | Rank, Independence and Basis / Rank, bağımsızlık, baz | vektörlerin açılımını ve span'i çiz | feature redundancy |
| LA-10 | Eigenvalues and Eigenvectors / Özdeğer ve özvektör | dönüşüm altında doğrultusu korunan oklar | PCA kavrayışına hazırlık |
| LA-11 | Projections, Orthogonality and SVD / İzdüşüm, ortogonallik, SVD | bir vektörün projeksiyonu ve birim çember deformasyonu | dimension reduction |
| LA-12 | Tensors & Shapes / Tensör ve boyutlar | `batch × sequence × features` blokları | neural tensor computation |
| LA-13 | Numerical Linear Algebra / Sayısal doğrusal cebir | Gaussian elimination, condition number | precision, stability |
| LA-14 | Geometry for Graphics / Grafik için geometri | 3B dönüşüm zinciri, homogeneous coordinates | Blender/3D game engines |

**Not:** `Eigenvalues, SVD, PCA, embeddings, attention` bu kitaptan aktarılan dersler değildir. Thomas'ın vector ve multivariable calculus bilgisiyle bağlantı kuran **ek** kavramlardır.

### 11.3 Etkileşimli matris için ayrıntılı kabul ölçütleri

- [ ] Matris hücresi klavyeyle erişilebilir, `row/column` sesli etiketleri doğru.
- [ ] `2×2`, `3×3`, `2×3`, `3×2` presetleri.
- [ ] Onlu/kesirli giriş; `-3/2` doğru ayrışır, ekranda ondalık kesinlik isteğe göre gösterilir.
- [ ] Toplama, çıkarma, scalar multiplication, matrix-vector product, matrix multiplication.
- [ ] `m×n · n×p → m×p` boyut denetimi; yanlış boyutlara açık hata.
- [ ] Sonuçta her `c_ij` üzerine tıklanınca ilgili satır/sütun çarpanları görünür.
- [ ] Animasyon sonradan başlayan sürüklemeyle iptal/yeniden hesaplanabilir.
- [ ] Determinantı 0 veya sayısal olarak 0'a çok yakın olan matris için inverse hesaplama tutarsızlığı **doğru tolerans/condition-number** açıklamasıyla ele alınır.
- [ ] `Transpose` için `Aᵀᵀ=A`; `I·A=A` testleri.
- [ ] `AB ≠ BA` için pozitif karşı örnek ve görsel.
- [ ] Noktalar ile vektörlerin 2B `grid` üzerindeki gerçek geometrik dönüşümü.
- [ ] 3B nesnede canlı matris/sahne kontrolü, koordinat sistemi konvansiyonunun beyanı.
- [ ] Aynı matris sonucu Python, C, C++, Rust ekranlarında ve temel motor testinde eşleşir.
- [ ] Reset sonrası hiçbir değer session/cookie/storage üzerinde öğrenme verisi olarak tutulmaz.

---

## 12. İspat (Proof) Sistemi ve Matematiksel Doğruluk Anayasası

### 12.1 Beş ispat etiketi

- `PROOF_IN_BOOK`: Kitapta gerçekten verilen, konumu doğrulanmış tam ispat; uygulamada **özgün ifadeyle yeniden anlatılır**.
- `PROOF_IN_APPENDIX`: Kitabın Appendix'ine işaret eden, orijinal konumu doğrulanmış ispat.
- `ADDITIONAL_DERIVATION`: Kitapta eksik/özet bırakılan ya da ek konu için **bağımsız kaynaklı veya geliştirici tarafından doğrulanmış** türetim.
- `GEOMETRIC_INTUITION`: geometrik sezgi; açıkça **ispat olmadığı** belirtilir.
- `NO_PROOF_AT_THIS_LEVEL`: verilen ders düzeyini aşan teorem; gerekçe, varsayım ve karşı örneklerle anlatılır.

Her `TheoremCard` için veri: `theorem`, `assumptions`, `domain`, `statement`, `intuition`, `derivation steps`, `logical dependencies`, `what fails if assumption is violated`, `source`, `proof-type`, `validation-tests`.

### 12.2 Örnek 1 – `d/dx x² = 2x` türetimi

**Başlangıç:** Türev tanımı (Thomas §3.1'e bağlı):

\[
f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}.
\]

`f(x)=x²` ise:

\[
\begin{aligned}
 f'(x)&=\lim_{h\to0}\frac{(x+h)^2-x^2}{h}\\
 &=\lim_{h\to0}\frac{2xh+h^2}{h}\\
 &=\lim_{h\to0}(2x+h)=2x.
\end{aligned}
\]

`h=0` işlem sürecinde doğrudan yerine konulmaz; `h≠0` iken sadeleştirilir, ardından limite geçilir. **Lab:** `x` seç, `h` sürgüsünü küçült, sekant eğiminin `2x` değerine yaklaştığını gör. `h=0` sırasında yaklaşık fark bölümü hesaplanmaz, analitik limit referansı kullanılır. **AI bağlantısı:** `loss(θ)=θ²` için `gradient=2θ` ve parametre güncelleme işareti.

### 12.3 Örnek 2 – Zincir kuralı (Chain Rule)

`y=f(g(x))`, `u=g(x)` için uygun türevlenebilirlik varsayımlarında:

\[
\frac{dy}{dx}=\frac{df}{du}\bigg|_{u=g(x)}\frac{dg}{dx}.
\]

**Örnek:** `y=(3x+1)²` için `u=3x+1`; `dy/du=2u`, `du/dx=3`; dolayısıyla `dy/dx=6(3x+1)`. **Lab:** kutular `x → g(x) → f(u) → y`; her ara değeri ve yerel türev ağırlığını ayrı göster. `dy/du × du/dx` zincirde neden çarpılıyor? küçük değişimlerin birinci mertebe yaklaşımı ve gerekirse ek formal ispat. **AI:** gerçek computational graph üzerinde geri yönde local gradients çoğaltılır; bu açıklama **Thomas §3.6'nın yapay zekâ uygulaması** olarak ayrı etiketlenir.

### 12.4 Örnek 3 – Fundamental Theorem of Calculus

Sürekli `f` ve sabit `a` için `F(x)=∫ₐˣ f(t)dt` tanımlandığında:

\[
F'(x)=f(x).
\]

`F` fonksiyonu `f`'nin bir antiderivative'i ise uygun koşullarda `∫ₐᵇ f(x)dx=F(b)−F(a)`. **İspat atölyesi:** küçük bir `h` için yeni eklenen alan `∫ₓˣ⁺ʰ f(t)dt` olarak görünür; `h→0` oranında sürekli `f(x)` değerine yaklaşır. Negatif değerlerde integralin signed area olduğu özellikle çizilir. **Kavram yanılgısı:** çizimde yalnız pozitifte alanın toplandığı iddiası yanlış; net işaretli integral ve geometrik mutlak alan farklı olabilir.

### 12.5 Örnek 4 – Gradient Descent neden 'eksi' yönde gider?

`L` diferansiyellenebilir ve yerel `∇L` sıfır değilse, birim yön `u` için directional derivative `D_u L=∇L·u`. Cauchy–Schwarz ile `D_u L ≥ −||∇L||`; minimum doğrultu `u=−∇L/||∇L||`. Bu **yerel** bir ifadedir; sonlu ve büyük `η` adımlarının her zaman loss'u azaltacağı garanti edilmez. **Lab:** `L(x,y)=x²+4y²`, noktada gradient oku, 3D yüzey, `η` sürgüsü; küçük ve büyük adımların davranışı. **Kaynak bağı:** Thomas §14.5 (Directional Derivatives and Gradient Vectors); optimize edici `gradient descent` uygulaması **EK**.

### 12.6 İspat kalite kontrol örnekleri

- **Mean Value Theorem:** kapanmış aralıkta continuous, açık aralıkta differentiable koşulları; uç noktada türev gereksinimini keyfî değiştirme.
- **L’Hôpital:** `0/0`, `∞/∞` belirsiz biçimleri ve ilgili ön şartlar; her limitte otomatik uygulama yapma.
- **Vector Cross Product:** 3B fiziksel/geometrik kullanım; tüm boyutlarda aynı anlamla kullanma.
- **Mixed partial derivative theorem:** karma kısmi türevlerin eşitliğini koşulsuz iddia etme.
- **Taylor approximation:** derecenin artması her `x` noktasında otomatik yakınsama demek değildir; geçerli yakınsama aralığı ve remainder.
- **Numerical quadrature:** yaklaşık integralde hata tahmini ve `exact` referansın yalnız bilindiği örneklerde verilmesi.

---

## 13. Blender 3D: Etkileşimli Görselleştirme İçin Üretim İş Akışı

### 13.1 Blender'ın doğru rolü

**Blender = 3B sahne, geometri, kamera, ışık, etiket, materyal ve görsel varlık üretimi.**  
**Three.js = tarayıcıda gerçek zamanlı vektör/surface/dönüşüm ve kullanıcı kontrolü.**  
**Math Engine = matematiksel doğruluk.**

Kullanıcı `A[0][1]` matris hücresini değiştirince tüm sahneyi Blender'da yeniden render etmek doğru yaklaşım değildir. Blender'da özgün model/sahne bir kez hazırlanır, `.glb` olarak aktarılır; gerçek zamanlı dönüşüm tarayıcı tarafında güncellenir. Matematiğin gerektirdiği değişken yüzeyler Blender varlığı yerine çoğu zaman Three.js ile parametrik üretilir.

### 13.2 Blender sahne envanteri

| Asset ID | Blender/3B sahne | Başlık bağlantısı | Kontrol |
|---|---|---|---|
| `scene-unit-circle` | 3B birim çember + açısal kol | §1.3, §3.5 | θ, sin/cos yükseltisi, projeksiyon |
| `scene-transform-cube` | deformasyon öncesi/sonrası birim küp | LA-03–LA-07, Ch. 12 | 3×3 matrix values |
| `scene-tangent-surface` | eğik yüzey ve teğet düzlem | §14.3, §14.6 | x, y, surface coefficients |
| `scene-optimization` | bowl/saddle yüzeyleri | §14.5, §14.7–14.9 | η, θ₁, θ₂, Hessian display |
| `scene-volume-slices` | kıvrımlı 3B katı ve kesitler | §6.1, §6.2 | slicing position and n |
| `scene-revolution` | dönel cisim, yüzey şeritleri | §6.4 | angle, sampling |
| `scene-projectile` | arazi, top ve parabolik hareket | §13.2 | v₀, α, gravity |
| `scene-robot-path` | robot/drone ve parametrik yol | §11.1, §13.1–13.5 | t, curvature, path |
| `scene-quadric-surfaces` | ellipsoid, paraboloid, saddle | §12.6 | equation coefficients |
| `scene-triple-integral` | küp içinde 3B voxel partition | §15.5–15.7 | coordinate system / density |
| `scene-vector-field` | oklar, akış, streamline | §16.1–16.8 | vector field and surface |
| `scene-stokes` | yönlendirilmiş yüzey ve sınır eğrisi | §16.7 | surface and boundary orientation |

### 13.3 Sahne üretimi kontrol listesi

- [ ] 3B dünya eksenleri (X,Y,Z), sağ el sistemi ve matematiksel koordinat yönü belgeli.
- [ ] Materyal renkleri mobil/web erişilebilir, yalnız renge bağlı anlatım yok.
- [ ] Modellerde açık asset adı ve animation clip adı.
- [ ] Birim ölçü ve ölçek, origin, pivot noktası test edilmiş.
- [ ] `.blend` master kaynak; `.glb` dağıtım; gerektiğinde `.webp` fallback thumbnail.
- [ ] GPU ve ağ kapasitesine göre geometri yoğunluğu sınırları; compressed textures mümkünse.
- [ ] Interaktif parametreler `.glb` mesh/transform uniformlarına eşlenir.
- [ ] Hareketin durdurulması ve kamera sıfırlama kontrolü.
- [ ] Mobil WebGL başarısız olursa 2B SVG/canvas diyagramı kullanılabilir.
- [ ] Grafik sahnesi, hem matematik testine hem görsel regression testine tabi.

### 13.4 Blender içinde tekrar kullanılabilir Python üretim örneği

Aşağıdaki kısa script, **temel `bpy` geometri oluşturma mantığını** gösteren başlangıç şablonudur; gerçek projede versiyona göre shader/mesh/export ayarları test edilir.

```python
# Blender'ın Python ortamında çalıştırılır (standalone CPython değil).
import bpy

bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

# 3B sahnede düzlem ve yönlendirilmiş örnek küp
bpy.ops.mesh.primitive_plane_add(size=5.0, location=(0, 0, 0))
plane = bpy.context.object
plane.name = 'MathGridBase'

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.7))
cube = bpy.context.object
cube.name = 'UnitCube'

# Bir sonraki işlemde dosya yolu proje ayarlarından alınır.
# bpy.ops.export_scene.gltf(filepath='public/scenes/unit_cube.glb', export_format='GLB')
```

Üretim notu: `export_scene.gltf()` Blender'ın aktif eklenti/versiyon yapılandırmasına göre test edilmelidir. Gerçek glTF export işlemi ayrı bir build adımında yürütülür; kaynak `.blend` dosyaları `/assets-src/` altında sürümlenir.

---

## 14. Yazılım ve Yapay Zekâ Öğretim Standardı

### 14.1 Her matematik konusu için kod bölümü

Her konu kartının `Code` sekmesi minimum aşağıdaki düzeni taşır:

```text
[Matematiksel işlem] [Algoritma adımları] [Python] [C] [C++] [Rust] [TypeScript] [AI örneği]
  ├─ Giriş verisi (her dilde eşdeğer)
  ├─ Beklenen kesin / yaklaşık çıktı
  ├─ Karmaşıklık (varsa zaman ve bellek)
  ├─ Açıklamalı kod
  ├─ Matematik satırı ↔ kod satırı eşlemesi
  ├─ Hata/koşul/sınırlama
  ├─ Derleme/çalıştırma komutu
  └─ Sayısal doğrulama testleri
```

**Dil düzeyleri:** Python ilk başta kısa ve doğal anlatım; C bellek ve diziler; C++ tür ve standard library; Rust güvenli belleğe sahip veri modeli; TypeScript uygulamanın tarayıcı karşılığı. `PyTorch` yalnız ilgili makine öğrenmesi köprülerinde gösterilir. GPU/CUDA, shader ve WASM ileri alt başlık olarak açılır.

### 14.2 Kod – konu bağlantı haritası

| Matematik | Giriş kodu | Gelişmiş kod | AI / teknolojik köprü |
|---|---|---|---|
| Functions | `f(x)` ve seri hesaplama | safe AST evaluator | activation functions |
| Trigonometry | `sin/cos`, radians | vector rotation kernels | positional encoding |
| Limits | sampled difference quotient | numeric limit pitfalls | gradient approximation |
| Derivatives | analytic derivative functions | forward-mode autodiff / dual numbers | backprop |
| Optimization | Newton and line search | multivariate optimizer | loss minimization |
| Integrals | rectangle/trapezoid | adaptive quadrature | expected value |
| ODE | Euler time step | Runge-Kutta as **EK** | physics, continuous models |
| Series | Taylor expansion | error bound estimation | fast approximate math |
| Vectors | dot product, norm | SIMD/vectorization | embedding similarity |
| Matrices | matrix product, transpose | BLAS/GPU/WASM | linear layers and attention |
| Partial derivatives | ∂/∂x, ∂/∂y | Jacobian, computational graph | gradient descent |
| Multiple integral | quadrature | Monte Carlo as **EK** | multivariate probability |
| Vector field | numerical path integration | differential field solvers | robotics/physical simulation |

### 14.3 Python ve AI bağlantısının özgün gösterim örneği

Örnek, Thomas'ın **§14.5 gradyan** fikrinden `gradient descent` adlı modern bir öğrenme algoritmasına geçer. Eğitim amaçlı fonksiyon `L(x,y)=x²+4y²`:

```python
def loss(x: float, y: float) -> float:
    return x*x + 4*y*y

def gradient(x: float, y: float) -> tuple[float, float]:
    return 2*x, 8*y

x, y, eta = 3.0, 2.0, 0.1
for step in range(8):
    gx, gy = gradient(x, y)
    print(step, round(x, 5), round(y, 5), round(loss(x, y), 5))
    x -= eta * gx
    y -= eta * gy
```

**Görsel:** `(x,y)` noktasının contour çizgileri boyunca 8 adımlık hareketi, eş zamanlı 3B surface, yan panelde `η` ve loss tablosu. **Açıklama:** Bu örnekte `0<η<0.25` iki koordinatta da kararlı doğrusal azalma için yeterlidir, fakat bu sınır **her loss fonksiyonuna genellenemez**. Bu örnek `backpropagation` ile aynı süreç değildir: burada gradyan analitik verilmiştir; ağlardaki gradyan genellikle `automatic differentiation` ile hesaplanır.

### 14.4 Diller için proje teknik kılavuzu

- **Python:** type hints (uygun yerde), standart kitaplık; NumPy/PyTorch kullanımı ayrı göster; `float64/float32` sonuç farkları.
- **C:** kullanılan standardı (`C11` vb.), array shape, buffer erişim, integer overflow; basit örneklerde heap gerekmez.
- **C++:** `C++17/20` hedefi belirtilsin; `std::array`, `std::vector`, Eigen gibi dış kitaplıklar yalnız ihtiyaç halinde.
- **Rust:** stable toolchain, `cargo`, slices/arrays, `Result` doğrulaması, sahiplik; küçük örneklerin açık döngüleri anlaşılır kalsın.
- **TS/JS:** typed math AST, immutable input, explicit precision, UI state.
- **PyTorch/JAX:** tensor shapes, `requires_grad`, `.backward()`, model/metric ayrımı, cihaz farkı ve tekrarlanabilir seed.
- **GLSL/WGSL:** görselleştirme shader kodu yalnız gerçekten GPU kavramı öğretiliyorsa.
- **C vs C++ vs Rust karşılaştırması:** matematik aynıdır; sözdizimi, çalışma zamanı ve bellek modeli değişir. Kodun amacı farklı algoritma sonuçları üretmek değildir.

---

## 15. Bağımsız Geliştirilecek İlk 12 Hikâyeleştirilmiş Öğrenme Deneyi

| Öncelik | Ders/ID | Başlangıç hikâyesi | Kullanıcının yapacağı gerçek eylem | Açılacak matematik / ileri bağ |
|---|---|---|---|---|
| 01 | `PR-06` / `1.1` | Bir cihazın girdi-çıktısını tahmin et | `x` yazıp `f(x)` ve grafikteki noktayı değiştir | function / domain / AI activation |
| 02 | `1.3` | Dönen bir tekerleğin gölgesi neden dalgadır? | açıyı değiştir, sinüs grafiğini izle | unit circle / radians / positional encoding |
| 03 | `LA-02/03` | Pikselleri tek komutla dönüştür | matris hücrelerini doldur, satır-sütun çarpımını gör | matrix / linear layer |
| 04 | `LA-04/07` | Bir resim eğilince alan neden değişir? | grid'i shear/scale yap, det değerini gör | determinant / Jacobian bridge |
| 05 | `2.1` / `3.1` | Hız göstergesi o anda ne ölçüyor? | `Δt` azalt, sekanttan tanjanta git | limit / derivative / loss slope |
| 06 | `3.6` | Bir değişiklik birçok düğümden geçerse? | fonksiyon zincirindeki her düğümün değerini değiştir | chain rule / backprop |
| 07 | `4.6/4.7` | En az maliyetli tasarımı bul | parametreleri dene, Newton adımlarını izle | optimization / numerical methods |
| 08 | `5.1–5.4` | Su deposuna dolan toplam suyu hesapla | dikdörtgen sayısı `n`'yi artır | Riemann / FTC / aggregation |
| 09 | `9.1` | Bir nesnenin hareketini küçük adımlarla tahmin et | step size değiştir, Euler hata grafiğini gör | ODE / simulation |
| 10 | `10.8` | `sin(x)`'i yalnız polinomlarla taklit et | Taylor derecesi `n` ile hata alanını izle | Taylor / fast numerical functions |
| 11 | `12.3` | İki metin ne kadar benzer? | 2B embedding vektörlerinin açısını değiştir | dot product / cosine similarity |
| 12 | `14.5` | Öğrenen bir model hatasını hangi yöne azaltır? | gradyan okunu, learning rate'i sürükle | gradient descent / loss landscape |

### 15.1 Bir tam hikâye akışı: "Araç göstergesi ve anlık hız"

**Aşama A – Problem:** Bir araç 0. saniyede 0 m, 2. saniyede 8 m ilerliyor. Ortalama hızı `8/2=4 m/s`. Peki **1. saniyedeki anlık hız** kaç? İki noktanın verisi tek başına bunu belirlemeye yetmez. Bu ayrım öğretimde bilhassa belirtilmelidir.

**Aşama B – Model varsayımı:** Örneğin hareketi `s(t)=2t²` modeliyle **ayrıca** tanımlıyoruz. Artık anlık hızı türetme şansımız var.

**Aşama C – Simülasyon:** `t=1` seçili, ikinci nokta `t+h`, `h=1, 0.5, 0.1, 0.01...`. Ortalama hız:

\[
\frac{s(1+h)-s(1)}h=\frac{2(1+h)^2-2}{h}=4+2h\quad(h\neq 0).
\]

`h→0` ile `4 m/s` bulunur. Görselde sekant çizgisi teğete döner. **Gerçek veriyle model tahminini birbirine karıştırma:** Bu sonuç, varsayılan `s(t)` modeli içindir.

**Aşama D – Formül:** `v(t)=ds/dt=4t`; `v(1)=4 m/s`. Terimler: `s` position (konum), `t` time (zaman), `v` velocity (hız/vektörel hız bağlamına göre), `h` time increment (zaman artımı).

**Aşama E – Derivasyon:** §3.1'deki difference quotient → limit → türev. Kodu dört dilde `v(t)=4t` ve sayısal fark bölümü örnekleri.

**Aşama F – AI köprüsü:** Model kaybı `L(θ)` için iki yakın parametrenin kaybı karşılaştırılırsa approximate sensitivity anlaşılır; kesin geri yayılım için sonraki `§3.6` gerekli.

### 15.2 Bir tam hikâye akışı: "Doğrusal dönüşüm ve yapay zekâ girdisi"

**Aşama A:** Bir kamera sensörü `(1,2)` ölçüyor. Bir dönüşüm bu koordinatı nasıl değiştirir?  
**Aşama B:** `S=[[1,1],[0,1]]` seç → sonuç `(3,2)`; bütün grid eğiliyor.  
**Aşama C:** `det(S)=1` → birim kare parallelogram'a dönüşür ama alanı değişmez.  
**Aşama D:** `S` ile `R(θ)`'nin uygulama sırasını değiştir → çıktı genelde farklı.  
**Aşama E:** Aynı işlem `z=Wx+b`'nin geometrik bir örneğine dönüşür. `b` varsa affine transform, yalnız `Wx` varsa linear transform olduğu açıklanır.  
**Aşama F:** Büyüyen tensör boyutları, batch örnekler, embedding ve sınıflandırıcı katmanları.

---

## 16. Veri Modeli, Dosya Yapısı ve İçerik Geliştirme Standardı

### 16.1 Önerilen monorepo düzeni

```text
calculus-lab/
├── apps/
│   └── web/
│       ├── src/
│       │   ├── app/                # / (TR), [locale]/..., static route generation
│       │   ├── components/
│       │   │   ├── math/           # formulas, parser, inputs
│       │   │   ├── visualizations/ # svg, canvas, three
│       │   │   ├── simulations/    # tangent, riemann, matrix, gradient
│       │   │   └── code-examples/  # tabs, snippet runner
│       │   ├── features/           # lesson page, glossary, TR-aware search
│       │   ├── i18n/               # next-intl, tr/en dictionaries, locale helpers
│       │   └── styles/
│       └── public/scenes/          # exported .glb
├── packages/
│   ├── math-core/                # pure numeric + dimensional operations
│   ├── math-expression/          # parser, AST, symbolic adapters
│   ├── lesson-renderer/          # 15-layer schema renderer
│   ├── proof-engine/             # tagged step lists, not unchecked AI proofs
│   ├── notation-dictionary/      # TR/EN + immutable math expressions
│   ├── localize/                 # number parsing, Turkish collation, dual terms
│   └── sim-contracts/           # input/output schemas
├── content/
│   ├── thomas/
│   │   ├── ch01/01-01/
│   │   │   ├── tr.mdx
│   │   │   ├── en.mdx
│   │   │   └── metadata.yaml
│   │   ├── ...
│   │   └── ch16/16-08.md
│   ├── prerequisites/
│   ├── linear-algebra-extra/
│   ├── ai-bridges/
│   ├── stories/
│   └── glossary/
├── snippets/
│   ├── python/
│   ├── c/
│   ├── cpp/
│   ├── rust/
│   ├── typescript/
│   └── pytorch/
├── assets-src/
│   ├── blender/                  # .blend + bpy generator scripts
│   └── diagrams/                 # authored SVG sources
├── tests/
│   ├── math-golden/
│   ├── cross-language/
│   ├── e2e/
│   ├── a11y/
│   └── visual-regression/
└── docs/
    ├── curriculum-map.md
    ├── glossary-style.md
    ├── localization-tr-en.md
    ├── deployment-static.md
    ├── simulation-spec.md
    ├── mathematical-review.md
    └── copyright-policy.md
```

### 16.2 Konu şeması – örnek YAML

```yaml
id: thomas-03-06
source:
  type: book
  name: Thomas' Calculus: Early Transcendentals
  edition: 13
  chapter: 3
  section: '3.6'
  printed_page_start: 163
  canonical_title_en: The Chain Rule
  verified: true
presentation:
  title_tr: Zincir Kuralı
  title_en: Chain Rule
  default_locale: tr
  supported_locales: [tr, en]
  levels: [intuition, foundational, proof, computational]
  story_id: story/composite-loss
prerequisites: [thomas-01-01, thomas-02-02, thomas-03-01]
notation: [dy_dx, function_composition, derivative_operator]
formulas:
  - id: chain-rule-single-variable
    latex: "\\frac{d}{dx} f(g(x))=f'(g(x))g'(x)"
    assumptions: "f, g are differentiable at the relevant points"
proofs:
  - id: chain-rule-derivation
    type: ADDITIONAL_DERIVATION
    reviewed: false
simulations:
  - id: sim/composite-chain
    default_values: { x: 2, outer: square, inner: affine }
    input_types: [number, selector]
    output_types: [chart_2d, step_list, math_formula]
examples: [easy, intermediate, advanced, ai_application]
code_languages: [python, c, cpp, rust, typescript]
ai_bridges: [backpropagation]
links:
  previous: thomas-03-05
  next: thomas-03-07
privacy:
  persist_interaction: false
```

**Önemli:** `verified: true` başlık/sayfa/sıra açısından doğrulandı anlamına gelir; `proofs.reviewed` ayrı tutulur. Kitabın metninde bulunmayan ek ispatı kitabın ispatı gibi göstermek engellenir.

### 16.3 Simülasyon sözleşmesi – örnek TypeScript

```ts
type MathIssue = {
  code: 'DOMAIN' | 'DIMENSION' | 'SINGULAR' | 'NON_FINITE' | 'UNSUPPORTED';
  messageTR: string;
};

type Matrix = number[][];
type MatrixProductResult = {
  result: Matrix;
  steps: { row: number; column: number; terms: number[]; sum: number }[];
};

function multiplyMatrices(a: Matrix, b: Matrix): MatrixProductResult {
  const m = a.length;
  const n = a[0]?.length ?? 0;
  const bRows = b.length;
  const p = b[0]?.length ?? 0;
  if (!m || !n || !bRows || !p ||
      a.some(row => row.length !== n) ||
      b.some(row => row.length !== p) ||
      n !== bRows ||
      [...a.flat(), ...b.flat()].some(x => !Number.isFinite(x))) {
    throw new Error('Matris boyutları veya hücre değerleri geçersiz.');
  }
  const result = Array.from({ length: m }, () => Array(p).fill(0) as number[]);
  const steps: MatrixProductResult['steps'] = [];
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < p; j++) {
      const terms = Array.from({ length: n }, (_, k) => a[i][k] * b[k][j]);
      const sum = terms.reduce((s, x) => s + x, 0);
      result[i][j] = sum;
      steps.push({ row: i, column: j, terms, sum });
    }
  }
  return { result, steps };
}
```

`number[][]` ilk MVP için yeterli, ancak ileri uygulamada boyut güvenliği, rational/arbitrary precision, complex değerler ve symbolic expressions ayrı türler ile ele alınmalı. `Number` üzerinde çok yüksek büyüklüklü/koşul sayısı yüksek matrislerde doğrudan eşitlik testi yerine uygun bağıl/mutlak tolerans seçilmelidir.

### 16.4 İçerik üretiminde doğrulama pipeline'ı

```text
Book § heading & page verification
        ↓
Original lesson outline (15 layers)
        ↓
Math-editor review (definitions and assumptions)
        ↓
Simulation/algorithm implementation
        ↓
Cross-check numeric outputs / symbolic cases
        ↓
Code examples tested in 4 language toolchains
        ↓
Blender scene and visual mathematical inspection
        ↓
Accessibility + performance + no-tracking tests
        ↓
Publish topic as versioned content
```

**Makine tarafından otomatik içerik üretimi tek başına yayımlama yetkisi değildir.** Özellikle `proof` ve `domain` kontrollerinde matematiksel gözden geçirme gereklidir.

---

## 17. Yayın Planı, Öncelik ve İş Paketleri

Zamanlar bağlayıcı teslim vaadi değil, iş yükünü **göreli büyüklük** ile sıralamak içindir. Önce tek konuyu eksiksiz geliştirerek standart belirlenir; 116 sayfaya yarım yamalak görsel eklemek yerine yeniden kullanılabilir motor oturtulur.

### Faz 0 – Kaynak ve teknik temel

**İşler:** 116 maddelik chapter catalog, basılı sayfa referanslarının kontrolü, 15-layer lesson schema, English/Turkish glossary, math engine parser, numeric precision policy, stateless privacy review, asset naming.  
**Çıktı:** içerik/teknik spesifikasyon ve boş konu sayfası.  
**Tamamlanma kriteri:** en az 5 örnek içerik sahte değer kullanmadan şemadan render edilir.

### Faz 1 – Fonksiyon + Trigonometri + Matris MVP

**Kapsam:** PR-01/06/08, Thomas 1.1/1.2/1.3, LA-02/03/04/07; sıfır tracking.  
**Simülasyonlar:** function machine, graph transformation, unit circle, editable matrix, matrix multiplication, vector/grid transformation, determinant and inverse cases.  
**Çıktı:** yayına alınabilir 8–10 sağlam konu kartı, 2B motor ve bir 3B sahne.  
**Tamamlanma kriteri:** 15-layer şema, dört dilde kod karşılıkları, örnekler, source labels ve hata kontrolü.

### Faz 2 – Calculus I çekirdeği

**Kapsam:** Thomas 2–5; özellikle 2.1–2.5, 3.1–3.6, 4.1/4.6/4.7, 5.1–5.4.  
**Simülasyonlar:** epsilon-delta, continuity discontinuity, secant/tangent, derivative, chain rule graph, optimization, Riemann, FTC.  
**Tamamlanma kriteri:** aynı fonksiyon state'inin limit/türev/integral ekranlarında doğru yorumlandığı gösterilir; formal varsayımlar görünür.

### Faz 3 – Calculus II ve sayısal matematik

**Kapsam:** Thomas 6–11; integral teknikleri, probability, ODE, sequences, Taylor, parametrik/polar.  
**Simülasyonlar:** rotating solid, numerical quadrature, distribution shading, Euler solver, Taylor error, polar trace.  
**Tamamlanma kriteri:** numerical vs analytical error panelleri ve 3B geometri üretimi.

### Faz 4 – Vektör, 3B Calculus ve AI köprüleri

**Kapsam:** Thomas 12–16, LA-08–LA-14, ek multidimensional AI lab.  
**Simülasyonlar:** vector dot/cross, lines/planes, 3D trajectory, partial derivatives, gradient descent, Jacobian warp, double/triple integral, Green/Stokes/Divergence.  
**Tamamlanma kriteri:** Blender asset pipeline; 3B matematik ve UI kontrolleri tek doğruluk kaynağına bağlı.

### Faz 5 – Akademik bütünlük ve ileri içerik

**Kapsam:** tüm 116 başlığın eksiksiz konu kartları, Appendix A.1–A.9, proof validation, online 17 doğrulanırsa ekleme; dil tabları ve advanced code.  
**Tamamlanma kriteri:** tüm katalog satırları için kaynak/kanıt statüsü, çalışan simülasyon, örnek ailesi, dört dil, erişilebilirlik, tekrarlanabilir test.

### 17.1 Önerilen somut backlog – ilk geliştirme sprintleri

| Epic | Alt görevler | Öncelik | Kabul sonucu |
|---|---|---|---|
| E-01 Stateless app shell | konu ağacı, arama, responsive layout, privacy | P0 | oturum/DB/analytics yok |
| E-02 Math notation | glossary, MathLive, LaTeX, symbol panel | P0 | semboller tıklanabilir, EN/TR görünür |
| E-03 2D plot engine | axes, pan, zoom, sampling, discontinuities | P0 | 1/x köprü çizilmez |
| E-04 Matrix engine | shape, ops, step trace, determinant | P0 | golden test outputs correct |
| E-05 Vector/grid lab | draggable arrows, transform, projection | P0 | geometrik dönüşüm doğru |
| E-06 Story lesson renderer | 15 katman + story templates | P0 | bütün kartlar aynı sözleşme |
| E-07 Cross-language snippets | examples + compile/test harness | P0 | Python/C/C++/Rust aynı sonucu üretir |
| E-08 Tangent/limit | slider, difference quotient, epsilon | P1 | h yaklaşırken doğru limit |
| E-09 Riemann/FTC | rectangles, signed area, derivative-of-area | P1 | eksi alan doğru işaretlenir |
| E-10 Blender pipeline | .blend source, .glb export and viewer | P1 | 3B masaüstü/mobil fallback |
| E-11 Gradient laboratory | contours, loss landscape, step update | P1 | eta instability example works |
| E-12 Content QA | mathematical proof/copyright/source audit | P0 | yayımdan önce mandatory |

### 17.2 Her konu için Definition of Done

- [ ] Kitap bölümü ve sayfa doğrulandı veya `EK` etiketi açık.
- [ ] Hikâye bir ihtiyacı açıklıyor ve öğretilecek kavramla doğrudan bağlantılı.
- [ ] En az dört özgün çözümlü örnek var (kolay/orta/zor/AI ya da uygun teknoloji).
- [ ] Bütün semboller tanımlı, İngilizce kavramlar korunmuş, Türkçe karşılıklar tutarlı.
- [ ] En az bir matematiksel olarak çalışan simülasyon var.
- [ ] Formül sınırları, boyutlar, tanım kümesi ve olası başarısızlıklar gösterilmiş.
- [ ] İspat durumu (kitap/ek/sezgi) belirli, açık varsayımlar yazılmış.
- [ ] Python, C, C++, Rust eşdeğer örnekler derlenmiş veya yürütülerek doğrulanmış.
- [ ] Kullanıcı etkileşimi sayfa ayrıldıktan sonra saklanmıyor.
- [ ] 3B varsa klavye/2B alternatif ve reduced-motion var.
- [ ] AI köprüsü kitabın kendi içeriği gibi sunulmuyor.
- [ ] Matematik, e2e, a11y ve görsel regresyon testleri geçiyor.

---

## 18. Test, Doğruluk ve Kabul Senaryoları

### 18.1 Özellikle test edilmesi gereken kritik matematik durumları

| Senaryo | Beklenen davranış |
|---|---|
| `f(x)=1/x`, `x→0` | sağ/sol işaretleri ayrılır, yanlış tek sonlu limit gösterilmez |
| `sqrt(x)`, `x<0` (real mode) | domain warning, hayalî sayıya sessiz geçiş yok |
| `sin` derivatives | radians assumption visible |
| Türevi olmayan köşe `|x|` `x=0` | iki tek yan türevin farklılığı açık |
| `∫_(-1)^1 x dx` | net signed integral 0, geometric area 1 |
| `∫_0^1 x² dx` | `1/3`; Riemann n arttıkça yaklaşım |
| `A(2×3) × B(2×2)` | explicit dimension error |
| `A=[[1,2],[3,4]]`, `B=[[2,0],[1,2]]` | `AB=[[4,4],[10,8]]` |
| `det([[1,2],[2,4]])` | determinant 0, inverse undefined |
| `R(π/2) (1,0)` | `(0,1)` numeric tolerance içinde |
| Euler `y'=y`, `y(0)=1` | küçük h ile `e^t`'ye yakınsama, hata görünür |
| Gradient descent çok büyük eta | başarısız/oscillatory behavior gizlenmez |
| 3D cross product | `u×v=−v×u`, right-hand rule |
| `divergence`/`curl` demos | koordinat/yönelim kurallarına sadık |
| Page reload | geçici çalışma verileri sıfırlanır |
| Network offline | eğer PWA destekli modül önceden önbelleğe alındıysa ders açılır; yoksa açık hata |

**Örnek veri hassasiyeti:** rasyonel sonuçlar `1/3` gibi mümkünse kesin; floating-point sonuçlar toleransla sınanır. Her `approximately equal` çıktısına gösterilen yuvarlama düzeyi bilinçli atanır.

### 18.2 Erişilebilirlik ve eğitimsel kullanılabilirlik

- Slider'ın erişilebilir label ve sayısal input alternatifi vardır.
- Her hareketli sahnede `play / pause / step / reset` bulunur.
- 2B/3B koordinat eksen adları ve vektör yönleri renk dışında işaret ile ayırt edilir.
- Karmaşık matematik anlatımlarında `formülün sözel okunuşu` eklenir; MathML desteği değerlendirilmeli.
- Görseldeki önemli sayısal sonuçlar tablo ve açıklama metninde de okunabilir.
- Klavye-only navigasyon, zoom, responsive düzen, reduced-motion çalışır.
- Her örnek kendi içine kapalı ve bağımsız açılabilir; önceki kullanıcı oturumundan veriye ihtiyaç yoktur.

---

## 19. Ürün İlkeleri ve Riskler

| Risk | Önlem |
|---|---|
| 116 konunun aynı anda geliştirilmesiyle kalitenin düşmesi | reusable simulation engine + topic schema, 12 landmark lesson pilot |
| Görselliğin matematiği yanlış temsil etmesi | matematik testleri, boyut/işaret/orientasyon doğrulaması |
| Kitaptan olmayan AI konusunun kitap içeriği gibi görünmesi | `KİTAP`, `EK`, `KÖPRÜ` içerik türü etiketi |
| Her dilde farklı matematiksel sonuç | golden tests ve ortak test case seti |
| Browser'da tüm dillerin çalıştırılmaya zorlanması | Python opt-in Pyodide; C/C++/Rust static + precompiled WASM only |
| Kendi başına zor matematik öğrenmede başvuru noktası bulunmaması | prerequisite links, mini lesson, glossary, on-demand proof |
| 3B sahnenin ağır olması | Blender optimizasyonu, lazy load, 2B fallback |
| `proof` modülünün basit grafiği kanıt sanması | proof-type ve varsayım etiketleri zorunlu |
| Gizli takip sistemine dönüşme | strict no-database, no progress state persistence, no analytics test |
| PDF metnindeki matematik karakterlerinin hatalı ayrıştırılması | kritik formüllerin PDF page image üzerinden el ile denetimi |
| ISBN/sayfa kaynaklarına gereğinden fazla dayanarak telif ihlali | özgün hikâye ve örnekler, kopya figür/alıştırma yok |

---

## 20. Kaynakça, Teknik Dokümantasyon ve Video Notu

### 20.1 Kitap

Weir, M. D., & Hass, J. (2014). *Thomas’ Calculus: Early Transcendentals* (13th ed., based on the work of G. B. Thomas Jr.). Pearson. (Başlık, kaynak künye ve 116 basılı konu, kullanıcı tarafından sağlanan kitaptan alınmıştır.)

### 20.2 Uygulama için teknik kaynaklar

- MathLive – matematik giriş alanları: https://mathlive.io/mathlive/index.html
- MathLive – editable mathfield kurulumu: https://mathlive.io/mathlive/guides/getting-started/
- Three.js – glTF Loader: https://threejs.org/docs/pages/GLTFLoader
- React Three Fiber – stable documentation: https://r3f.docs.pmnd.rs/getting-started/introduction
- Pyodide – tarayıcı içi Python: https://pyodide.org/en/latest/usage/index.html
- Blender Python API – glTF export: https://docs.blender.org/api/current/bpy.ops.export_scene.html
- NumPy: https://numpy.org/doc/stable/
- SymPy: https://docs.sympy.org/latest/index.html
- PyTorch: https://pytorch.org/docs/stable/index.html
- Rust: https://doc.rust-lang.org/book/

### 20.3 Kullanıcının referans video bağlantısı

- https://www.youtube.com/watch?v=sJutg7EcoOA&list=WL&index=14&t=1246s

Bu bağlantı **tasarım ilhamı** olarak kaydedilmiştir. Video içeriğinin ve tam zaman damgasının bu aşamada incelendiği/kanıtlandığı iddia edilmez. Yapılması gereken iş: video sahne sahne incelenip `storyboard`, `görsel örnek`, `etkileşim`, `anlatım kalıbı` ve `telif` kategorilerine ayrılmalı; aynı görselleri/konuşmaları kopyalamadan özgün matris anlatımı hazırlanmalıdır.

---

## 21. Nihai Geliştirme Kararı ve İlk Çalışan Ürünün Sınırı

**Önerilen ilk yayın:** aşağıdaki eğitimsel araçların gerçekten çalıştığı tek web uygulaması:

1. Matematiksel fonksiyon yazma ve gerçek zamanlı grafik çizme.
2. Açı sürgülü birim çember ile `sin/cos` ve grafik bağlantısı.
3. Köşeli parantez içinde hücreleri düzenlenebilen matris çalışma masası: çarpım, boyut kontrolü, dönüşüm, determinant.
4. `x` ve `h` girişli **Limit → Derivative** laboratuvarı: sekant/tanjant.
5. `n` sürgülü **Riemann → Integral** laboratuvarı.
6. `x,y,η` değerleri değiştirilebilir **Gradient Descent / Loss Landscape** laboratuvarı.
7. Bu konuların hepsi için *hikâye + sembol + formül + çözümlü örnek + ispat türü + Python/C/C++/Rust + AI köprüsü*.
8. Blender ile hazırlanmış ve Three.js'te etkileşimli kullanılan en az bir 3B sahne.

**Stratejik tercih:** 116 adet kısmen çalışan ekran yerine, 6–8 temel interaktif motorun matematiksel olarak güvenilir biçimde tamamlanması; ardından bu motorların 116 Thomas bölümüne ve ayrıca ek Linear Algebra ünitelerine dağıtılması. Bu yapı uygulamayı yalnız bir içerik kütüphanesi olmaktan çıkarıp sürdürülebilir bir **matematiksel keşif laboratuvarına** dönüştürür.

**Ürünün sabit kapsamı:** hesap yok, kullanıcı yok, oturum/progres takibi yok, öğrenme verisi kaydı yok. **Her şey konu, anlatım, deney, formül, ispat, geometri ve kod üzerinden ilerler.**


---

## 22. Sürüm 1.1 Ek Kararı — Türkçe Varsayılan, İngilizce Destekli Uygulama

### 22.1 Bağlayıcı dil kuralları

1. **Uygulamanın birinci dili Türkçe (`tr-TR`)**; ikinci dili İngilizce (`en-US`) olacaktır. Tek URL'de kullanıcı profiline dayalı dil tespiti yapılmaz. `https://ornekalanadi/` her zaman **Türkçe ana sayfa** açar. İstenirse `/tr` de ayrı Türkçe bağlantı olarak bulunur. İngilizce, açık `EN` tercihi ve `/en/...` URL'siyle açılır.
2. **Arayüz ve içerik tamamı iki dilli:** kategori, menü, breadcrumb, hikâye, kavram tanımı, formül açıklaması, ispat adımları, simülasyon butonları, eksen açıklamaları, kontroller, örnekler, hatalar, erişilebilirlik metinleri, kod açıklamaları, Blender sahne etiketleri, SEO meta bilgileri.
3. **Matematiksel dil bağımsız çekirdek:** `f(x)`, `dy/dx`, `∫`, `∑`, `∇`, `π`, `λ`, matrix cell ID'leri, matematiksel AST ve API benzeri fonksiyon isimleri çevrilmez. `Matrix (Matris)` veya `Türev (Derivative)` çift adlandırma dersin bağlamına göre gösterilir.
4. **Aynı konu / aynı simülatör:** `thomas-03-06` iki URL üzerinden görünür; tanım, örnek, ispat ve ekran metni seçili dile bağlı; hesaplama motoru, sayısal doğruluk ve matematiksel sonuçlar dile bağımlı değil.
5. **Metin eksikse sessizce uydurma çeviri yok:** çevrilmemiş kayıt yayına çıkmadan CI kontrolünde hata sayılır; gerekli geçici durumda açıkça `English original / İngilizce özgün metin` uyarısı gösterilir.
6. **Kitap künye sadakati:** kaynak bölümün İngilizce başlığı (`canonical_title_en`) metadata'da korunur; Türkçe başlık içerik ekibince belirlenir. Dilde çeviri yapılması kitaptaki teoremin anlamını değiştirmez.
7. **Yerel ayar ile matematik hesap girişi ayrılır:** tarayıcıya girilen `1,5` (Türkçe tek sayısal alan) sayısal `1.5` olarak normalize edilebilir; *liste, vektör ve fonksiyon argümanlarında virgül ayracı* için ayrıntılı gramer gerekir. Global `string.replace(',', '.')` yasaktır.

### 22.2 Türkçe terim ve uluslararası terminoloji örnekleri

| Sabit konu kodu | Türkçe birincil gösterim | İngilizce gösterim | Korunan sembol |
|---|---|---|---|
| `functions` | Fonksiyon (Function) | Function | `f(x)` |
| `limit` | Limit (Limit) | Limit | `lim` |
| `derivative` | Türev (Derivative) | Derivative | `f'(x)`, `dy/dx` |
| `chain-rule` | Zincir Kuralı (Chain Rule) | Chain Rule | `d/dx` |
| `integral` | İntegral (Integral) | Integral | `∫` |
| `gradient` | Gradyan (Gradient) | Gradient | `∇f` |
| `matrix` | Matris (Matrix) | Matrix | `A=(a_ij)` |
| `eigenvalue` | Özdeğer (Eigenvalue) | Eigenvalue | `λ` |
| `tensor` | Tensör (Tensor) | Tensor | `T` |
| `backprop` | Geri Yayılım (Backpropagation) | Backpropagation | `∂L/∂w` |
| `jacobian` | Jakoben (Jacobian) | Jacobian | `J` |
| `hessian` | Hessian / Hess matrisi (Hessian Matrix) | Hessian Matrix | `H` |

**Terim arama ilkesi:** Türkçe arayüzde `matris`, `matrix`, `türev`, `derivative`, `gradyan`, `gradient` gibi aramalar aynı kavrama ulaşır. `range`, `image`, `codomain` gibi birbirine yakın ama farklı kavramlar otomatik eşanlamlı sayılmaz. Türkçe sıralama `Intl.Collator('tr-TR')` ile yapılır; küçük harfe dönüştürme `toLocaleLowerCase('tr-TR')` ile yapılır. Özgün gösterim ve matematiksel mantık hâlâ ASCII/LaTeX/AST ID'lerine dayanır.

### 22.3 Türkçe uyumluluk ve sayı giriş protokolü

- Tüm kaynaklar **UTF-8**. `İ, ı, Ğ, ğ, Ü, ü, Ş, ş, Ö, ö, Ç, ç` karakterleri, Unicode NFC normalizasyonu, arama ve sıralama testleri zorunludur.
- **Ekran biçimleme:** `new Intl.NumberFormat('tr-TR')`; ondalık virgül / binlik nokta görünür. İngilizce ekranda `en-US` biçimi kullanılır.
- **Sayısal girdi:** tek sayı kutusunda `1,5` ve `1.5` biçimleri kabul edilebilir; belirsiz `1.234` (binlik mi, ondalık mı) için kurala bağlı ayrım ve örnek gerekir. Yalnızca sayısal girdi kutuları lokalize edilir; formül dili değişmeden saklanır.
- **Matris:** her eleman ayrı kutu olduğundan `1,5` tek sayı olarak okunur. MatrixEditor içinde girişler güvenli biçimde doğrulanır; tüm boyut denetimleri yapılır.
- **Vektör/koordinat:** ayrı `x/y/z` kutuları veya `;` ile ayırma, ondalık virgülün koordinat ayracıyla karışmasını önler. Formül metni `f(1,5)` gibi belirsiz bir girdi içeriyorsa açık gramer/yardım ipucu gösterilir.
- **Grafiklerde:** fiziksel büyüklüklerin birimlerinin ve işaretlerinin yanında dil uyumlu açıklamalar bulunur (`Hız`, `Velocity`); `m/s`, `kg`, `π` vb. bilimsel yazımlar korunur.
- **Font:** Türkçe karakterleri ve matematik gliflerini destekleyen, uygun lisanslı web fontları seçilir; KaTeX'in gerekli matematik fontlarıyla tutarlılık test edilir. Font dosyaları/bağımlılıkları yalnızca proje içinde tutulur.
- **Erişilebilirlik:** `html lang="tr"/"en"`, dil uyumlu `aria-label`, klavye ile matris hücresi gezinme, alternatif metin, renk dışında şekil/etiket, azaltılmış hareket tercihi.

### 22.4 Dil değiştirildiğinde çalışma durumunun davranışı

`/tr/konular/matris` ⇄ `/en/topics/matrices` geçişi, içerik ID'sini korur. Aynı sekmede değiştirilen matris/h/hız/kontrol değeri, yalnızca sayfa içi bellekten korunabilir. Ancak oturum geçmişi, profil veya ilerleme kaydı olarak **kaydedilmez**. Sayfayı yeniden açınca öğretici varsayılan örnekler geri gelir. Dili kalıcı tercih olarak sunucuda/çerezde saklamaya gerek yoktur: İngilizce adresi açıkça ziyaret etmek İngilizceyi seçmek demektir.

## 23. Kesin Yazılım Yığını ve Dağıtım Mimarisi

### 23.1 Üretim altyapısı (önerilen başlangıç)

| Katman | Kesin başlangıç seçimi | Neden? | İlk yayında sunucu gerektirir mi? |
|---|---|---|---|
| Uygulama | **Next.js App Router + React + TypeScript** | Modüler bileşenler, statik konu sayfaları, SEO, IDE/ekosistem | Hayır, `output: export` |
| UI | **Tailwind CSS + shadcn/ui** | Erişilebilir, tekrar kullanılabilir yerleşim ve kontrol yüzeyleri | Hayır |
| Çoklu dil | **next-intl**, statik URL tabanlı | Arayüz mesajları, örnek metinler ve TR/EN sayfalar | Hayır |
| Formül görüntüleme | **KaTeX** | Hızlı LaTeX/MathML odaklı gösterim | Hayır |
| Formül/hücre girişi | **MathLive** | Matematik klavyesi, matris düzenleme | Hayır |
| Sayısal/matris | **math.js + kendi TS matematik fonksiyonları** | 2B/3B, temel lineer cebir, kontrol edilebilir doğruluk | Hayır |
| 2B simülasyon | **React + SVG/Canvas**, gerektiğinde Plotly | Ayrık olmayan fonksiyon çizimleri, hassas sürükleme/animasyon | Hayır |
| 3B | **Three.js + React Three Fiber** | 3B vektör, eğri, yüzey, GLB sahne | Hayır |
| 3B varlık üretimi | **Blender + bpy/Python** (geliştirme ortamında) | 3B modelleme, düzenleme, dışa aktarma | Kullanıcıda Blender gerekmez |
| Python | **Pyodide / WebAssembly / Web Worker** (isteğe bağlı) | Kodun kullanıcı cihazında yürütülmesi | Hayır |
| C, C++, Rust | Kaynak kod + **önceden derlenmiş WASM** seçili demolar | Doğrulanmış örnek ve tarayıcı güvenliği | Hayır |
| İçerik deposu | **MDX + JSON/YAML + Git** | Kaynak eşlemesi, çift dilli metin, versiyonlama | Hayır |
| Test | **Vitest + Playwright + axe-core**, çapraz matematik oracle'ı | Sayısal, görsel, TR/EN, erişilebilirlik regresyonları | CI'da çalışır |
| Statik yayın | **Nginx/CDN**, gerekirse Docker | Düşük bakım, kolay VPS/CDN barındırma | Yalnız statik web sunucusu |

**Next.js yerine daha yalın seçenek:** Vite + React + React Router da mümkündür, hatta yalnızca SPA şeklinde ilk küçük prototip için daha hafiftir. Ancak 116+ konunun Türkçe/İngilizce ayrı adresleri ve aranabilir, indekslenebilir matematik içeriği için **Next.js static export** kararı verildi. Bu seçim, ayrı API/backend gerektirmez.

### 23.2 İstek akışı ve fonksiyon sorumlulukları

```text
                       GELİŞTİRME / DERLEME
[Thomas konu kataloğu] ──> [TR/EN MDX + YAML/JSON] ──> [Next.js build]
                                                               │
                                            statik HTML + CSS + JS + GLB + WASM
                                                               │
                                                [Nginx / CDN / statik site]
                                                               │
                              ┌────────────────────────────────┴───────────────────────┐
                              ▼                                                        ▼
                       /tr/... veya /                                  /en/... (English)
                          TÜRKÇE
                              │
                       [React Etkileşim]
                              │
                       [MathLive/MatrixEditor]
                              │
                       [girdi + AST doğrulama]
                              │
                      [math.js / TS math core]
                         /          |          \
                   [KaTeX]      [SVG/Canvas]   [Three.js + GLB]
                                            \
                                   [seçmeli Web Worker/Pyodide]

              NOT: DATABASE, AUTH SERVER, LEARNING ANALYTICS veya LMS YOK.
```

### 23.3 Statik yayında doğru i18n mimarisi

**Kritik teknik nokta:** `next-intl` normalde proxy/middleware ile otomatik dil algılayabilir. Fakat **Next.js static export modunda proxy/middleware, yönlendirmeler ve çerez tabanlı istek zamanı dili algılama çalışmaz**. Dolayısıyla aşağıdaki yaklaşım kullanılır:

- `[locale]` segmenti **derlemede bilinen** `tr` / `en` sayfalarını üretir; her `[topic]` de `generateStaticParams()` ile önceden sayfaya dönüştürülür.
- `/` için **gerçek statik Türkçe başlangıç sayfası** üretilir; server-side redirect beklenmez.
- `/tr/konular/turev` ve `/en/topics/derivatives` gibi iki ayrı statik yol yayımlanır; dil değişimi değişmez konu ID → lokalize slug eşlemesiyle yapılır.
- next-intl çeviri sözlükleri **build-time** ve statik render ile çalışacak şekilde entegre edilir; talep anında proxy, cookie, `headers()`, server actions kullanılmaz.
- `hreflang`/canonical ve `<html lang>` metadata'sı her iki dil için üretilir. Türkçe ve İngilizce URL'ler birbirinin alternatifi olarak işaretlenir.

```ts
// next.config.ts — uygulama statik kalır
import type { NextConfig } from 'next';
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true }
};
export default config;
```

```ts
// Dil seçimi; otomatik Accept-Language yönlendirmesi YOK
export const locales = ['tr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'tr';
export const numberLocale: Record<Locale, string> = {
  tr: 'tr-TR',
  en: 'en-US'
};

// [locale] segmenti için derleme parametreleri
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
```

*Not:* Üstteki `generateStaticParams` bir şablon gösterimidir; ilgili Next.js `[locale]` layout/page modülünde kullanılacaktır. `/[locale]/[section]/[topicSlug]` için tüm `(locale, section, topicSlug)` eşleşmelerinin ayrıca önceden üretilmesi gerekir; Türkçe `section=konular`, İngilizce `section=topics` seçilir. Her iki yol aynı `topicId` kaydına bağlanır. `next-intl` entegrasyonunda statik render için `setRequestLocale` gibi dökümantasyona uygun adımlar kullanılmalı, kurulum derleme/testle doğrulanmalıdır.

### 23.4 Frontend modülleri

```text
calculus-lab/
├── apps/web/
│   ├── src/app/
│   │   ├── page.tsx                        # / = TÜRKÇE statik ana sayfa
│   │   └── [locale]/
│   │       ├── layout.tsx                  # tr/en lang + statik sözlük
│   │       ├── page.tsx                    # /tr ve /en
│   │       └── [section]/[topicSlug]/page.tsx # /tr/konular/turev + /en/topics/derivatives
│   ├── src/i18n/
│   │   ├── routing.ts                      # locale/URL kuralları
│   │   ├── dictionaries/tr.json
│   │   └── dictionaries/en.json
│   ├── src/components/
│   │   ├── math/                            # FormulaView, MathField, NumberField
│   │   ├── interactive/                     # MatrixEditor, VectorEditor, sliders
│   │   ├── visual-2d/                       # graph, axes, Riemann blocks
│   │   ├── visual-3d/                       # GLBViewer, Surface3D, Transform3D
│   │   ├── lesson/                          # StoryView, ProofSteps, CodeTabs
│   │   └── accessibility/                   # ARIA, keyboard & reduced-motion
│   └── public/scenes/*.glb
├── content/topics/{id}/
│   ├── metadata.yaml
│   ├── tr.mdx
│   └── en.mdx
├── content/glossary/terms.json
├── packages/math-core/                     # dil bağımsız, kesin matematik hesapları
├── packages/math-parser/                   # güvenli AST ve input normalizasyonu
├── packages/simulation-kernel/             # ortak input-state-result sözleşmesi
├── packages/localization/                  # tr-TR/en-US format, alias search
├── snippets/{python,c,cpp,rust,typescript,pytorch}/
├── assets-src/blender/                     # .blend + bpy scripts; son kullanıcıya gitmez
├── tests/{unit,e2e,math-golden,visual,a11y,localization}/
└── docs/{content-standard,localization,math-review,deployment}.md
```

### 23.5 İçerik ve simülasyon verisinin dillerden bağımsız birleştirilmesi

```yaml
id: la-03-matrix-multiplication
source:
  type: additional-linear-algebra
  book_reference: null
locale:
  default: tr
  available: [tr, en]
  title:
    tr: "Matris Çarpımı (Matrix Multiplication)"
    en: "Matrix Multiplication"
  story:
    tr: "Bir görüntüyü dönüştürmek için..."
    en: "To transform an image..."
formulas:
  - id: matrix-product
    latex: "c_{ij}=\\sum_{k=1}^{n}a_{ik}b_{kj}"
simulator:
  id: matrix-multiplication-lab
  engine: math-core
  controls: [matrix-a-cells, matrix-b-cells, step-forward, reset]
  output: [result-matrix, row-column-animation, formula-steps]
code: [python, c, cpp, rust, typescript, pytorch]
privacy:
  record_progress: false
  persist_interaction: false
```

Böylece simülasyonun matematik işlemi **tek kez** kodlanır; sadece anlatım ve kullanıcı etiketleri yerelleştirilir. Yukarıdaki YAML fikrî veri şemasıdır; uygulama çalışırken Zod veya eşdeğer bir şema denetçisiyle doğrulama yapılır.

## 24. Matris, Calculus ve Blender Simülasyonlarının Gerçek Çalışma Şekli

### 24.1 Matris Atölyesi — tıklanabilir hücreler

Öğrenci `m × n` boyutunu seçer; iki matrisin **köşeli parantezler içindeki** her elemanına tıklar, `-3`, `0.25`, `1,5`, `π` gibi izin verilen girdilerden uygun olanı yazar. Boyut uyuşmazlığında hesap başlamaz; `A: 2×3, B: 2×2 ⇒ AB tanımsız` gibi dile özel, anlamlı bir açıklama görünür. Geçerli çarpımda `C_ij` hesabı için `A`nın i. satırı ve `B`nin j. sütunu birlikte vurgulanır; çarpılan terimler, toplama, sonuç hücresi **adım adım** ortaya çıkar. Kullanıcı animasyonu durdurabilir, ileri/geri adım atabilir, değeri anında değiştirebilir.

**3B bağlantı:** aynı dönüşüm `A` matrisi ile birim kare/ızgara dönüşür; 2D için `2×2`, 3D için `3×3`, yer değiştirme içeren affine için `3×3`/`4×4` homojen matrisler bağlamlarına göre seçilir. Vektör/matris işaretleri ve dönüşüm sırası doğru olmalıdır: **genellikle `AB ≠ BA`**. 2B matris ile 3B modelin tam dönüşüm eşlemesi uydurulmaz; boyuta uygun örnek seçilir.

### 24.2 Calculus simulasyonlarının katmanları

| Konu | Gerçek zamanlı kontrol | Motor | Görselleştirme |
|---|---|---|---|
| Fonksiyon | `f(x)`, domain, katsayı sürgüleri | AST + numeric sampling | SVG/Canvas XY eğrisi |
| Trigonometri | θ açısı, radyan/derece | `sin/cos/tan` | birim çember + birlikte akan dalga |
| Limit | x→a, ε-δ alanları | domain/kesin yaklaşma mantığı | sekant, yaklaşma animasyonu |
| Türev | h→0, x, f(x) | analitik + sayısal eğim | teğet doğru, sekant, hız grafiği |
| İntegral | n, aralık, alt/üst toplam | Riemann + kontrol sayısal integral | dikdörtgen toplamı, alan |
| Taylor | merkez a, terim n | türev katsayıları | özgün fonksiyon-yaklaşım karşılaştırması |
| Diferansiyel denklem | y0, h, zaman | Euler / gelişmiş çözücü | yön alanı, yörünge, hata |
| Gradient descent | `η`, başlangıç, iterasyon | türev/gradient | contour/surface + adım izleri |
| Çok değişkenli | x,y,z, slice, gradyan | ∂f, ∇f, Jacobian | Three.js 3B yüzey ve kesit |

**Bilimsel kural:** farklı yaklaşım yöntemleri sonuç gibi sunulmaz; hata, varsayım, tanım kümesi ve belirsizlik kullanıcıya açıklanır. İspat/kanıt, animasyondan ayrı bir bilgi katmanıdır.

### 24.3 Blender teknik iş akışı

1. Geliştirici makinesinde `.blend` kaynağını oluşturur. Matematiksel geometriler için `bpy` scriptleri ve koordinat standardı belgelenir (birimler, `x/y/z`, handedness, işaretler).
2. Gerektiğinde Blender'da animasyon/keyframe/material/sahne hazırlanır; web için `glTF 2.0 → .glb` çıkarılır. Gereksiz mesh, texture, poligon sayısı azaltılır; GLB boyutu/LOD standardı uygulanır.
3. React Three Fiber sahneyi tarayıcıda açar; matris hücreleri/sürgüler değişince **gerçek zamanlı parametreler JS matematik motorundan** gelir.
4. Matematiksel bir vektörün `θ` değişiminde sadece önceden üretilmiş videoyu oynatmak yetmez; Three.js geometry, positions, axes ve labels yeniden hesaplanarak gerçek simülasyon sağlanır.
5. Mobil WebGL desteği ve `prefers-reduced-motion` yoksa/sınırlıysa SVG/PNG fallback ve tablo/formül alternatifi gösterilir.

## 25. Kod Gösterimi: Python, C, C++, Rust ve AI'nin Uygulanabilir Sınırları

- **Her konuda** önce matematik tanımı ve hesap adımları; sonra aynı algoritmayı gerçekleştiren dil sekmeleri: **Python, C, C++, Rust, TypeScript**. Bir konunun karşılığı uygunsa **NumPy, PyTorch ve JAX** örnekleri ayrı `AI / scientific stack` sekmesinde bulunur.
- **Tarayıcıda anlık çalıştırma:** yalnızca sayısal TypeScript çekirdeği ve izin verilmiş **Pyodide/Web Worker** örnekleri v1'de aktiftir. İlk sürümde Pyodide motoru yalnızca kullanıcı **Çalıştır** dediğinde yüklenir. NumPy/SymPy paket destekleri örnek başına sürüm/kurulumla doğrulanır.
- **C/C++/Rust:** kodlar gözden geçirilir, otomatik derleme/test sürecinden geçer; görünür sonuç karşılaştırılır. Seçili dersler için geliştiricinin önceden derlediği **WebAssembly** modülleri tarayıcıda yüklenebilir. Rastgele C/C++/Rust kodunu ziyaretçi tarayıcısında doğrudan derlemek ya da sunucuda yürütmek ilk kapsamda yoktur.
- **PyTorch:** eğitim amacıyla doğru kod gösterilir; tarayıcı Pyodide içinde PyTorch normal masaüstü yüklemesiyle çalışacakmış gibi sunulmaz. Gerekirse kod **yerel Python/Jupyter ortamında çalıştırma** yönergesi taşır. Tensor/gradient descent öğrenme animasyonu PyTorch bağımlı değildir.
- **Güvenlik:** matematik girişi `eval()` ile yürütülmez. Python çalıştırma modülü sınırsız/güvenli bir sandbox kabul edilmez: içerik güvenlik politikası (CSP), ağ erişimi sınırlaması, işçi süresini aşınca sonlandırma, bellek/boyut sınırları ve yalnızca kontrollü öğretim örnekleri gerekir.
- **Çıktı sadakati:** tüm dillerde aynı girdi → aynı matematiksel sonuç (floating-point toleransı açıkça belirtilir). Örn. `[[1,2],[3,4]] @ [5,6]` sonucu `[17,39]` olarak çapraz doğrulanır.

## 26. Türkçe-İngilizce Kalite Kontrolü, Performans ve Öncelikler

### 26.1 Yayına çıkma kriterleri

| Test ID | Yapılacak denetim | Beklenen |
|---|---|---|
| `L10N-001` | `/` açılışı, sistem dili `en-US` | Türkçe sayfa; otomatik İngilizceye geçiş yok |
| `L10N-002` | TR↔EN geçişi, aynı topic ID | Aynı matematiksel deney, iki dilde eksiksiz metin |
| `L10N-003` | `İ / I / ı / i` içeren arama | Türkçe locale ile tutarlı arama/sıralama |
| `L10N-004` | `1,5`, `1.5`, `1.234` tek sayı kutusunda | Belirsiz olmayan/dokümante edilen kurallarla güvenli parse |
| `L10N-005` | Türkçe ara başlık/Blender/uyarı/kod açıklaması | Çevrilmemiş UI sabiti bulunmaması |
| `L10N-006` | `∑`, `∫`, `∂`, `∇`, `≤`, `≥`, `λ`, `π` | İki dilde doğru Unicode/MathML/LaTeX gösterimi |
| `L10N-007` | CSS satır kırılması/MathLive mobil klavye | Türkçe uzun metin, uzun formül ve küçük ekranda taşma yok |
| `L10N-008` | `/tr` ve `/en` tarayıcı yenileme | Statik hostta 404 oluşmaması |
| `MATH-001` | Matris çarpım boyutları uyuşmazlığı | Hata açıklaması; geçersiz sonuç üretmeme |
| `MATH-002` | Sıfıra bölme, asimptot, `sqrt(-1)` reel alan | Dürüst domain/hata/görsel davranış |
| `MATH-003` | Limit, türev, integral karşılaştırması | Bilinen analitik örneklerle toleranslı test |
| `PRIV-001` | Hesap olmadan bütün konuların açılması | Auth/database yok; ilerleme/oturum geçmişi yok |
| `PERF-001` | Ağır 3B/Pyodide kullanılmayan konu | Bu paketler başlangıçta indirilmemiş olmalı |

### 26.2 Performans ve dosya stratejisi

- Tam kitap içeriği tek JS bundle içine alınmaz; ders **sayfa başına** ve modüller **lazy-load** yüklenir. TR ve EN çevirilerinin tamamı aynı anda istemciye gönderilmez.
- Ağırlığı yüksek Pyodide/Plotly/Three.js yalnızca ilgili laboratuvar açıldığında yüklenir. Matematik hesap motoru küçük saf JS fonksiyonlarına ayrılır.
- Derslerde 3B varlık `.glb` sıkıştırılmış/optimize; video/GLB yanında erişilebilir durağan şekil ve açıklama her durumda bulunur.
- PWA isteğe bağlıdır; seçilirse uygulama çekirdeğini ve belirli konu içeriklerini çevrimdışı önbelleğe alabilir; bu **öğrenme takibi değildir**. İçerik güncellemesi/sürüm uyuşmazlığı idare edilir.
- Uygulama analitik/izleme SDK'sı eklenmez. Varsayılan web sunucu/CDN erişim loglarının teknik olarak var olabileceği ayrıca kontrol edilir, saklama ve gizlilik ayarı yapılır.

### 26.3 Gerçekçi geliştirme sırası

| Aşama | Teslim | Kabul ölçütü |
|---|---|---|
| **T0 — Dil ve tasarım altyapısı** | Next.js statik çıktı; `/`, `/tr`, `/en`; next-intl; Türkçe font/arama/number-input; konu şablonu | Her iki dil açılır; Türkiye yerelleştirmesi testlerden geçer |
| **T1 — İlk laboratuvar** | Tam çalışan matris editörü; 2D dönüşüm; step animation; TR/EN açıklama ve kod sekmeleri | Girdi-çarpım-adım-görsel aynı sonuç |
| **T2 — Calculus temelleri** | Fonksiyon, trigonometri, limit, türev, integral deneyleri | Formül+ispat+anlatım+simülasyon+5 kod dili |
| **T3 — Blender/3B** | GLB sahneler, 3D vektör, matris dönüşümü ve yüzey | Tarayıcıda gerçek zamanlı parametre, mobil fallback |
| **T4 — AI bağları** | Gradient, backpropagasyon, aktivasyon, veri dönüşümü, çizilebilir loss | Kod ile simülasyon tutarlı, kitap dışı ek etiketli |
| **T5 — 116 konuya ölçekleme** | 116 Thomas bölümü ve tamamlayıcı modüller, iki dil | Her konu için iki dil ve ders kabul kontrol listesi |

### 26.4 Kaynaklar (teknik tercihleri doğrulama)

- Next.js App Router yerelleştirme: https://nextjs.org/docs/app/guides/internationalization
- Next.js static export ve desteklenmeyen sunucu özellikleri: https://nextjs.org/docs/app/guides/static-exports
- next-intl yönlendirme seçenekleri: https://next-intl.dev/docs/routing/configuration
- next-intl static export / middleware olmadan: https://next-intl.dev/docs/routing/middleware
- MathLive matrix editor: https://mathlive.io/mathlive/matrix/
- MathLive mathfield API: https://mathlive.io/mathlive/api/
- math.js matrices: https://mathjs.org/docs/datatypes/matrices.html
- KaTeX API: https://katex.org/docs/api
- React Three Fiber: https://r3f.docs.pmnd.rs/getting-started/introduction
- Blender glTF/GLB: https://docs.blender.org/manual/en/dev/addons/scene_gltf2.html
- Pyodide Web Worker: https://pyodide.org/en/stable/usage/webworker.html
- Türkçe `toLocaleLowerCase`: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLocaleLowerCase

> **Son teknik karar:** Projeyi *önce Türkçe*, ilk günden **iki dilli içerik modeli**, statik **Next.js+TypeScript** uygulaması, **matematiksel AST + ayrı görselleştirme**, **Blender→GLB→Three.js**, **isteğe bağlı Pyodide**, **kayıtsız ve öğrenme takipsiz** mimariyle geliştirin. Kaynak kitap bölüm kataloğu §9 ve özgün eğitim gereksinimleri diğer bölümlerde değişmeden korunmuştur.


---

## 27. Sürüm 1.2 — AI ile Projeye Bağlı, Token Verimli Geliştirme Protokolü

**Geliştirici / Developed by:** **Kenan AY**. Uygulamanın Türkçe altbilgisinde `Geliştiren: Kenan AY`, İngilizce Hakkında bölümünde `Developed by Kenan AY` ifadesi kullanılacaktır. Repository metadata ve gelecekteki `apps/web/package.json` dosyasında `author: "Kenan AY"` tanımlanacaktır. Bu atıf *Thomas’ Calculus* kitabının yazarlarına ilişkin telif/künye bilgisinden ayrı tutulacaktır.

### 27.1 Tek kaynak ilkesi

- **Ana ürün ve müfredat planı:** `docs/MASTER_PLAN.md` — *bu belgenin repository içindeki adı*.
- **Bağlayıcı kısa agent talimatları:** `AGENTS.md` — 1–2 sayfalık kural özeti; tüm kitabı/kataloğu tekrar etmez.
- **Onaylı kararlar:** `docs/DECISIONS.md` (ADR kayıtları).
- **En son çalışma durumu:** `docs/PROJECT_STATUS.md` (azami 40 satır; sohbet yerine repo belleği).
- **İş sınırı:** `docs/TASK_TEMPLATE.md` ile adlandırılan tek görev kimliği.
- **İlgili uzmanlık:** `.agents/skills/<skill-name>/SKILL.md` — yalnız ihtiyaç halinde okunur.
- **Kontroller:** `scripts/policy_guard.py`, `scripts/quality_gate.sh`, `.githooks/`, `.github/workflows/quality.yml`.

**Kritik ayrım:** Her yeni kodlama mesajında uzun planı tekrar yapıştırmak gerekmez; aynı repo/workspace dosyalarına erişen AI aracı önce `AGENTS.md` ve mevcut görevi, sonra yalnız ilgili kaynağı okur. Repo erişimi olmayan bir sohbet oturumunun dosyaları kendiliğinden gördüğü varsayılmaz.

### 27.2 Talimat hiyerarşisi ve plan sadakati

1. Kullanıcının açık ve güncel isteği ile platformun güvenlik kuralları her zaman gözetilir.
2. Ürünün değişmez kararları `DECISIONS.md` üzerinden denetlenir.
3. `MASTER_PLAN.md` akademik kapsamın ve teknik tercihin referansıdır.
4. İş kartı hangi özelliğin, hangi kabul ölçütleriyle, hangi dosyalarda yapılacağını sınırlar.
5. Skill dosyası *nasıl yapılacağını* detaylandırır; kapsamı kendi kendine genişletmez.
6. Kapsam/mimari değişikliği için §28'deki Change Request olmadan plana yeni karar yazılmaz.

### 27.3 Rutin görev döngüsü

`İş kartı → kısa bağlam → ilgili kaynak bölümü → küçük değişiklik → test/golden doğrulama → kalite kapısı → kısa changelog/status → sonuç`.

Bir AI yalnız ekran çalışıyor diye görevi bitirmiş sayamaz; matematik, TR/EN eşitliği, erişilebilirlik ve gizlilik testleri bağlayıcıdır.

## 28. Değişiklik Yönetimi (Change Control)

| Değişiklik türü | Örnek | İzin |
|---|---|---|
| Plan içi | Mevcut bir matris hücresinin hatasını düzeltme | İlgili görev kapsamında uygulanır |
| Küçük uygulama tercihi | Aynı API'yi kullanan küçük performans iyileştirmesi | İş kartına gerekçe ve test yazılır |
| Kapsam/mimari | Kullanıcı kaydı, backend, analytics, yeni framework veya farklı müfredat | **Kenan AY onaylı CR + ADR + sürüm değişikliği** |
| Kritik güvenlik/doğruluk düzeltmesi | Yanlış türev veya kod yürütme açığı | En küçük güvenli düzeltme; sonra kayıt |

**Değişiklik kaydı alanları:** `CR-ID, Talep, Neden, Etkilenen plan/ADR, Kapsam, İlgili dosyalar, Alternatif, Risk, Test, Geri dönüş, Durum, Onaylayan`. Onaysız kapsam değişikliği yapılmaz.

## 29. Agent Skills (Görev Bazlı Uzmanlık Dosyaları)

| Skill | Görev | Bağlam yükleme tetikleyicisi |
|---|---|---|
| `lesson-authoring` | 15 katmanlı konu ve hikâye, özgün örnek, kitap §/sayfa, 4 seviye | Yeni konu / içerik üretimi |
| `math-verification` | Formül, ispat, numerik tolerans, golden test | Matematik motoru/ispat değiştirme |
| `interactive-simulation` | Matrix editor, grafik, etkileşim, hesap/görsel sözleşmesi | Simülasyon yazma |
| `bilingual-content` | tr-TR/en-US, Türkçe karakter, sayı girişi, iki dil içerik eşitliği | Çeviri/arama/locale |
| `blender-webgl` | Blender bpy, GLB, Three.js/R3F, WebGL fallback | 3B sahne |
| `polyglot-examples` | Python, C, C++, Rust, TypeScript ve gerekirse AI kütüphaneleri | Kod örneği/derleyici/WASM |

Skill dosyası Agent Skills YAML `name`, `description` alanlarına sahiptir. Kök `AGENTS.md` her görevin değişmez kurallarını içerir; uzmanlık belgeleri **gereksiz token tüketmemek için** isteğe bağlı yüklenir. Codex, Claude, Copilot gibi araçların otomatik okuma kuralları farklıdır; `CLAUDE.md` ve `.github/copilot-instructions.md` sadece kısa adaptörlerdir.

## 30. Negatif Talimatlar ve Otomatik Korumalar

**Yasaklanan mimari:** kullanıcı/öğrenci hesabı, Firebase/Supabase/Auth katmanı, öğrenme veritabanı, lokalde ilerleme depolama, analytics pixels, server-side run code, plansız paket güncellemesi, keyfi kod için `eval`/`Function`.

**Yasaklanan bilimsel davranış:** kitap dışı AI konusunu Thomas § diye gösterme; ispat varsayımı atlama; grafikten kesin kanıt çıkarma; PDF telifli metni kopyalama; floating-point örneğini kesin sonuç olarak sunma; dil değiştirilince formülü/semantiği bozma.

**Yasaklanan AI işleyişi:** her görevde PDF/ana planın tamamını okuma, çalışan kodu toptan yeniden yazma, plan dışı yeni özellik önerisini sessizce hayata geçirme, başarısız testleri kaldırma, çalıştırılmamış testleri başarılı raporlama, izinsiz commit/push/deploy.

**İlk kontroller** `scripts/policy_guard.py` ile temel dosya varlığı, Kenan AY künyesi, TR varsayılan kararı, Skill frontmatter, yasaklı belirli bağımlılık/API örüntüleri ve `tr.mdx`/`en.mdx` çiftlerini denetler. **Bu statik kontrol kapsamı sınırlıdır ve tam güvenlik ispatı değildir.**

**Hooks:** `.githooks/pre-commit` hızlı, `.githooks/pre-push` kapsamlı kalite kontrolü; `.github/workflows/quality.yml` GitHub CI denetimi; opsiyonel `.claude/settings.json` edit sonrası policy guard. Hooks varsayılan olarak etkin değildir: Git'te `git config core.hooksPath .githooks` yapılandırılır. AI platformlarındaki hook desteği farklıdır. Yerel hook atlanabildiği için CI kritik ikinci katmandır.

## 31. Düşük Token İle Geliştirme (Context Budget)

### 31.1 Normal kodlama isteğinde yalnız okunacaklar

1. `AGENTS.md` (**sabit**, kısa).
2. `docs/PROJECT_STATUS.md` (**değişen**, kısa).
3. Görev kartındaki tek `ID`, plan bölümü ve değiştirilebilecek dosyalar.
4. İhtiyaç duyulan 1–2 `SKILL.md` ve `docs/MASTER_PLAN.md` içinden yalnız ilgili `§`.
5. Hedef kaynak kodunun ilgili fonksiyon/test aralığı.

Daha geniş kitap bölümü, PDF, log veya tüm repo ancak gerçek bir belirsizlik zorunlu kıldığında açılır. Dosya erişimi yoksa kullanıcıdan yalnız ilgili küçük bölüm istenir; devam eden çalışmayı sohbet hafızasına bırakmak yerine `PROJECT_STATUS.md` güncellenir.

### 31.2 Kopyalanabilir minimum istem

> `MAT-001 işini uygula. AGENTS.md ve PROJECT_STATUS.md esas. PLAN_INDEX üzerinden yalnız gerekli plan bölümlerini ve interactive-simulation skill'ini oku. Kapsam dışı dosyaları değiştirme. Matematik, TR/EN, typecheck ve test kapılarını çalıştır. Sonuçları 6 satırda özetle.`

### 31.3 Kapanış ve sürdürülebilirlik

Her iş sonunda `PROJECT_STATUS.md` (en çok 40 satır) ve `CHANGELOG.md` güncellenir: `İş kimliği, durum, değiştirilmiş yollar, gerçekten koşulan test, bilinen risk, sıradaki görev`. Bu sayede sonraki yapay zekâ oturumunun bağlamı, uzun sohbet geçmişi yerine birkaç küçük dosyada bulunur.

## 32. Sürekli Kalite Kapıları (Quality Gates)

- **Q0 Scope:** İş ID, kapsam/kapsam dışı, kabul testleri; gereksiz dosya değişimi yok.
- **Q1 Matematik:** doğru formül, varsayımlar, negatif/sınır durumları, golden örnekler, tutarlı sayı toleransı.
- **Q2 Dil:** Türkçe ilk açılış; İngilizce birebir bölüm; İ/ı/ğ/ş/ö/ü; 1,5; Türkçe arama; sembol sabitliği.
- **Q3 Kod:** TS strict, typecheck, lint, unit test, build; yanlış sonucu doğru saymama.
- **Q4 Simülasyon:** aynı input state → formül/tablo/grafik/3B; reset, animasyon/erişilebilirlik fallback.
- **Q5 Gizlilik:** kullanıcı verisi ve öğrenme ilerleme kaydı yok; analytics yok; rastgele bağımlılık yok.
- **Q6 Kaynak/Atıf:** Thomas bölüm/sayfa gerçek; ek ayrı; `Geliştiren: Kenan AY` ürün künyesi.
- **Q7 Yayın:** statik export çalışıyor, secrets yok, bütün dosya yolları/dil rotaları mevcut.

**Test edilmemiş = kabul edilmemiş.** Başlangıçtaki doküman/kurallar paketi testleri, uygulamanın matematiksel ve web testlerinin çalıştırıldığı anlamına gelmez. Teknik bağlam `docs/QUALITY_GATES.md` dosyasında ayrıntılıdır.

## 33. İlk Uygulama Adımları ve Yönetim Dosya Ağacı

```text
calculus-lab/
├── AGENTS.md                       # Her AI isteğinin kısa bağlayıcı sözleşmesi
├── CLAUDE.md                       # Opsiyonel, AGENTS'a işaret eden adaptör
├── .agents/skills/                # İhtiyaç halinde açılan 6 uzmanlık SKILL.md
├── .claude/settings.json           # İsteğe bağlı Claude PostToolUse hook
├── .githooks/{pre-commit,pre-push} # Platform bağımsız Git kalite kapıları
├── .github/
│   ├── copilot-instructions.md
│   └── workflows/quality.yml
├── docs/
│   ├── MASTER_PLAN.md              # Bu belgenin eksiksiz kopyası
│   ├── PLAN_INDEX.md               # Yalnız ilgili bölüme yönlendirir
│   ├── PROJECT_STATUS.md           # Kısa handoff / tek aktif görev
│   ├── DECISIONS.md                # ADR, Kenan AY onaylı ürün kararları
│   ├── NEGATIVE_RULES.md           # Neleri asla yapmayacağız
│   ├── CHANGE_CONTROL.md           # Plandan sapma için değişiklik talebi
│   ├── TASK_TEMPLATE.md            # Her küçük görevin sınırı ve kabulü
│   ├── CONTEXT_POLICY.md           # Token verimliliği
│   ├── QUALITY_GATES.md            # Çalışan ürün testleri
│   ├── HOOKS_SETUP.md              # Hooks etkinleştirme ve sınırlamalar
│   ├── PROMPTS.md                  # Tek satırlık tekrar kullanılabilir istemler
│   └── CHANGELOG.md                # Sürüm ve karar geçmişi
└── scripts/{policy_guard.py,quality_gate.sh}
```

**İlk iş kartları:** `tasks/FND-001.md` (Türkçe varsayılan Next.js iskeleti) ve `tasks/MAT-001.md` (matris laboratuvarı).

**İlk teknik iş `FND-001`:** Statik Next.js iskeleti + `/` Türkçe + `/tr/...` ve `/en/...` iki ayrı üretilebilir rota + temel i18n sözlükleri + About/Footer `Kenan AY` + otomatik kalite komutları. Bunun ardından `MAT-001` matris atölyesine başlanır. Her aşamada ana plan katalog/simülasyon kapsamı korunur.
