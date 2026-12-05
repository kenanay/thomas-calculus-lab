'use client';

import React, { useState } from 'react';
import { simulateLidarCylindricalGrid } from '@calculus/math-core';

interface CylindricalAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function CylindricalAiBridgeCard({ locale }: CylindricalAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [beamCountR, setBeamCountR] = useState(8);
  const [angularSectors, setAngularSectors] = useState(36);
  const [verticalLayersZ, setVerticalLayersZ] = useState(16);
  const [selectedRing, setSelectedRing] = useState(3);

  const simulation = simulateLidarCylindricalGrid(beamCountR, angularSectors, verticalLayersZ);

  const activeRing = simulation.concentricRings[selectedRing - 1] ?? simulation.concentricRings[0];

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="lidar-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & OTONOM SÜRÜŞ KÖPRÜSÜ'
              : 'AI & AUTONOMOUS DRIVING BRIDGE'}
          </span>
          <h2 id="lidar-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? '3D LiDAR Eşmerkezli Silindirik Voksel Izgarası & GPU Bellek Optimizasyonu'
              : '3D LiDAR Concentric Cylindrical Voxel Grid & GPU Memory Optimization'}
          </h2>
        </div>
        <span className="text-xs font-mono text-cyan-300 bg-cyan-950/80 border border-cyan-800 px-2.5 py-1 rounded">
          {isTr ? 'LiDAR & CUDA / Triton Radyal Izgara' : 'LiDAR & CUDA / Triton Radial Grid'}
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed mb-6">
        {isTr ? (
          <>
            Otonom araçların tavanında 360° dönen LiDAR sensörleri, çevreyi silindirik bir koordinat sisteminde ($r, \theta, z$)
            tarar. Standart kartezyen 3B voksel kutuları ($x, y, z$) sensörden uzaklaştıkça aşırı bellek israfına ($O(R^3)$)
            ve boş hücrelere yol açar. Kalkülüsün <strong>Silindirik Kabuk Yöntemi</strong> ($V = \int 2\pi r h\,dr$) doğrudan
            otonom sürüş yapay zekâsında radyal vokselleştirmeye dönüşür: her bir eşmerkezli kabuk $r_i$ yarıçapında $\Delta V_i \approx r_i \Delta r \Delta\theta \Delta z$
            hacminde bir hücre tabakası oluşturur. GPU kernel&apos;ları bu eşmerkezli kabukları bellek hizalamalı (coalesced) thread bloklarına
            haritalayarak bellek ayak izini %40-60 oranında azaltır.
          </>
        ) : (
          <>
            Spinning 360° LiDAR sensors on autonomous vehicles scan point clouds natively in cylindrical coordinates ($r, \theta, z$).
            Uniform 3D Cartesian grids waste immense GPU memory on empty distant voxels. The <strong>Cylindrical Shell Method</strong>
            ($V = \int 2\pi r h\,dr$) forms the foundation of modern radial cylindrical voxel segmentation networks: concentric shells
            at radius $r_i$ divide 3D space into natural polar cells $\Delta V_i \approx r_i \Delta r \Delta\theta \Delta z$. GPU kernels
            coalesce these concentric rings into cache-aligned thread-blocks, cutting memory by 40-60%.
          </>
        )}
      </p>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Radyal Kabuk Sayısı (R):' : 'Radial Shell Count (R):'}</span>
            <span className="font-mono text-cyan-400 font-bold">{beamCountR}</span>
          </div>
          <input
            type="range"
            min={4}
            max={16}
            step={1}
            value={beamCountR}
            onChange={(e) => {
              const val = Number(e.target.value);
              setBeamCountR(val);
              if (selectedRing > val) setSelectedRing(val);
            }}
            aria-label={isTr ? 'Radyal kabuk sayısı' : 'Radial shell count'}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Açısal Sektör (θ):' : 'Angular Sectors (θ):'}</span>
            <span className="font-mono text-cyan-400 font-bold">{angularSectors} ({simulation.angularResolutionDeg}°)</span>
          </div>
          <input
            type="range"
            min={18}
            max={72}
            step={6}
            value={angularSectors}
            onChange={(e) => setAngularSectors(Number(e.target.value))}
            aria-label={isTr ? 'Açısal sektör sayısı' : 'Angular sectors count'}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Düşey Katman (Z):' : 'Vertical Layers (Z):'}</span>
            <span className="font-mono text-cyan-400 font-bold">{verticalLayersZ}</span>
          </div>
          <input
            type="range"
            min={8}
            max={32}
            step={4}
            value={verticalLayersZ}
            onChange={(e) => setVerticalLayersZ(Number(e.target.value))}
            aria-label={isTr ? 'Düşey katman sayısı' : 'Vertical layers count'}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Visualization + Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        {/* Top-down LiDAR Polar / Cylindrical Shell Radar */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <h3 className="text-xs font-semibold text-cyan-400 mb-2">
            {isTr ? '3D LiDAR Eşmerkezli Kabuk Radarı (Üstten Görünüm)' : '3D LiDAR Concentric Shell Radar (Top-down View)'}
          </h3>

          <svg
            viewBox="-160 -160 320 320"
            className="w-full max-w-[280px] h-[260px]"
            role="img"
            aria-label={isTr ? 'LiDAR eşmerkezli kabuk görselleştirmesi' : 'LiDAR concentric shell visualization'}
          >
            {/* Background Grid Circles */}
            {Array.from({ length: beamCountR }).map((_, i) => {
              const r = ((i + 1) / beamCountR) * 140;
              const isCurrent = i + 1 === selectedRing;
              return (
                <circle
                  key={i}
                  cx="0"
                  cy="0"
                  r={r}
                  fill={isCurrent ? 'rgba(6, 182, 212, 0.15)' : 'none'}
                  stroke={isCurrent ? '#06b6d4' : '#334155'}
                  strokeWidth={isCurrent ? '2.5' : '1'}
                  strokeDasharray={isCurrent ? 'none' : '3 3'}
                  className="cursor-pointer transition-all hover:stroke-cyan-300"
                  onClick={() => setSelectedRing(i + 1)}
                />
              );
            })}

            {/* Angular Sector Spokes */}
            {Array.from({ length: Math.min(12, angularSectors) }).map((_, i) => {
              const angle = (i * 2 * Math.PI) / Math.min(12, angularSectors);
              const x2 = Number((140 * Math.cos(angle)).toFixed(2));
              const y2 = Number((140 * Math.sin(angle)).toFixed(2));
              return (
                <line
                  key={i}
                  x1="0"
                  y1="0"
                  x2={x2}
                  y2={y2}
                  stroke="#1e293b"
                  strokeWidth="1"
                />
              );
            })}

            {/* Active Concentric Shell Arc Highlight */}
            {activeRing && (
              <circle
                cx="0"
                cy="0"
                r={(selectedRing / beamCountR) * 140}
                fill="none"
                stroke="#22d3ee"
                strokeWidth="3"
              />
            )}

            {/* Central LiDAR Sensor Vehicle */}
            <circle cx="0" cy="0" r="6" fill="#38bdf8" />
            <circle cx="0" cy="0" r="10" fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.6" />
            <text x="0" y="20" fill="#94a3b8" fontSize="8" textAnchor="middle" fontFamily="monospace">
              LiDAR
            </text>
          </svg>

          <span className="text-[11px] text-slate-400 mt-2 text-center">
            {isTr
              ? `Seçili Kabuk #${selectedRing} (r = ${activeRing?.radiusMeters ?? 0}m, çevre = 2πr = ${activeRing?.circumferenceMeters ?? 0}m)`
              : `Selected Shell #${selectedRing} (r = ${activeRing?.radiusMeters ?? 0}m, 2πr = ${activeRing?.circumferenceMeters ?? 0}m)`}
          </span>
        </div>

        {/* AI & Memory Metrics */}
        <div className="space-y-3">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 block mb-1 font-medium">
              {isTr ? 'Silindirik Kabuk Voksel Toplamı:' : 'Cylindrical Shell Voxel Count:'}
            </span>
            <div className="text-xl font-bold font-mono text-cyan-400">
              {simulation.totalCylindricalCells.toLocaleString('tr-TR')}{' '}
              <span className="text-xs text-slate-500 font-normal">
                (R={beamCountR} × θ={angularSectors} × Z={verticalLayersZ})
              </span>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="text-xs text-slate-400 block mb-1 font-medium">
              {isTr ? 'Eşdeğer Kartezyen Voksel İhtiyacı:' : 'Equivalent Cartesian Voxel Count:'}
            </span>
            <div className="text-xl font-bold font-mono text-slate-300">
              {simulation.equivalentCartesianCells.toLocaleString('tr-TR')}{' '}
              <span className="text-xs text-slate-500 font-normal">
                (Seyrek Kartezyen Kutu Izgarası)
              </span>
            </div>
          </div>

          <div className="bg-cyan-950/30 border border-cyan-800/60 p-4 rounded-xl">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-bold text-cyan-300">
                {isTr ? 'GPU Bellek Tasarrufu & Hızlanma:' : 'GPU Memory Saving & Acceleration:'}
              </span>
              <span className="text-base font-bold font-mono text-cyan-400">
                ~{simulation.memorySavingRatio}x
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {isTr
                ? 'Radyal eşmerkezli kabuklar GPU warp genişliğine (32 iş parçacığı) tam hizalanarak bellek dallanmasını (branch divergence) sıfıra indirir.'
                : 'Concentric shells align with GPU warp boundaries (32 threads), eliminating memory branch divergence.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
