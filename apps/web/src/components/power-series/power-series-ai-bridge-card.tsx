'use client';

import React from 'react';
import type { PowerSeriesSimulationResult } from '@calculus/math-core';

interface PowerSeriesAiBridgeCardProps {
  locale: 'tr' | 'en';
  result: PowerSeriesSimulationResult;
}

export function PowerSeriesAiBridgeCard({
  locale,
  result,
}: PowerSeriesAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const radiusText =
    result.radiusR === 'infinity' ? '∞' : result.radiusR.toFixed(2);

  return (
    <aside
      className="bg-gradient-to-br from-indigo-950/90 via-slate-900 to-emerald-950/80 border border-indigo-500/40 rounded-xl p-6 shadow-xl my-6 text-slate-100"
      aria-labelledby="power-series-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">
          {isTr
            ? 'KÖPRÜ · YAPAY ZEKÂ VE YEREL FONKSİYON TEMSİLLERİ'
            : 'BRIDGE · AI & LOCAL FUNCTION REPRESENTATIONS'}
        </span>
        <span className="text-xs font-mono text-emerald-300">
          |x - a| &lt; R ⟹ P_N(x) → f(x), &nbsp; P&apos;_N(x) → f&apos;(x)
        </span>
      </div>

      <h3
        id="power-series-ai-bridge-title"
        className="text-lg md:text-xl font-bold text-white mb-2"
      >
        {isTr
          ? 'Yerel Fonksiyon Temsilleri (Local Function Representations), Polinom Aktivasyon Çekirdekleri ve Yakınsama Yarıçapı Dışında OOD Çöküşü'
          : 'Local Function Representations, Polynomial Activation Kernels & Out-of-Distribution Blow-Up Outside R'}
      </h3>

      <p className="text-sm text-slate-300 leading-relaxed mb-4">
        {isTr ? (
          <>
            Thomas’ Calculus 10.7’deki{' '}
            <strong>Kuvvet Serileri Yakınsama Teoremi (Teorem 18)</strong> ile{' '}
            <strong>Terim Terim Türev ve İntegrasyon Teoremleri (Teorem 21 &amp; 22)</strong>,
            modern yapay zekâ ve şifreli çıkarım sistemlerinde (Homomorphic Encryption / MPC,
            GPU LUT çekirdekleri ve örtük derin ağlarda{' '}
            <code className="text-emerald-300">(I - W)⁻¹ = ∑ Wⁿ</code> Neumann serisi)
            kullanılan <strong>yerel fonksiyon temsillerinin</strong> matematiksel sınırını çizer.
          </>
        ) : (
          <>
            The <strong>Convergence Theorem for Power Series (Theorem 18)</strong> and{' '}
            <strong>Term-by-Term Differentiation &amp; Integration Theorems (Theorems 21 &amp; 22)</strong>{' '}
            in Thomas’ Calculus 10.7 define the exact mathematical boundary of{' '}
            <strong>local function representations</strong> in privacy-preserving AI
            (Homomorphic Encryption / MPC polynomial activations, GPU transcendental kernels, and
            Neumann matrix series <code className="text-emerald-300">(I - W)⁻¹ = ∑ Wⁿ</code>).
          </>
        )}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '1. Teorem 18: Yakınsama Yarıçapı ve OOD Ekstrapolasyonu'
              : '1. Theorem 18: Radius R & OOD Extrapolation'}
          </div>
          <div className="font-mono text-emerald-300 mb-1">
            |x - a| &lt; R (İç Bölge) vs |x - a| &gt; R (Çöküş)
          </div>
          <p className="text-slate-400">
            {isTr
              ? 'Polinom aktivasyon yaklaşımları (σ(x), GELU, ln(1+x)) yalnızca |x - a| < R eğitim/yakınsama yarıçapı içinde gerçeğe yaklaşır. Girdi |x - a| > R dışına taşarsa (Out-of-Distribution), derece N artırıldıkça hata azalmaz; aksine üstel olarak patlar!'
              : 'Polynomial activation approximations (σ(x), GELU, ln(1+x)) converge only inside |x - a| < R. If an input drifts outside |x - a| > R (Out-of-Distribution), increasing degree N causes exponential blow-up instead of higher accuracy!'}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '2. Teorem 21 & 22: Geri Yayılımda Terim Terim Gradyan'
              : '2. Theorems 21 & 22: Term-by-Term Backprop Gradients'}
          </div>
          <div className="font-mono text-amber-300 mb-1">
            R(f) = R(f&apos;) = R(∫f) = {radiusText}
          </div>
          <p className="text-slate-400">
            {isTr
              ? "Teorem 21 ve 22, bir kuvvet serisinin terim terim türevinin (f'(x) = ∑ n c_n (x-a)^(n-1)) ve integralinin açık aralık (a-R, a+R) içinde tam olarak aynı R yarıçapıyla yakınsadığını garanti eder. Böylece ileri geçiş polinomunun türevi geri yayılımda güvenle kullanılır."
              : "Theorems 21 and 22 guarantee that term-by-term differentiation (f'(x) = ∑ n c_n (x-a)^(n-1)) and integration preserve the exact same radius R on (a-R, a+R), making autodiff through local polynomial kernels mathematically sound."}
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-700/70 rounded-lg p-3.5">
          <div className="font-semibold text-indigo-300 mb-1">
            {isTr
              ? '3. Canlı Stüdyo Yerel Temsil Özeti'
              : '3. Live Studio Local Representation Diagnostic'}
          </div>
          <div className="font-mono text-cyan-300 mb-1">
            x = {result.xValue.toFixed(2)}, N = {result.degreeN} ⟹ P_N(x) ={' '}
            {result.partialSumAtN.toFixed(4)}
          </div>
          <p className="text-slate-400">
            {result.exactFx !== null ? (
              isTr ? (
                <>
                  Seçilen <code className="text-emerald-300">x = {result.xValue.toFixed(2)}</code>{' '}
                  noktası <code className="text-emerald-300">I = {result.intervalNotation}</code>{' '}
                  yakınsama kümesindedir: gerçek değer{' '}
                  <code className="text-emerald-300">f(x) = {result.exactFx.toFixed(4)}</code> ve
                  kesme hatası{' '}
                  <code className="text-emerald-300">
                    |f - P_N| = {(result.truncationErrorAtN ?? 0).toFixed(4)}
                  </code>
                  .
                </>
              ) : (
                <>
                  Selected <code className="text-emerald-300">x = {result.xValue.toFixed(2)}</code>{' '}
                  lies inside <code className="text-emerald-300">I = {result.intervalNotation}</code>:
                  exact <code className="text-emerald-300">f(x) = {result.exactFx.toFixed(4)}</code>{' '}
                  with truncation error{' '}
                  <code className="text-emerald-300">
                    |f - P_N| = {(result.truncationErrorAtN ?? 0).toFixed(4)}
                  </code>
                  .
                </>
              )
            ) : isTr ? (
              <>
                Seçilen <code className="text-rose-300">x = {result.xValue.toFixed(2)}</code>{' '}
                noktası <code className="text-rose-300">I = {result.intervalNotation}</code>{' '}
                yakınsama aralığının DIŞINDADIR (|x - a| = {result.distanceFromCenter.toFixed(2)}):
                seri burada ıraksar ve yerel polinom temsili çöker!
              </>
            ) : (
              <>
                Selected <code className="text-rose-300">x = {result.xValue.toFixed(2)}</code> lies
                OUTSIDE <code className="text-rose-300">I = {result.intervalNotation}</code> (|x -
                a| = {result.distanceFromCenter.toFixed(2)}): the power series diverges here and
                local polynomial extrapolation collapses!
              </>
            )}
          </p>
        </div>
      </div>
    </aside>
  );
}

