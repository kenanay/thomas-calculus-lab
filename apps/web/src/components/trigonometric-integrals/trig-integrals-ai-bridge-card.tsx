'use client';

import React, { useState } from 'react';

interface TrigIntegralsAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function TrigIntegralsAiBridgeCard({ locale }: TrigIntegralsAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [mode1, setMode1] = useState<number>(3);
  const [mode2, setMode2] = useState<number>(2);
  const [cutoffModes, setCutoffModes] = useState<number>(12);
  const [meshResolution, setMeshResolution] = useState<number>(128);

  const isOrthogonal = mode1 !== mode2;
  const innerProductValue = isOrthogonal ? 0 : Math.PI;

  // Spatial ConvNet parameter complexity depends on grid resolution N x N
  const spatialConvParams = meshResolution * meshResolution * 4; // 4 channels
  // FNO spectral layer parameter complexity depends only on cutoff modes K x K
  const fnoSpectralParams = cutoffModes * cutoffModes * 4 * 2; // complex numbers (real + imag)

  const compressionRatio = spatialConvParams / Math.max(1, fnoSpectralParams);

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="trig-integrals-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & SPEKTRAL OPERATÖR KÖPRÜSÜ'
              : 'AI & SPECTRAL OPERATOR BRIDGE'}
          </span>
          <h2 id="trig-integrals-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Fourier Neural Operators (FNO) ve Trigonometrik İntegral Ortogonalliği'
              : 'Fourier Neural Operators (FNO) & Trigonometric Integral Orthogonality'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Kısmi diferansiyel denklemleri (Navier-Stokes akışkanlar mekaniği, dalga yayılımı) çözmek için geliştirilen Fourier Neural Operators (Li vd., ICLR 2021), uzamsal konvolüsyonlar yerine trigonometrik baz fonksiyonları kullanır. Thomas 8.3’te incelenen trigonometrik integrallerin ortogonallik ilkesi (∫₋ₚᵢᵖⁱ cos(kx)cos(mx) dx = π δₖₘ), frekans domenindeki modların birbirine karışmadan bağımsız nöral ağırlıklarla filtrelenmesini garanti eder.'
              : 'Developed to solve partial differential equations (Navier-Stokes fluid mechanics, seismic wave propagation), Fourier Neural Operators (Li et al., ICLR 2021) replace costly spatial convolutions with trigonometric basis projections. The orthogonality principle studied in Thomas 8.3 (∫₋ₚᵢᵖⁱ cos(kx)cos(mx) dx = π δₖₘ) mathematically guarantees that frequency modes decouple without interference, allowing mesh-independent zero-shot super-resolution.'}
          </p>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Birinci Dalga Frekansı (k₁):' : 'First Wave Mode (k₁):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-xs">{mode1} {isTr ? 'Mod' : 'Mode'}</span>
          </div>
          <input
            id="fno-mode-1-slider"
            type="range"
            min={1}
            max={8}
            step={1}
            value={mode1}
            onChange={(e) => setMode1(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Birinci dalga modu k1' : 'First wave mode k1'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'İkinci Dalga Frekansı (k₂):' : 'Second Wave Mode (k₂):'}
            </span>
            <span className="font-mono text-purple-300 font-bold text-xs">{mode2} {isTr ? 'Mod' : 'Mode'}</span>
          </div>
          <input
            id="fno-mode-2-slider"
            type="range"
            min={1}
            max={8}
            step={1}
            value={mode2}
            onChange={(e) => setMode2(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'İkinci dalga modu k2' : 'Second wave mode k2'}
            className="w-full accent-purple-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Spektral Kesme Sınırı (K_max):' : 'Spectral Cutoff (K_max):'}
            </span>
            <span className="font-mono text-amber-300 font-bold text-xs">{cutoffModes} {isTr ? 'Mod' : 'Modes'}</span>
          </div>
          <input
            id="fno-cutoff-slider"
            type="range"
            min={4}
            max={24}
            step={2}
            value={cutoffModes}
            onChange={(e) => setCutoffModes(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Spektral kesme modu sınırı' : 'Spectral cutoff mode'}
            className="w-full accent-amber-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Fiziksel Izgara Çözünürlüğü (N):' : 'Physical Grid Resolution (N):'}
            </span>
            <span className="font-mono text-emerald-300 font-bold text-xs">{meshResolution}×{meshResolution}</span>
          </div>
          <input
            id="fno-mesh-slider"
            type="range"
            min={64}
            max={512}
            step={64}
            value={meshResolution}
            onChange={(e) => setMeshResolution(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Izgara çözünürlüğü N' : 'Grid resolution N'}
            className="w-full accent-emerald-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      {/* Real-time Orthogonality & Efficiency Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'TRİGONOMETRİK İÇ ÇARPIM İNTEGRALİ' : 'TRIGONOMETRIC INNER PRODUCT'}
          </span>
          <div className="font-mono text-base font-bold text-slate-200">
            ∫₋ₚᵢᵖⁱ cos({mode1}x)cos({mode2}x) dx =
          </div>
          <div className={`text-xl font-bold font-mono mt-1 ${isOrthogonal ? 'text-emerald-400' : 'text-amber-400'}`}>
            {isOrthogonal ? '0.000000' : `${innerProductValue.toFixed(6)} (π)`}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {isOrthogonal
              ? (isTr ? '✓ Ortogonal (Farklı modlar bağımsız)' : '✓ Orthogonal (Modes decoupled)')
              : (isTr ? '⚡ Rezonans (Aynı mod özenerjisi)' : '⚡ Resonance (Eigenmode energy)')}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'FNO SPEKTRAL PARAMETRE SAYISI' : 'FNO SPECTRAL PARAMETERS'}
          </span>
          <div className="text-xl font-bold font-mono text-amber-300">
            {fnoSpectralParams.toLocaleString()} <span className="text-xs text-slate-400">{isTr ? 'Katsayı' : 'Weights'}</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {isTr
              ? `K_max=${cutoffModes} ile çözünürlükten bağımsız O(K²)`
              : `O(K²) complexity invariant to spatial mesh size`}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'IZGARA VERİMLİLİK KAZANCI' : 'MESH EFFICIENCY GAIN'}
          </span>
          <div className="text-xl font-bold font-mono text-cyan-300">
            {compressionRatio.toFixed(1)}× <span className="text-xs text-slate-400">{isTr ? 'Daha Az Parametre' : 'Fewer Params'}</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            {isTr
              ? `Izgara ${meshResolution}×${meshResolution} için uzamsal konvolüsyona kıyasla`
              : `Compared to spatial dense convolution on ${meshResolution}×${meshResolution}`}
          </span>
        </div>
      </div>
    </section>
  );
}
