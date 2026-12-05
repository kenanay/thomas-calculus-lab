'use client';

import React, { useState } from 'react';

interface TrigSubAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function TrigSubAiBridgeCard({ locale }: TrigSubAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [transformType, setTransformType] = useState<'sine' | 'tangent' | 'secant'>('sine');
  const [scaleA, setScaleA] = useState<number>(2.0);
  const [angleThetaDeg, setAngleThetaDeg] = useState<number>(30); // 30 degrees = π/6

  const thetaRad = (angleThetaDeg * Math.PI) / 180;

  // Calculate transformed coordinate x and Jacobian |dx/dθ|
  let xVal = 0;
  let jacobianDet = 1;
  let jacobianFormula = '';
  let transformLatex = '';

  if (transformType === 'sine') {
    transformLatex = `x = ${scaleA.toFixed(1)} \\sin(\\theta)`;
    xVal = scaleA * Math.sin(thetaRad);
    jacobianDet = Math.abs(scaleA * Math.cos(thetaRad));
    jacobianFormula = `|dx/d\\theta| = |${scaleA.toFixed(1)} \\cos(\\theta)|`;
  } else if (transformType === 'tangent') {
    transformLatex = `x = ${scaleA.toFixed(1)} \\tan(\\theta)`;
    xVal = scaleA * Math.tan(thetaRad);
    const sec = 1 / Math.cos(thetaRad);
    jacobianDet = Math.abs(scaleA * sec * sec);
    jacobianFormula = `|dx/d\\theta| = |${scaleA.toFixed(1)} \\sec^2(\\theta)|`;
  } else {
    // secant
    transformLatex = `x = ${scaleA.toFixed(1)} \\sec(\\theta)`;
    const sec = 1 / Math.cos(thetaRad);
    xVal = scaleA * sec;
    jacobianDet = Math.abs(scaleA * sec * Math.tan(thetaRad));
    jacobianFormula = `|dx/d\\theta| = |${scaleA.toFixed(1)} \\sec(\\theta)\\tan(\\theta)|`;
  }

  // Latent Gaussian density p_θ(θ) ~ N(0, 1)
  const pTheta = (1 / Math.sqrt(2 * Math.PI)) * Math.exp(-0.5 * thetaRad * thetaRad);
  // Transformed density p_X(x) = p_θ(θ) / |dx/dθ|
  const pX = jacobianDet > 1e-6 ? pTheta / jacobianDet : 0;

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="trig-sub-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & KOORDİNAT DÖNÜŞÜMLERİ KÖPRÜSÜ'
              : 'AI & COORDINATE TRANSFORMS BRIDGE'}
          </span>
          <h2 id="trig-sub-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Normalizing Flows, Difeomorfizmler ve Jacobian Koordinat Dönüşümleri'
              : 'Normalizing Flows, Diffeomorphisms & Jacobian Coordinate Transforms'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? 'Üretken yapay zekâda (Normalizing Flows, RealNVP, Continuous Flows), karmaşık veri dağılımlarını standart Gauss dağılımına dönüştürmek için tersinir koordinat dönüşümleri z = g(x) uygulanır. Değişken değiştirme kuralındaki diferansiyel ölçekleme dx = g\'(θ) dθ, çok boyutlu uzayda Jacobian determinantının (|det J|) tam 1D izdüşümüdür. Tıpkı kalkülüsteki trigonometrik dönüşümün tekil karekök alanlarını pürüzsüz açısal uzaya açması gibi, Normalizing Flows modelleri de manifold geometrisini pürüzsüzleştirir.'
              : 'In generative modeling (Normalizing Flows, RealNVP, Continuous Flows), complex distributions are mapped to simple Gaussians via invertible coordinate transforms z = g(x). The differential factor dx = g\'(θ) dθ in calculus substitution is the exact 1-dimensional Jacobian determinant |det J|. Just as trigonometric substitution maps non-smooth radicals into smooth trigonometric space, normalizing flows straighten complex geometric manifolds.'}
          </p>
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <span className="text-xs font-semibold text-slate-300 block mb-2">
            {isTr ? 'Dönüşüm Tipi (Diffeomorphism):' : 'Transform Type (Diffeomorphism):'}
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setTransformType('sine')}
              className={`px-2 py-1.5 rounded text-xs font-semibold ${
                transformType === 'sine'
                  ? 'bg-cyan-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
              }`}
            >
              x = a sin θ
            </button>
            <button
              type="button"
              onClick={() => setTransformType('tangent')}
              className={`px-2 py-1.5 rounded text-xs font-semibold ${
                transformType === 'tangent'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
              }`}
            >
              x = a tan θ
            </button>
            <button
              type="button"
              onClick={() => setTransformType('secant')}
              className={`px-2 py-1.5 rounded text-xs font-semibold ${
                transformType === 'secant'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
              }`}
            >
              x = a sec θ
            </button>
          </div>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Ölçek Katsayısı (a):' : 'Scale Factor (a):'}
            </span>
            <span className="font-mono text-cyan-300 font-bold text-xs">{scaleA.toFixed(1)}</span>
          </div>
          <input
            id="flow-scale-slider"
            type="range"
            min={0.5}
            max={4.0}
            step={0.5}
            value={scaleA}
            onChange={(e) => setScaleA(parseFloat(e.target.value))}
            aria-label={isTr ? 'Ölçek katsayısı a' : 'Scale factor a'}
            className="w-full accent-cyan-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isTr ? 'Gizli Açı Değeri (θ):' : 'Latent Angle (θ):'}
            </span>
            <span className="font-mono text-purple-300 font-bold text-xs">
              {angleThetaDeg}° ({thetaRad.toFixed(3)} rad)
            </span>
          </div>
          <input
            id="flow-angle-slider"
            type="range"
            min={transformType === 'secant' ? 5 : -60}
            max={transformType === 'secant' ? 60 : 60}
            step={5}
            value={angleThetaDeg}
            onChange={(e) => setAngleThetaDeg(parseInt(e.target.value, 10))}
            aria-label={isTr ? 'Açı theta' : 'Angle theta'}
            className="w-full accent-purple-400 bg-slate-700 h-1.5 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      {/* Real-time Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'DÖNÜŞMÜŞ KOORDİNAT' : 'TRANSFORMED COORDINATE'}
          </span>
          <div className="text-xl font-bold font-mono text-cyan-300">
            x = {xVal.toFixed(4)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block">
            {transformLatex}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? '1D JACOBIAN DETERMINANTI' : '1D JACOBIAN DETERMINANT'}
          </span>
          <div className="text-xl font-bold font-mono text-amber-300">
            |J| = {jacobianDet.toFixed(4)}
          </div>
          <span className="text-[11px] text-slate-400 font-mono mt-1 block truncate">
            {jacobianFormula}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'GİZLİ DAĞILIM YOĞUNLUĞU' : 'LATENT DENSITY p_θ'}
          </span>
          <div className="text-xl font-bold font-mono text-purple-300">
            {pTheta.toFixed(4)}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            N(0, 1) {isTr ? 'Standart Gauss' : 'Standard Normal'}
          </span>
        </div>

        <div className="bg-slate-950/70 p-4 rounded-lg border border-slate-800">
          <span className="text-[10px] text-slate-400 font-mono uppercase block mb-1">
            {isTr ? 'FİZİKSEL DAĞILIM YOĞUNLUĞU' : 'PHYSICAL DENSITY p_X'}
          </span>
          <div className="text-xl font-bold font-mono text-emerald-400">
            {pX.toFixed(4)}
          </div>
          <span className="text-[11px] text-slate-400 mt-1 block">
            p_X(x) = p_θ(θ) / |J|
          </span>
        </div>
      </div>
    </section>
  );
}
