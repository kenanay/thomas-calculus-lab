'use client';

import React, { useState } from 'react';
import { simulateMeshUvReconstruction } from '@calculus/math-core';

interface SurfaceAreaAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function SurfaceAreaAiBridgeCard({ locale }: SurfaceAreaAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [ringCount, setRingCount] = useState<number>(16);
  const [angularSegments, setAngularSegments] = useState<number>(20);
  const [ambientIrradiance, setAmbientIrradiance] = useState<number>(50); // W/m^2

  const simulation = simulateMeshUvReconstruction(ringCount, angularSegments);
  const totalRadianceWatts = simulation.totalMeshArea * ambientIrradiance;

  // SVG 3D wireframe projection dimensions
  const svgWidth = 600;
  const svgHeight = 240;
  const centerX = svgWidth / 2;
  const centerY = svgHeight / 2;

  // Isometric / oblique projection helper
  // x-axis maps horizontally, y-axis revolves in 3D (ellipse with y-horizontal tilt and z-vertical)
  const projectPoint = (x: number, r: number, angleRad: number) => {
    // Map x in [1, 2] to [-180, 180] px
    const screenX = centerX - 160 + (x - 1.0) * 320;
    // Elliptical projection of radius r in the yz-plane with 30-degree tilt
    const tilt = 0.45;
    const yProj = r * Math.sin(angleRad) * 28;
    const zProj = r * Math.cos(angleRad) * 28 * tilt;

    return {
      px: screenX + zProj * 0.4,
      py: centerY - yProj + zProj * 0.25,
    };
  };

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="mesh-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & 3B BİLGİSAYAR GRAFİĞİ KÖPRÜSÜ'
              : 'AI & 3D COMPUTER GRAPHICS MESH BRIDGE'}
          </span>
          <h2 id="mesh-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? '3B Yüzey Ağı (Mesh) Alanı, UV Doku Haritalama & Fotometrik Işınım Akısı (Radiance Flux)'
              : '3D Polygonal Mesh Area, UV Texture Unwrapping & Photometric Radiance Flux'}
          </h2>
        </div>
        <span className="text-xs font-mono text-amber-300 bg-amber-950/80 border border-amber-800 px-2.5 py-1 rounded">
          {isTr ? 'NeRF / Gaussian Splatting & Blender' : 'NeRF / Gaussian Splatting & Blender'}
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed mb-6">
        {isTr ? (
          <>
            Modern 3B sinirsel yüzey rekonstrüksiyonunda (Neural Radiance Fields - NeRF, 3D Gaussian Splatting ve Marching Cubes)
            sürekli kavisli yüzeyler üçgen çokgen ağlarına (triangle meshes) ayrıklaştırılır.
            Kavisli diferansiyel yüzey elemanı {'dS = 2π y √(1 + (y\')²) dx'}, çokgen ağında iki komşu halkanın oluşturduğu
            dörtgen yüzlerin (quads) ikişer üçgene bölünmesiyle temsil edilir.
            3B modelleme yazılımlarında (Blender, Maya) bu yüzeyin 2B doku sayfasına açılması (UV unwrapping),
            alan korunumlu konformal haritalama gerektirir. Yüzey üzerinde fotometrik ışınım simülasyonlarında ise toplam ışık gücü
            {' Φ = ∬_S E · dS'} yüzey integrali ile hesaplanır.
          </>
        ) : (
          <>
            In modern 3D neural surface reconstruction (NeRF, 3D Gaussian Splatting, and Marching Cubes), continuous surfaces
            are discretized into polygonal triangle meshes. The differential revolution element {'dS = 2π y √(1 + (y\')²) dx'}
            is approximated by quad faces divided into triangular facets. In 3D pipelines (Blender, Unreal Engine), UV texture
            unwrapping relies on area-preserving conformal maps. In physically-based photometric rendering, total radiated flux
            is evaluated via surface integration {'Φ = ∬_S E · dS'}.
          </>
        )}
      </p>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Eksenel Halka Sayısı (Rings):' : 'Axial Rings Count:'}</span>
            <span className="font-mono text-amber-400 font-bold">{ringCount}</span>
          </div>
          <input
            type="range"
            min={6}
            max={36}
            step={2}
            value={ringCount}
            onChange={(e) => setRingCount(Number(e.target.value))}
            aria-label={isTr ? 'Eksenel halka sayısı' : 'Axial ring count'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Çevresel Dilim Sayısı (Segments):' : 'Angular Segments:'}</span>
            <span className="font-mono text-amber-400 font-bold">{angularSegments}</span>
          </div>
          <input
            type="range"
            min={8}
            max={36}
            step={2}
            value={angularSegments}
            onChange={(e) => setAngularSegments(Number(e.target.value))}
            aria-label={isTr ? 'Çevresel dilim sayısı' : 'Angular segment count'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Işınım Yoğunluğu (E₀):' : 'Irradiance (E₀):'}</span>
            <span className="font-mono text-amber-400 font-bold">{ambientIrradiance} W/m²</span>
          </div>
          <input
            type="range"
            min={10}
            max={100}
            step={5}
            value={ambientIrradiance}
            onChange={(e) => setAmbientIrradiance(Number(e.target.value))}
            aria-label={isTr ? 'Ortam ışınım yoğunluğu' : 'Ambient irradiance'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* 3D Projected Wireframe Mesh Visualizer */}
      <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 mb-6 flex flex-col items-center">
        <div className="w-full max-w-[620px] overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? '3B dönel yüzey ağı tel kafes projeksiyonu' : '3D surface of revolution wireframe projection'}
          >
            {/* Axis of rotation (x-axis) */}
            <line
              x1={centerX - 190}
              y1={centerY}
              x2={centerX + 190}
              y2={centerY}
              stroke="#475569"
              strokeDasharray="4 4"
              strokeWidth="1.5"
            />
            <text x={centerX + 200} y={centerY + 4} fill="#64748b" fontSize="10" fontFamily="monospace">
              x-axis
            </text>

            {/* Meridians (longitudinal lines along revolution) */}
            {Array.from({ length: 8 }).map((_, mIdx) => {
              const angle = (mIdx / 8) * 2 * Math.PI;
              const pts = simulation.vertexRings.map((ring) => {
                const pt = projectPoint(ring.xPos, ring.radius, angle);
                return `${pt.px.toFixed(1)},${pt.py.toFixed(1)}`;
              });
              return (
                <polyline
                  key={`meridian-${mIdx}`}
                  points={pts.join(' ')}
                  fill="none"
                  stroke={mIdx % 2 === 0 ? '#38bdf8' : '#0284c7'}
                  strokeWidth={mIdx % 2 === 0 ? 1.5 : 1}
                  opacity={0.7}
                />
              );
            })}

            {/* Latitudinal Rings (concentric circular sections) */}
            {simulation.vertexRings.map((ring, rIdx) => {
              if (rIdx % Math.max(1, Math.floor(ringCount / 8)) !== 0 && rIdx !== ringCount) {
                return null;
              }
              const circlePts: string[] = [];
              const subSegs = 24;
              for (let s = 0; s <= subSegs; s++) {
                const angle = (s / subSegs) * 2 * Math.PI;
                const pt = projectPoint(ring.xPos, ring.radius, angle);
                circlePts.push(`${pt.px.toFixed(1)},${pt.py.toFixed(1)}`);
              }
              return (
                <polygon
                  key={`ring-${ring.ringIndex}`}
                  points={circlePts.join(' ')}
                  fill="rgba(56, 189, 248, 0.04)"
                  stroke="#38bdf8"
                  strokeWidth="1.2"
                />
              );
            })}

            {/* Glowing boundary rings */}
            {simulation.vertexRings[0] && (
              <text
                x={centerX - 165}
                y={centerY + 55}
                fill="#94a3b8"
                fontSize="10"
                fontFamily="monospace"
              >
                x=1 (r=2.0)
              </text>
            )}
            {simulation.vertexRings[simulation.vertexRings.length - 1] && (
              <text
                x={centerX + 130}
                y={centerY + 75}
                fill="#94a3b8"
                fontSize="10"
                fontFamily="monospace"
              >
                x=2 (r=2.83)
              </text>
            )}
          </svg>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Çokgen Yüz Sayısı (Triangles)' : 'Triangle Face Count'}</div>
          <div className="font-mono text-base font-bold text-cyan-400">
            {simulation.faceCount}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">2 × {ringCount} × {angularSegments} quads</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Mesh Yüzey Alanı' : 'Total Mesh Area'}</div>
          <div className="font-mono text-base font-bold text-emerald-400">
            {simulation.totalMeshArea.toFixed(4)} m²
          </div>
          <div className="text-[10px] text-slate-300 font-mono">Altın: ≈ 19.836 m²</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'UV Doku Bozulması' : 'UV Texture Distortion'}</div>
          <div className="font-mono text-base font-bold text-amber-400">
            %{simulation.uvDistortionMetric}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">{isTr ? 'Kavisli gerilme metrik' : 'Curvature stretch'}</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Toplam Işınım Gücü (Φ)' : 'Total Radiant Power (Φ)'}</div>
          <div className="font-mono text-base font-bold text-rose-400">
            {totalRadianceWatts.toFixed(1)} W
          </div>
          <div className="text-[10px] text-slate-300 font-mono">∬_S E · dS (W)</div>
        </div>
      </div>
    </section>
  );
}
