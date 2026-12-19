'use client';

import React, { useState } from 'react';
import { simulateVolumetricAiBridge } from '@calculus/math-core';

interface VolumetricAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function VolumetricAiBridgeCard({ locale }: VolumetricAiBridgeCardProps) {
  const isTr = locale === 'tr';
  const [numLayers, setNumLayers] = useState<number>(8);
  const [resolution, setResolution] = useState<number>(64);

  const simulation = simulateVolumetricAiBridge(4.0, numLayers, resolution);

  return (
    <div className="bg-slate-900 border border-indigo-900/40 rounded-xl p-6 shadow-xl my-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-indigo-950 text-indigo-400 border border-indigo-800/60 uppercase tracking-wider">
            {isTr ? 'KÖPRÜ: 3B Bilgisayar Grafikleri & Yapay Zekâ' : 'BRIDGE: 3D Computer Graphics & AI'}
          </span>
          <h2 className="text-lg font-bold text-slate-100 mt-2">
            {isTr
              ? 'Hacimsel Temsiller: BT/MRI Dilimleme, Voksel Izgaraları ve NeRF'
              : 'Volumetric Representations: CT/MRI Slicing, Voxel Grids & NeRF'}
          </h2>
        </div>
        <div className="text-right text-xs text-slate-400">
          <span>Thomas Ch. 6.1 Köprüsü</span>
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-300 space-y-3 leading-relaxed">
        <p>
          {isTr ? (
            <>
              Kalkülüsteki dilimleme yöntemi (<strong>$V = \int_a^b A(z)\,dz$</strong>), modern
              medikal görüntülemede (<strong>BT / MRI Taramaları</strong>) 2B kesit piksel
              yoğunluklarının 3B organ hacmine entegre edilmesinin doğrudan temelidir. 3B yazıcılar da
              katı nesneleri $\Delta z$ kalınlığında yatay dilimlere (G-code slicing) ayırarak inşa eder.
            </>
          ) : (
            <>
              The slicing method of calculus (<strong>$V = \int_a^b A(z)\,dz$</strong>) is the direct
              foundation for medical imaging (<strong>CT / MRI Scans</strong>), integrating 2D cross-sectional
              slices into 3D organ volumes. Additive manufacturing (3D printing) similarly slices CAD models
              into horizontal layers of thickness $\Delta z$.
            </>
          )}
        </p>
        <p>
          {isTr ? (
            <>
              Modern üretici yapay zekâda <strong>Neural Radiance Fields (NeRF)</strong>, 3B sahneleri
              {' sürekli bir hacimsel yoğunluk alanı $\\sigma(\\mathbf{x})$ olarak öğrenir. Kamera ışını boyunca nihai piksel rengi, ışın boyunca hacim integraliyle hesaplanır:'}
              <span className="block my-2 text-center font-mono text-indigo-300 text-xs bg-slate-950/60 p-2 rounded border border-indigo-950">
                {'C(r) = \\int_{t_n}^{t_f} T(t) \\sigma(r(t)) c(r(t), d) dt'}
              </span>
              {'Burada $T(t) = \\exp(-\\int_{t_n}^t \\sigma(s)ds)$ birikimli ışık geçirgenliğidir (transmittance).'}
            </>
          ) : (
            <>
              In modern generative AI, <strong>Neural Radiance Fields (NeRF)</strong> model 3D scenes as
              {' continuous volumetric density fields $\\sigma(\\mathbf{x})$. The rendered color along a camera ray is computed via volumetric quadrature:'}
              <span className="block my-2 text-center font-mono text-indigo-300 text-xs bg-slate-950/60 p-2 rounded border border-indigo-950">
                {'C(r) = \\int_{t_n}^{t_f} T(t) \\sigma(r(t)) c(r(t), d) dt'}
              </span>
              {'where $T(t) = \\exp(-\\int_{t_n}^t \\sigma(s)ds)$ represents cumulative transmittance.'}
            </>
          )}
        </p>
      </div>

      {/* Interactive Controls */}
      <div className="mt-6 bg-slate-950/60 p-4 rounded-lg border border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="num-layers-slider" className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? `Dilim / Katman Sayısı (N = ${numLayers})` : `Slice / Layer Count (N = ${numLayers})`}
          </label>
          <input
            id="num-layers-slider"
            type="range"
            min="4"
            max="16"
            step="2"
            value={numLayers}
            onChange={(e) => setNumLayers(parseInt(e.target.value, 10))}
            className="w-full accent-indigo-500 cursor-pointer"
            aria-label={isTr ? 'Dilim katman sayısı' : 'Slice layer count'}
          />
          <div className="flex justify-between text-[11px] text-slate-500 mt-1">
            <span>4 {isTr ? 'katman (kaba)' : 'layers (coarse)'}</span>
            <span>16 {isTr ? 'katman (ince)' : 'layers (fine)'}</span>
          </div>
        </div>

        <div>
          <label htmlFor="resolution-select" className="block text-xs font-semibold text-slate-300 mb-1">
            {isTr ? 'Voksel Izgara Çözünürlüğü' : 'Voxel Grid Resolution'}
          </label>
          <select
            id="resolution-select"
            value={resolution}
            onChange={(e) => setResolution(parseInt(e.target.value, 10))}
            className="w-full bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded-lg p-2 focus:ring-1 focus:ring-indigo-500"
            aria-label={isTr ? 'Voksel çözünürlüğü' : 'Voxel resolution'}
          >
            <option value={32}>32 × 32 ({isTr ? 'Düşük Çözünürlük' : 'Low Res'})</option>
            <option value={64}>64 × 64 ({isTr ? 'Standart Çözünürlük' : 'Standard Res'})</option>
            <option value={128}>128 × 128 ({isTr ? 'Yüksek Çözünürlük' : 'High Res'})</option>
          </select>
        </div>
      </div>

      {/* Slices Visualization SVG */}
      <div className="mt-4 bg-slate-950 p-4 rounded-lg border border-slate-800">
        <h3 className="text-xs font-semibold text-indigo-400 mb-2">
          {isTr ? '3B Voksel Katmanları & NeRF Işın Geçirgenliği İzleme' : '3D Voxel Layers & NeRF Transmittance Trace'}
        </h3>
        <svg
          viewBox="0 0 600 160"
          className="w-full h-40 overflow-visible"
          role="img"
          aria-label={isTr ? 'Hacimsel dilimler ve NeRF ışın simülasyon grafiği' : 'Volumetric slices and NeRF ray simulation graph'}
        >
          {/* Background grid */}
          <line x1="40" y1="130" x2="560" y2="130" stroke="#334155" strokeWidth="1" />
          <text x="556" y="157" textAnchor="end" fill="#64748b" fontSize="10">z (derinlik / depth)</text>

          {/* Draw discrete layers */}
          {simulation.layers.map((layer, idx) => {
            const x = 50 + (idx / simulation.layers.length) * 480;
            const heightPx = Math.min(100, Math.max(10, layer.sliceArea * 6));
            const opacity = Math.max(0.2, layer.opacity);

            return (
              <g key={layer.layerIndex}>
                {/* Vertical slice representation */}
                <rect
                  x={x}
                  y={130 - heightPx}
                  width={Math.max(4, 460 / simulation.layers.length - 8)}
                  height={heightPx}
                  fill="#6366f1"
                  fillOpacity={opacity}
                  stroke="#818cf8"
                  strokeWidth="1"
                  rx="2"
                />
                {/* Transmittance curve dot */}
                <circle
                  cx={x + 10}
                  cy={130 - layer.accumulatedTransmittance * 100}
                  r="3.5"
                  fill="#38bdf8"
                />
                <text
                  x={x + 2}
                  y="144"
                  fill="#94a3b8"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  L{layer.layerIndex}
                </text>
              </g>
            );
          })}

          {/* Ray trace line */}
          {simulation.layers.length > 0 && (
            <line
              x1="50"
              y1={130 - (simulation.layers[0]?.accumulatedTransmittance ?? 1) * 100}
              x2={50 + 480}
              y2={130 - (simulation.layers[simulation.layers.length - 1]?.accumulatedTransmittance ?? 0) * 100}
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
          )}
          <text x="420" y="25" fill="#38bdf8" fontSize="10">
            {isTr ? '— Geçirgenlik T(z)' : '— Transmittance T(z)'}
          </text>
        </svg>

        {/* Real-time Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3 pt-3 border-t border-slate-900 text-xs">
          <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
            <span className="text-slate-400 block text-[11px]">{isTr ? 'Toplam Hacim (V)' : 'Total Volume (V)'}</span>
            <span className="text-emerald-400 font-mono font-bold text-sm">
              {simulation.totalVolume.toFixed(4)}
            </span>
          </div>
          <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
            <span className="text-slate-400 block text-[11px]">{isTr ? 'Toplam Voksel Sayısı' : 'Total Voxels'}</span>
            <span className="text-indigo-400 font-mono font-bold text-sm">
              {simulation.totalVoxels.toLocaleString('tr-TR')}
            </span>
          </div>
          <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
            <span className="text-slate-400 block text-[11px]">{isTr ? 'Katman Başı Kalınlık (Δz)' : 'Layer Thickness (Δz)'}</span>
            <span className="text-amber-400 font-mono font-bold text-sm">
              {(4.0 / numLayers).toFixed(3)}
            </span>
          </div>
          <div className="bg-slate-900/80 p-2.5 rounded border border-slate-800">
            <span className="text-slate-400 block text-[11px]">{isTr ? 'Nihai NeRF Işıma Rengi' : 'Final NeRF Radiance'}</span>
            <span className="text-sky-400 font-mono font-bold text-sm">
              {simulation.finalRenderedIntensity.toFixed(4)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
