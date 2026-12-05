'use client';

import React, { useState } from 'react';

type OptimizationLessonProps = Readonly<{
  locale: string;
}>;

export function OptimizationLesson({ locale }: OptimizationLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'procedure-and-box' | 'cylinder-and-fermat' | 'ai-and-traps'>(
    'procedure-and-box'
  );

  return (
    <section className="lesson-panel" aria-labelledby="optimization-lesson-heading">
      <div className="section-header">
        <h2 id="optimization-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Uygulamalı Optimizasyon'
            : '📚 15-Layer Pedagogy: Applied Optimization'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §4.6 (s. 264–276)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-opt-proc-box"
          aria-selected={activeTab === 'procedure-and-box'}
          aria-controls="panel-opt-proc-box"
          className={`tab-btn ${activeTab === 'procedure-and-box' ? 'active' : ''}`}
          onClick={() => setActiveTab('procedure-and-box')}
        >
          {isTr ? '1. Thomas 6-Adım & Kutu Problemi' : '1. Thomas 6-Step & Box Problem'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-opt-cyl-fermat"
          aria-selected={activeTab === 'cylinder-and-fermat'}
          aria-controls="panel-opt-cyl-fermat"
          className={`tab-btn ${activeTab === 'cylinder-and-fermat' ? 'active' : ''}`}
          onClick={() => setActiveTab('cylinder-and-fermat')}
        >
          {isTr ? '2. Silindir h=2r & Fermat İlkesi' : '2. Cylinder h=2r & Fermat Principle'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-opt-ai-traps"
          aria-selected={activeTab === 'ai-and-traps'}
          aria-controls="panel-opt-ai-traps"
          className={`tab-btn ${activeTab === 'ai-and-traps' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-and-traps')}
        >
          {isTr ? '3. Yapay Zekâ & Tuzaklar' : '3. AI Bridge & Misconceptions'}
        </button>
      </div>

      {/* Tab 1: Procedure and Box */}
      {activeTab === 'procedure-and-box' && (
        <div
          id="panel-opt-proc-box"
          role="tabpanel"
          aria-labelledby="tab-opt-proc-box"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 1: Intuitive Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 1 · SEZGİSEL KANCA' : 'LAYER 1 · INTUITIVE HOOK'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Sınırlı Kaynaklarla En İyiyi Başarmak: Kargo Kolisi Hacmi'
                : 'Achieving the Optimum with Constrained Resources: Box Packaging'}
            </h3>
            <p>
              {isTr
                ? 'Elinizde 24×24 cm boyutunda kare bir karton levha var. Köşelerinden kareler kesip kenarları yukarı katlayarak üstü açık bir kutu yapacaksınız. Köşelerden çok küçük bir parça (örneğin 0.5 cm) keserseniz kutu geniş ama çok sığ olur (hacim küçük). Çok büyük bir parça (örneğin 11 cm) keserseniz kutu çok derin ama tabanı daracık kalır (hacim yine küçük). Hangi kesim boyutu x kutunun içine en fazla eşyayı sığdırır?'
                : 'Suppose you have a 24x24 cm square cardboard sheet. Cutting square corners and folding up the flaps creates an open box. Cutting tiny corners yields a wide but shallow box (low volume). Cutting large corners leaves a tall box with a microscopic base (again low volume). Which exact cut dimension x maximizes the volume of cargo it can carry?'}
            </p>
          </div>

          {/* Layer 2: Core Procedure */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 2 · ÇEKİRDEK YÖNTEM' : 'LAYER 2 · CORE PROCEDURE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Thomas 6-Adımlı Uygulamalı Optimizasyon Prosedürü' : 'Thomas 6-Step Applied Optimization Procedure'}
            </h3>
            <div className="space-y-2 text-xs">
              <p><strong>1. Problemi Anla ve Şematize Et:</strong> Bilinenleri ve optimize edilecek hedef büyüklüğü belirle; geometrik bir şekil çiz.</p>
              <p><strong>2. Hedef Fonksiyonu Yaz:</strong> Maksimize veya minimize edilecek büyüklük için formül kur ($V = x \cdot y^2$).</p>
              <p><strong>3. Kısıt Denklemlerini Belirle:</strong> Değişkenler arasındaki geometrik/fiziksel kısıtları yaz ($y = L - 2x$).</p>
              <p><strong>4. Tek Değişkene İndirge:</strong> Kısıtı hedef denklemde yerine yazarak $Q = f(x)$ haline getir.</p>
              <p><strong>5. Tanım Aralığını (Domain) Belirle:</strong> Kenar uzunluklarının pozitif kaldığı fiziksel aralığı bul ($x \in (0, L/2)$).</p>
              <p><strong>6. Kritik Noktaları ve Sınırları Test Et:</strong> {"f'(x) = 0"} köklerini bul; {"f''(x)"} testiyle tepe/çukur olduğunu doğrula; sınır uçlarını kontrol et.</p>
            </div>
          </div>

          {/* Layer 3 & 4: Mathematical Formulation */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 3 & 4 · CEBİRSEL VE TÜREVSEL ÇÖZÜM' : 'LAYER 3 & 4 · ALGEBRAIC & DERIVATIVE SOLUTION'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Kare Levha Kutu Probleminin Analitik İspatı (L = 24 cm)' : 'Analytical Solution for the Square Box Problem (L = 24 cm)'}
            </h3>
            <div className="space-y-2 font-mono text-xs text-slate-200">
              <p>V(x) = x(L - 2x)² = x(24 - 2x)² = 4x³ - 96x² + 576x</p>
              <p>{"V'(x) = 12x² - 192x + 576 = 12(x² - 16x + 48) = 12(x - 4)(x - 12) = 0"}</p>
              <p>Kritik Kökler: x₁ = 4 cm (aralık içinde), x₂ = 12 cm (fiziksel sınır, V = 0)</p>
              <p>{"V''(x) = 24x - 192 ⟹ V''(4) = 24(4) - 192 = -96 < 0 (Aşağı Konkav ⟹ Kesin Yerel ve Mutlak Maksimum!)"}</p>
              <p className="text-emerald-400 font-bold">V_max = V(4) = 4 · (24 - 8)² = 4 · 256 = 1024 cm³</p>
            </div>
          </div>

          {/* Layer 5: General Formula */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 5 · GENEL TEOREM' : 'LAYER 5 · GENERAL THEOREM'}
            </span>
            <p>
              {isTr
                ? "Herhangi bir L kenarlı kare levha için türev kökü her zaman x* = L / 6'dır. Taban kenarı L - 2(L/6) = 2L/3 olur. Dolayısıyla maksimum hacimli açık kutuda taban kenarı daima kutu yüksekliğinin 4 katıdır (Taban = 4 · Yükseklik)."
                : 'For any square sheet of side L, the optimal cut is invariant: x* = L / 6. The resulting base length is 2L/3. Thus, for maximum volume, the base side is always exactly 4 times the box height (Base = 4 · Height).'}
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: Cylinder and Fermat */}
      {activeTab === 'cylinder-and-fermat' && (
        <div
          id="panel-opt-cyl-fermat"
          role="tabpanel"
          aria-labelledby="tab-opt-cyl-fermat"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 6: Cylindrical Can Theorem */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 6 · TİTİZ TEOREM İSPATI' : 'LAYER 6 · RIGOROUS THEOREM PROOF'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Teneke Kutu Teoremi: En Ekonomik Silindirde h = 2r' : 'Cylindrical Can Theorem: Economical Packaging has h = 2r'}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Sabit hacimli V bir silindirik kutunun toplam yüzey alanını (sac levha maliyetini) minimize etmek istiyoruz:'
                : 'To minimize the total surface area (sheet metal cost) of a cylindrical can of fixed volume V:'}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-slate-200">
              <p>Hacim Kısıtı: V = π r² h ⟹ h = V / (π r²)</p>
              <p>Yüzey Alanı: A(r) = 2π r² + 2π r h = 2π r² + 2V / r</p>
              <p>{"A'(r) = 4π r - 2V / r² = 0 ⟹ 4π r³ = 2V ⟹ r* = ∛(V / 2π)"}</p>
              <p>Yükseklik İkamesi: h* = V / (π (r*)²) = (2π (r*)³) / (π (r*)²) = 2 r*</p>
              <p className="text-emerald-400 font-bold">h* = 2 r* ⟹ Yükseklik = Taban Çapı! (Q.E.D.)</p>
            </div>
            <p className="mt-3 text-xs text-slate-400">
              {isTr
                ? 'A"(r) = 4π + 4V/r³ her zaman pozitif olduğundan bu oran küresel minimumu garanti eder. Süpermarketlerdeki konserve kutularının çoğunun yüksekliğinin çapına yakın olması bu kalkülüs prensibinin bir sonucudur.'
                : 'Since A"(r) = 4π + 4V/r³ > 0 everywhere, this establishes a strict global minimum. Soup cans in supermarkets approximate this height-to-diameter ratio.'}
            </p>
          </div>

          {/* Layer 7: Fermat Principle */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 7 & 8 · FİZİKSEL FERMAT İLKESİ & SNELL YASASI' : 'LAYER 7 & 8 · FERMAT PRINCIPLE & SNELL LAW'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Fermat En Az Zaman İlkesi ve Cankurtaran Problemi' : "Fermat's Principle of Least Time & Lifeguard Problem"}
            </h3>
            <p className="mb-2">
              {isTr
                ? 'Pierre de Fermat (1662): "Işık iki nokta arasında en kısa mesafeyi değil, en az zaman alan yolu izler." Aynı matematiksel problem sahilde koşan bir cankurtaran için de geçerlidir:'
                : 'Pierre de Fermat (1662): "Light travels between two points along the path that takes least time." The exact same calculus governs a lifeguard saving a swimmer:'}
            </p>
            <div className="space-y-1.5 font-mono text-xs text-slate-200">
              <p>T(x) = √(x² + y₁²) / v₁ + √((d - x)² + y₂²) / v₂</p>
              <p>{"T'(x) = [x / (v₁ √(x² + y₁²))] - [(d - x) / (v₂ √((d - x)² + y₂²))] = 0"}</p>
              <p>Geometrik Açılar: sin(θ₁) = x / d₁, sin(θ₂) = (d - x) / d₂</p>
              <p className="text-emerald-400 font-bold">sin(θ₁) / v₁ = sin(θ₂) / v₂ ⟹ Snell Kırılma Yasası!</p>
            </div>
            <p className="mt-3 text-xs text-slate-300">
              {isTr
                ? 'Cankurtaran karada daha hızlı koştuğu için (v₁ > v₂), doğrudan doğrusal bir çizgi yerine karada daha uzun mesafe katedip suya daha dik bir açıyla girmelidir.'
                : 'Because the runner is faster on sand (v₁ > v₂), the time-minimizing trajectory covers more distance on land and enters water at a steeper refractive angle.'}
            </p>
          </div>

          {/* Layer 9: Domain boundaries */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 9 · UÇ NOKTALAR VE FİZİKSEL SINIRLAR' : 'LAYER 9 · BOUNDARIES & REALISTIC CONSTRAINTS'}
            </span>
            <p>
              {isTr
                ? 'Uygulamalı problemlerde türev kökleri kadar tanım kümesi sınırları da hayatidir. x = 0 (hiç kesim yok) veya x = L/2 (karton tamamen kesildi) durumlarında hacim V = 0 olur. Minimum maliyet ya da maksimum alan her zaman fiziksel sınırların izin verdiği açık aralık (a, b) içinde yerel ekstremumla çakışır.'
                : 'In applied calculus, physical boundaries are as vital as derivative roots. At x = 0 (no cut) or x = L/2 (entire sheet cut away), volume collapses to 0. Optimal physical dimensions reside at the interior critical root.'}
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: AI and Traps */}
      {activeTab === 'ai-and-traps' && (
        <div
          id="panel-opt-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-opt-ai-traps"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 10: AI Bridge */}
          <div className="rounded-xl border border-sky-500/30 bg-sky-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 block mb-1">
              {isTr ? 'KATMAN 10 · YAPAY ZEKÂ KÖPRÜSÜ' : 'LAYER 10 · ARTIFICIAL INTELLIGENCE BRIDGE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Kademeli İniş (Projected Gradient Descent) ve Kısıtlı Hiperparametreler'
                : 'Projected Gradient Descent (PGD) & Constrained Hyperparameter Tuning'}
            </h3>
            <p>
              {isTr
                ? 'Derin öğrenmede milyarlarca parametreli ağırlık matrisleri eğitilirken f\'(w) = 0 analitik denklemi çözülemez. Bunun yerine yinelemeli kademeli iniş algoritması (SGD, Adam) kullanılır: w_{t+1} = w_t - α ∇L(w_t). Ağırlıkların bütçeyi aşmaması veya fiziksel sınırları çiğnememesi için kısıt bölgesine izdüşüm (Projected Gradient Descent - PGD) uygulanır. Thomas 4.6\'daki kutu ve teneke kutu problemleri, yapay zekâ kısıtlı optimizasyonunun en saf 1-boyutlu analojisidir.'
                : 'When training billion-parameter neural networks, analytical solutions f\'(w) = 0 are impossible. Numerical iterative optimizers (SGD, Adam) update weights iteratively: w_{t+1} = w_t - α ∇L(w_t). To satisfy constraints like weight ceilings or sparsity, Projected Gradient Descent (PGD) maps weights back into allowed bounds.'}
            </p>
          </div>

          {/* Layer 11: Common Traps */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 11 · TUZAKLAR & YANILGILAR' : 'LAYER 11 · MISCONCEPTIONS & TRAPS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Öğrencilerin En Çok Düştüğü 3 Kritik Hata' : '3 Critical Student Misconceptions'}
            </h3>
            <div className="space-y-3 text-xs">
              <div>
                <strong className="text-amber-300">{'Tuzak 1: "İkinci değişkeni yok etmeden hemen türev almak."'}</strong>
                <p>Hedef fonksiyon birden fazla değişken içeriyorsa (örneğin V = x·y·z veya A = 2πr² + 2πrh), kısıt denklemi kullanılmadan türev alınamaz. Önce tek değişkene indirgenmelidir.</p>
              </div>
              <div>
                <strong className="text-amber-300">{'Tuzak 2: "Bulunan her türev kökünü otomatik olarak maksimum/minimum sanmak."'}</strong>
                <p>{"f'(x) = 0 kökü bir maksimum, minimum ya da eyer/dönüm noktası olabilir. 2. türev testi (f'' < 0 ⟹ max, f'' > 0 ⟹ min) veya 1. türev işaret tablosu mutlaka yapılmalıdır."}</p>
              </div>
              <div>
                <strong className="text-amber-300">{'Tuzak 3: "Tanım aralığını (domain) unutmak."'}</strong>
                <p>{"Fiziksel uzunluklar negatif olamaz. L = 24 levhada x = 12 türev kökü gibi görünse de kutu tabanını 0 yapar. Fiziksel aralık (0, 12) içindeki kök x = 4'tür."}</p>
              </div>
            </div>
          </div>

          {/* Layer 12: Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 12 · KAVRAM DENETİMİ (QUIZ)' : 'LAYER 12 · CONCEPT CHECK (QUIZ)'}
            </span>
            <div className="space-y-4 text-xs">
              <div>
                <p className="font-semibold text-slate-200">
                  {isTr
                    ? 'Soru 1: 100 metrelik çit ile nehir kenarında 3 kenarlı bir dikdörtgen alan çevrilecektir. Neden kare yerine dikdörtgen (y = 2x) maksimum alan verir?'
                    : 'Question 1: Enclosing a 3-sided rectangle along a river with 100m fencing, why does a 2:1 rectangle (y = 2x) maximize area instead of a square?'}
                </p>
                <p className="text-slate-400 mt-1">
                  {isTr
                    ? 'Cevap: Nehir tarafına çit gerekmediği için kısıt 2x + y = 100 şeklindedir. İki dik kenarın (2x) toplam maliyeti taban kenarına (y) eşit olduğunda (2x = y = 50) kaynaklar en verimli dağılır; x = 25m ve y = 50m ile 1250 m² maksimum alan doğar.'
                    : 'Answer: Because the river needs no fence, the constraint is 2x + y = 100. Optimality occurs when total vertical fencing (2x = 50) balances single horizontal fencing (y = 50), yielding x = 25m, y = 50m, and max area 1250 m².'}
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-200">
                  {isTr
                    ? 'Soru 2: Sabit hacimli bir silindir kutuda neden en az sac levha h = 2r iken kullanılır?'
                    : 'Question 2: In a fixed-volume cylindrical can, why does h = 2r minimize total sheet metal surface area?'}
                </p>
                <p className="text-slate-400 mt-1">
                  {isTr
                    ? "Cevap: Alan fonksiyonunun türevi A'(r) = 4πr - 2V/r² = 0 eşitlendiğinde 4πr³ = 2V = 2(π r² h) elde edilir. π r² sadeleştiğinde doğrudan 2r = h bağıntısı kalır."
                    : "Answer: Setting A'(r) = 4πr - 2V/r² = 0 gives 4πr³ = 2V = 2(π r² h). Canceling π r² reveals 2r = h identically."}
                </p>
              </div>
            </div>
          </div>

          {/* Layer 14 & 15: Summary and Attribution */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 14 & 15 · ÖZET & ATIF' : 'LAYER 14 & 15 · SUMMARY & CITATION'}
            </span>
            <p className="mb-2">
              {isTr
                ? 'Uygulamalı optimizasyon, kalkülüsün sanayi, ekonomi ve yapay zekâdaki en pratik yansımasıdır. Fiziksel kısıtları matematiksel denklemlere dönüştürüp türevle sıfıra eşitlemek, doğanın en az enerji ve en yüksek verim prensibini ortaya çıkarır.'
                : 'Applied optimization stands as the most directly deployed branch of calculus across industry and machine learning, converting constraints into derivatives to unlock optimal equilibria.'}
            </p>
            <div className="text-xs text-slate-400 space-y-1">
              <p><strong>Kaynak Kitap:</strong> George B. Thomas Jr., Maurice D. Weir, Joel Hass. Thomas’ Calculus, 13th Edition, Chapter 4.6 “Applied Optimization”, pp. 264–276.</p>
              <p><strong>Geliştirici & Mimari:</strong> Kenan AY — Thomas’ Calculus Lab (2026).</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
