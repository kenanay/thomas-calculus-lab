'use client';

import React, { useState } from 'react';

type SigmaLessonProps = Readonly<{
  locale: string;
}>;

export function SigmaLesson({ locale }: SigmaLessonProps) {
  const isTr = locale === 'tr';
  const [activeTab, setActiveTab] = useState<'notation-and-rules' | 'closed-forms-and-limits' | 'ai-and-traps'>(
    'notation-and-rules'
  );

  // Quiz state
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  return (
    <section className="lesson-panel" aria-labelledby="sigma-lesson-heading">
      <div className="section-header">
        <h2 id="sigma-lesson-heading" className="section-title">
          {isTr
            ? '📚 15 Katmanlı Pedagojik Ders: Sigma Gösterimi ve Riemann Limitleri'
            : '📚 15-Layer Pedagogy: Sigma Notation & Limits of Finite Sums'}
        </h2>
        <span className="source-tag">{"Thomas' Calculus 13e §5.2 (s. 309–316)"}</span>
      </div>

      {/* Tab Navigation */}
      <div className="tab-bar" role="tablist" aria-label={isTr ? 'Ders sekmeleri' : 'Lesson tabs'}>
        <button
          type="button"
          role="tab"
          id="tab-sigma-notation-rules"
          aria-selected={activeTab === 'notation-and-rules'}
          aria-controls="panel-sigma-notation-rules"
          className={`tab-btn ${activeTab === 'notation-and-rules' ? 'active' : ''}`}
          onClick={() => setActiveTab('notation-and-rules')}
        >
          {isTr ? '1. Sigma Notasyonu & Cebirsel Kurallar' : '1. Sigma Notation & Algebra Rules'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-sigma-closed-limits"
          aria-selected={activeTab === 'closed-forms-and-limits'}
          aria-controls="panel-sigma-closed-limits"
          className={`tab-btn ${activeTab === 'closed-forms-and-limits' ? 'active' : ''}`}
          onClick={() => setActiveTab('closed-forms-and-limits')}
        >
          {isTr ? '2. Kapalı Formüller & Riemann Limiti' : '2. Closed Forms & Riemann Limits'}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-sigma-ai-traps"
          aria-selected={activeTab === 'ai-and-traps'}
          aria-controls="panel-sigma-ai-traps"
          className={`tab-btn ${activeTab === 'ai-and-traps' ? 'active' : ''}`}
          onClick={() => setActiveTab('ai-and-traps')}
        >
          {isTr ? '3. Yapay Zekâ & Sık Yapılan Hatalar' : '3. AI Bridges & Common Pitfalls'}
        </button>
      </div>

      {/* TAB 1: Sigma Notation and Algebra Rules */}
      {activeTab === 'notation-and-rules' && (
        <div
          id="panel-sigma-notation-rules"
          role="tabpanel"
          aria-labelledby="tab-sigma-notation-rules"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 1: Intuitive Hook */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 1 · SEZGİSEL KANCA' : 'LAYER 1 · INTUITIVE HOOK'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr
                ? 'Milyarlarca Terimi Tek Bir Harfe Sığdırmak: Σ’nın Gücü'
                : 'Compressing Billions of Terms into One Symbol: The Power of Σ'}
            </h3>
            <p>
              {isTr
                ? 'Bir önceki konuda 4 dilimlik bir parabol alanını elle toplamak kolaydı: 0.25 × (1 + 0.9375 + 0.75 + 0.4375). Peki ya daha yüksek doğruluk için n = 1.000 veya n = 1.000.000 dilim kullanmak istersek? Hepsini tek tek kağıda yazmak ömürleri aşar. Matematikçiler bu sonsuz terim selini kontrol altına almak için Yunan alfabesinin büyük Sigma (Σ) harfini bir toplama makinesi olarak görevlendirmiştir. Sigma sadece kısaltma değil; cebirsel kuralları olan tam teşekküllü bir işlem operatörüdür.'
                : 'In Section 5.1, summing 4 rectangle areas was simple arithmetic. But what if precision demands n = 1,000 or n = 1,000,000 rectangles? Writing every term individually is physically impossible. Mathematicians adopted the Greek capital letter Sigma (Σ) as a compact, algebraic summation machine. Sigma is not mere shorthand: it obeys strict algebraic linearity rules that unlock analytical limits.'}
            </p>
          </div>

          {/* Layer 2: Mathematical Definition */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 2 · MATEMATİKSEL TANIM' : 'LAYER 2 · FORMAL DEFINITION'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Sigma Gösteriminin Anatomisi' : 'Anatomy of Sigma Notation'}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 font-mono text-xs text-amber-200">
              {"\\sum_{k=1}^n a_k = a_1 + a_2 + a_3 + \\cdots + a_{n-1} + a_n"}
            </div>
            <p className="mt-2 text-xs">
              {isTr
                ? 'Burada k toplama indeksi (kukla indeks / dummy variable), 1 toplamanın alt sınırı, n ise üst sınırıdır. a_k terimi, k indeksine bağlı matematiksel formülü temsil eder.'
                : 'Here k is the index of summation (a dummy index), 1 is the lower limit, n is the upper limit, and a_k represents the formula generating each term.'}
            </p>
          </div>

          {/* Layer 3: Dummy Variable Invariance */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 3 · KUKLA İNDEKS VE SINIR KAYDIRMA' : 'LAYER 3 · DUMMY VARIABLE & INDEX SHIFTING'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'İndeks Harfinin Önemsizliği ve Sınır Dönüşümü' : 'Invariance of Dummy Index & Shifting Bounds'}
            </h3>
            <p>
              {isTr
                ? 'İndeks harfi k, i veya j olabilir; toplamın nihai sayısal değerini etkilemez: ∑_{k=1}^n k = ∑_{i=1}^n i. Ancak indeks sınırlarını kaydırmak formülü değiştirir: Örneğin j = k - 1 dönüşümü yapılırsa ∑_{k=1}^n a_k = ∑_{j=0}^{n-1} a_{j+1} olur.'
                : 'The summation index is a dummy variable: using k, i, or j yields identical numeric sums. Shifting index boundaries requires offsetting terms: substituting j = k - 1 converts ∑_{k=1}^n a_k into ∑_{j=0}^{n-1} a_{j+1}.'}
            </p>
          </div>

          {/* Layer 4: Gauss Sum Proof */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 4 · GAUSS İSPATI: İLK n TAMSAYI TOPLAMI' : 'LAYER 4 · GAUSS PAIRING PROOF: SUM OF INTEGERS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"\\sum_{k=1}^n k = \\frac{n(n+1)}{2}"}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 text-xs space-y-2 font-mono">
              <p>{"S = 1   +   2   +   3   + ... + (n-1) + n"}</p>
              <p>{"S = n   + (n-1) + (n-2) + ... +   2   + 1"}</p>
              <p className="border-t border-slate-700 pt-1 text-emerald-300">
                {"2S = (n+1) + (n+1) + (n+1) + ... + (n+1)  [n adet terim] = n(n+1)"}
              </p>
              <p className="text-amber-300">{"\\implies S = \\frac{n(n+1)}{2}"}</p>
            </div>
          </div>

          {/* Layer 5: Algebra Rules */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 5 · CEBİRSEL DOĞRUSALLIK KURALLARI' : 'LAYER 5 · ALGEBRA RULES FOR FINITE SUMS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Thomas Teorem 1: Toplamın 3 Temel Kuralı' : 'Thomas Theorem 1: 3 Basic Rules of Summation'}
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong className="text-slate-200">1. Sabit Çarpan Kuralı:</strong>{" "}
                {"\\sum_{k=1}^n c a_k = c \\sum_{k=1}^n a_k"} (Ortak çarpan parantezine alma).
              </li>
              <li>
                <strong className="text-slate-200">2. Toplam ve Fark Kuralı:</strong>{" "}
                {"\\sum_{k=1}^n (a_k \\pm b_k) = \\sum_{k=1}^n a_k \\pm \\sum_{k=1}^n b_k"} (Terim terim toplama).
              </li>
              <li>
                <strong className="text-slate-200">3. Sabit Değer Toplamı:</strong>{" "}
                {"\\sum_{k=1}^n c = c + c + \\cdots + c = n \\cdot c"} (k içermeyen sabit terim n defa tekrarlanır).
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB 2: Closed Forms and Riemann Limits */}
      {activeTab === 'closed-forms-and-limits' && (
        <div
          id="panel-sigma-closed-limits"
          role="tabpanel"
          aria-labelledby="tab-sigma-closed-limits"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 6: Sum of Squares Proof */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 6 · KARELER TOPLAMI KAPALI FORMÜLÜ' : 'LAYER 6 · SUM OF SQUARES CLOSED FORM'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}"}
            </h3>
            <p className="text-xs">
              {isTr
                ? "Teleskopik küp farkı (k+1)³ - k³ = 3k² + 3k + 1 üzerinden k=1'den n'e kadar toplanırsa sol taraftaki tüm ara terimler birbirini götürür: (n+1)³ - 1 = 3 ∑ k² + 3 ∑ k + n. Buradan ∑ k² yalnız bırakıldığında n(n+1)(2n+1)/6 formülü kesin olarak ispatlanır."
                : "Telescoping the cubic identity (k+1)³ - k³ = 3k² + 3k + 1 from k=1 to n cancels all intermediate terms: (n+1)³ - 1 = 3 ∑ k² + 3 ∑ k + n. Solving for ∑ k² yields n(n+1)(2n+1)/6."}
            </p>
          </div>

          {/* Layer 7: Sum of Cubes & Nicomachus */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 7 · KÜPLER TOPLAMI & NICOMACHUS TEOREMİ' : 'LAYER 7 · SUM OF CUBES & NICOMACHUS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"\\sum_{k=1}^n k^3 = \\left[\\frac{n(n+1)}{2}\\right]^2 = \\left(\\sum_{k=1}^n k\\right)^2"}
            </h3>
            <p className="text-xs">
              {isTr
                ? 'İlk n küpün toplamı, ilk n sayının toplamının tam karesine eşittir: 1³ + 2³ + 3³ + 4³ = 1 + 8 + 27 + 64 = 100 = (1 + 2 + 3 + 4)² = 10².'
                : 'The sum of the first n cubes equals the square of the sum of the first n integers: 1³ + 2³ + 3³ + 4³ = 100 = (1 + 2 + 3 + 4)² = 10².'}
            </p>
          </div>

          {/* Layer 8: From Riemann Rectangles to Sigma */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 8 · DİKDÖRTGENDEN SİGMA FORMÜLÜNE' : 'LAYER 8 · FROM RECTANGLES TO SIGMA ALGEBRA'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Eşit Bölüntüde Alan Toplamının Cebirsel Kurulumu' : 'Constructing Finite Sums via Partitions'}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 text-xs font-mono space-y-1">
              <p>{"\\Delta x = \\frac{b - a}{n}, \\quad x_k = a + k \\Delta x"}</p>
              <p className="text-sky-300">{"R_n = \\sum_{k=1}^n f(x_k) \\Delta x"}</p>
            </div>
          </div>

          {/* Layer 9: Thomas Canonical Parabola Example (s. 313) */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 9 · THOMAS KANONİK PARABOL ÖRNEĞİ (s. 313)' : 'LAYER 9 · THOMAS CANONICAL PARABOLA (p. 313)'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"f(x) = x^2, \\quad [0, 1] \\implies R_n = \\frac{1}{3} + \\frac{1}{2n} + \\frac{1}{6n^2}"}
            </h3>
            <div className="rounded-lg bg-slate-950/70 p-3.5 border border-slate-800 text-xs font-mono space-y-2">
              <p>{"\\Delta x = \\frac{1}{n}, \\quad x_k = \\frac{k}{n}"}</p>
              <p>{"R_n = \\sum_{k=1}^n \\left(\\frac{k}{n}\\right)^2 \\frac{1}{n} = \\frac{1}{n^3} \\sum_{k=1}^n k^2"}</p>
              <p>{"R_n = \\frac{1}{n^3} \\frac{n(n+1)(2n+1)}{6} = \\frac{2n^3 + 3n^2 + n}{6n^3}"}</p>
              <p className="text-amber-300">{"R_n = \\frac{1}{3} + \\frac{1}{2n} + \\frac{1}{6n^2}"}</p>
            </div>
          </div>

          {/* Layer 10: Limit as n -> infinity */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 10 · SONSUZDAKİ LİMİT VE KESİN ALAN' : 'LAYER 10 · LIMIT AT INFINITY & EXACT AREA'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {"\\lim_{n \\to \\infty} R_n = \\lim_{n \\to \\infty} \\left(\\frac{1}{3} + \\frac{1}{2n} + \\frac{1}{6n^2}\\right) = \\frac{1}{3}"}
            </h3>
            <p className="text-xs">
              {isTr
                ? 'n sonsuza giderken 1/(2n) ve 1/(6n²) terimleri sıfıra yaklaşır. Geriye kalan 1/3, y = x² eğrisinin x = 0 ile x = 1 arasında kalan bölgesinin kusursuz analitik alanıdır.'
                : 'As n marches to infinity, 1/(2n) and 1/(6n²) evaporate to zero. The remaining 1/3 is the exact, uncompromised analytical area beneath y = x² on [0, 1].'}
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: AI Bridge and Pitfalls */}
      {activeTab === 'ai-and-traps' && (
        <div
          id="panel-sigma-ai-traps"
          role="tabpanel"
          aria-labelledby="tab-sigma-ai-traps"
          className="space-y-6 text-sm text-slate-300 leading-relaxed"
        >
          {/* Layer 11: AI and Hardware Bridge */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 block mb-1">
              {isTr ? 'KATMAN 11 · YAPAY ZEKÂ & DONANIM KÖPRÜSÜ' : 'LAYER 11 · AI & HARDWARE BRIDGE'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'GPU Paralel Ağaç İndirgemesi & Kahan Toplaması' : 'GPU Parallel Tree Reduction & Kahan Sums'}
            </h3>
            <p className="text-xs">
              {isTr
                ? "Milyarlarca parametreli sinir ağlarında (ör. LLM'ler) gradyan ve kayıp fonksiyonu toplamları GPU'da tek tek sıralı döngüyle toplanamaz; O(log n) adımlı binary tree reduction ile toplanır. Ancak IEEE 754 float32 aritmetiğinde küçük sayılar büyük toplama eklenirken basamak kayıpları oluşur. Kahan Telafi Algoritması, kayıp basamakları telafi değişkeni c ile korur."
                : "Modern tensor runtimes perform vector reductions on GPU warps using O(log n) tree architectures. Because float32 addition is non-associative, small gradient contributions risk truncation. Kahan Summation maintains a running error compensation buffer to guarantee gradient accuracy."}
            </p>
          </div>

          {/* Layer 12: Common Student Traps */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-400 block mb-1">
              {isTr ? 'KATMAN 12 · SIK YAPILAN ÖĞRENCİ HATALARI' : 'LAYER 12 · COMMON MISCONCEPTIONS'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Dikkat Edilmesi Gereken 3 Kritik Tuzak' : '3 Critical Traps to Avoid'}
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-xs">
              <li>
                <strong className="text-rose-300">Tuzak 1: Sabit Toplamında n ile Çarpmayı Unutmak:</strong>{" "}
                {"\\sum_{k=1}^n c = n \\cdot c"}. Öğrenciler sıklıkla sadece c yazar; oysa terim n defa toplanır.
              </li>
              <li>
                <strong className="text-rose-300">Tuzak 2: Çarpımı Toplamlara Dağıtma Hatası:</strong>{" "}
                {"\\sum (a_k \\cdot b_k) \\neq (\\sum a_k) \\cdot (\\sum b_k)"}. Sigma sadece toplama ve farka dağılır, çarpıma ASLA dağılmaz!
              </li>
              <li>
                <strong className="text-rose-300">Tuzak 3: 1/n³ Çarpanını İçeride Unutmak:</strong>{" "}
                Riemann toplamlarında 1/n³ ortak çarpanı k indeksine bağlı olmadığı için Sigma dışına alınmalıdır: ∑ (k²/n³) = (1/n³) ∑ k².
              </li>
            </ul>
          </div>

          {/* Layer 13: Interactive Quiz */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1">
              {isTr ? 'KATMAN 13 · ETKİLEŞİMLİ PEKİŞTİRME SORUSU' : 'LAYER 13 · INTERACTIVE CHECKPOINT'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Kendinizi Sınayın: ∑ (4k - 3)' : 'Self-Test: Evaluate ∑ (4k - 3)'}
            </h3>
            <p className="text-xs mb-3">
              {isTr
                ? 'k = 1’den n = 5’e kadar ∑ (4k - 3) ifadesinin değeri kaçtır?'
                : 'What is the exact value of ∑ (4k - 3) from k = 1 to n = 5?'}
            </p>

            <div className="space-y-2">
              {[
                { id: 0, text: '45', correct: true },
                { id: 1, text: '60', correct: false },
                { id: 2, text: '35', correct: false },
                { id: 3, text: '57', correct: false },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-mono transition-colors ${
                    selectedQuizAnswer === opt.id
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                  onClick={() => {
                    setSelectedQuizAnswer(opt.id);
                    setQuizSubmitted(true);
                  }}
                >
                  {opt.text}
                </button>
              ))}
            </div>

            {quizSubmitted && (
              <div className="mt-3 p-3 rounded-lg bg-slate-950/80 text-xs">
                {selectedQuizAnswer === 0 ? (
                  <span className="text-emerald-400 font-bold">
                    {isTr
                      ? '✓ Doğru! 4 ∑ k - ∑ 3 = 4(5·6/2) - 5(3) = 4(15) - 15 = 60 - 15 = 45.'
                      : '✓ Correct! 4 ∑ k - ∑ 3 = 4(5·6/2) - 5(3) = 60 - 15 = 45.'}
                  </span>
                ) : (
                  <span className="text-rose-400">
                    {isTr
                      ? '✗ Yanlış. Formülü uygulayın: 4(n(n+1)/2) - 3n = 4(15) - 15 = 45.'
                      : '✗ Incorrect. Apply rules: 4(n(n+1)/2) - 3n = 4(15) - 15 = 45.'}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Layer 14: Forward Connection */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400 block mb-1">
              {isTr ? 'KATMAN 14 · GELECEK KONU KÖPRÜSÜ' : 'LAYER 14 · FORWARD CONNECTION'}
            </span>
            <h3 className="text-base font-bold text-slate-100 mb-2">
              {isTr ? 'Sıradaki Adım: §5.3 Belirli İntegral (The Definite Integral)' : 'Next Step: §5.3 The Definite Integral'}
            </h3>
            <p className="text-xs">
              {isTr
                ? 'Burada sadece pozitif paraboller için incelediğimiz lim R_n limiti, Bernhard Riemann tarafından keyfi fonksiyonlara ve işaretli alanlara genelleştirilecektir: ∫_a^b f(x) dx integral sembolü (uzatılmış S harfi), buradaki Sigma (∑) toplamının sürekli limitinden başka bir şey değildir.'
                : 'The discrete limit lim R_n studied here for parabolas will be generalized by Bernhard Riemann to arbitrary continuous functions with signed areas: the integral symbol ∫_a^b f(x) dx (an elongated S) is directly born from this discrete Sigma (∑) limit.'}
            </p>
          </div>

          {/* Layer 15: Developer Attribution & License */}
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
              {isTr ? 'KATMAN 15 · GELİŞTİRİCİ VE ATIF' : 'LAYER 15 · DEVELOPER & ATTRIBUTION'}
            </span>
            <p className="text-xs text-slate-400">
              {isTr
                ? "Geliştirici: Kenan AY · Thomas' Calculus 13e Bölüm 5.2 (s. 309–316) referans alınarak bağımsız açık öğrenme laboratuvarı olarak üretilmiştir. Kullanıcı verisi tutulmaz, tüm durum sayfa belleğinde yaşar."
                : "Developer: Kenan AY · Engineered as an independent open educational laboratory referencing Thomas' Calculus 13e Chapter 5.2 (pp. 309–316). Operates strictly in page memory without cookies or tracking."}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
