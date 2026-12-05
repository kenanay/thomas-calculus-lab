'use client';

import React, { useState } from 'react';
import { simulateRobotTrajectoryParameterization } from '@calculus/math-core';

interface ArcLengthAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function ArcLengthAiBridgeCard({ locale }: ArcLengthAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [stepCount, setStepCount] = useState(24);
  const [targetSpeed, setTargetSpeed] = useState(1.5);
  const [robotProgress, setRobotProgress] = useState(0.5); // [0, 1]

  const simulation = simulateRobotTrajectoryParameterization(stepCount, targetSpeed);

  const activeIndex = Math.min(
    simulation.waypoints.length - 1,
    Math.round(robotProgress * (simulation.waypoints.length - 1))
  );
  const fallbackPoint = { u: 0, s: 0, x: 0, y: 0, rawSpeed: 0, normalizedSpeed: targetSpeed };
  const activePoint = simulation.waypoints[activeIndex] ?? simulation.waypoints[0] ?? fallbackPoint;

  // SVG dimensions for S-curve: x in [0, 10], y in [-4.5, 4.5]
  const svgWidth = 600;
  const svgHeight = 220;
  const mapX = (x: number) => 50 + (x / 10) * (svgWidth - 100);
  const mapY = (y: number) => svgHeight / 2 - (y / 4.5) * (svgHeight / 2 - 30);

  // Path SVG string
  const pathD = simulation.waypoints.reduce((acc, pt, idx) => {
    const px = mapX(pt.x).toFixed(2);
    const py = mapY(pt.y).toFixed(2);
    return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
  }, '');

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="robotics-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & ROBOTİK YÖRÜNGE KÖPRÜSÜ'
              : 'AI & ROBOTICS TRAJECTORY BRIDGE'}
          </span>
          <h2 id="robotics-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Otonom Araç & Robotik Kol Yörüngelerinde Yay Uzunluğu Parametrelendirmesi (Arc-Length Parameterization)'
              : 'Autonomous Vehicle & Robotic Spline Arc-Length Parameterization'}
          </h2>
        </div>
        <span className="text-xs font-mono text-amber-300 bg-amber-950/80 border border-amber-800 px-2.5 py-1 rounded">
          {isTr ? 'Sabit Hız & Sarsıntı (Jerk) Yok Etme' : 'Constant Speed & Jerk Elimination'}
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed mb-6">
        {isTr ? (
          <>
            Otonom araçlar (Waymo, Tesla FSD) ve endüstriyel robot kollarında yollar genellikle kübik Bézier veya B-spline eğrileri
            ile {'r(u) = (x(u), y(u))'} biçiminde planlanır. Ancak parametre {'u ∈ [0, 1]'} zamanda doğrusal artırılırsa {'(u = t/T)'},
            robotun teğetsel fiziksel hızı {'||r\'(u)|| = √((x\')² + (y\')²)'} virajlarda ve düzlüklerde şiddetle dalgalanır!
            Bu durum kontrol motorlarında mekanik aşınmaya ve araç yolcularında mide bulandıran sarsıntılara (jerk: da/dt) neden olur.
            Çözüm: <strong>Thomas 6.3 Yay Uzunluğu İntegrali</strong> {'s(u) = ∫ ||r\'(τ)|| dτ'} hesaplanır ve
            {' u(s)'} ters fonksiyonu ile eğri yay uzunluğuna göre yeniden ölçeklenir. Böylece robot rotada tam sabit {'v₀'} hızında kayar.
          </>
        ) : (
          <>
            Autonomous ground vehicles and industrial manipulator arms plan motion along spline curves {'r(u) = (x(u), y(u))'}.
            Advancing the raw spline parameter u linearly in time causes severe physical speed fluctuations {'||r\'(u)|| = √((x\')² + (y\')²)'},
            inducing dangerous mechanical jerk (da/dt). The solution is <strong>Thomas 6.3 Arc Length Parameterization</strong>:
            integrating {'s(u) = ∫ ||r\'(τ)|| dτ'} and inverting {'u = s⁻¹(v₀ t)'} guarantees perfect constant tangential velocity {'v₀'}
            and zero tangential jerk.
          </>
        )}
      </p>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Ayrıklaştırma Nokta Sayısı (N):' : 'Trajectory Segments (N):'}</span>
            <span className="font-mono text-amber-400 font-bold">{stepCount}</span>
          </div>
          <input
            type="range"
            min={10}
            max={50}
            step={2}
            value={stepCount}
            onChange={(e) => setStepCount(Number(e.target.value))}
            aria-label={isTr ? 'Yörünge ayrıklaştırma nokta sayısı' : 'Trajectory segment count'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Hedef Sabit Hız (v₀):' : 'Target Constant Speed (v₀):'}</span>
            <span className="font-mono text-amber-400 font-bold">{targetSpeed.toFixed(1)} m/s</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={3.0}
            step={0.1}
            value={targetSpeed}
            onChange={(e) => setTargetSpeed(Number(e.target.value))}
            aria-label={isTr ? 'Hedef sabit hız' : 'Target constant speed'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Robot Konumu / Zaman İlerlemesi:' : 'Robot Position Along Path:'}</span>
            <span className="font-mono text-amber-400 font-bold">{(robotProgress * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.02}
            value={robotProgress}
            onChange={(e) => setRobotProgress(Number(e.target.value))}
            aria-label={isTr ? 'Robot konumu ilerlemesi' : 'Robot position progress'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Path Simulation */}
      <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 mb-6 flex flex-col items-center">
        <div className="w-full max-w-[650px] overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Robot yörünge yay uzunluğu simülasyonu' : 'Robot trajectory arc length simulation'}
          >
            {/* Grid lines */}
            <line x1={50} y1={svgHeight / 2} x2={svgWidth - 50} y2={svgHeight / 2} stroke="#334155" strokeDasharray="3 3" />
            <line x1={mapX(0)} y1={20} x2={mapX(0)} y2={svgHeight - 20} stroke="#334155" />

            {/* Spline Path */}
            <path d={pathD} fill="none" stroke="#64748b" strokeWidth="3" />

            {/* Waypoints */}
            {simulation.waypoints.map((pt, i) => (
              <circle
                key={`wp-${i}`}
                cx={mapX(pt.x).toFixed(2)}
                cy={mapY(pt.y).toFixed(2)}
                r={i === activeIndex ? 6 : 2.5}
                fill={i === activeIndex ? '#f59e0b' : '#38bdf8'}
                stroke={i === activeIndex ? '#ffffff' : 'none'}
                strokeWidth={i === activeIndex ? 2 : 0}
              />
            ))}

            {/* Robot Indicator */}
            <circle
              cx={mapX(activePoint.x).toFixed(2)}
              cy={mapY(activePoint.y).toFixed(2)}
              r={9}
              fill="rgba(245, 158, 11, 0.4)"
              stroke="#f59e0b"
              strokeWidth="2"
            />
            <text
              x={mapX(activePoint.x) + 12}
              y={mapY(activePoint.y) - 8}
              fill="#fbbf24"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="bold"
            >
              🤖 v = {targetSpeed.toFixed(1)} m/s (const)
            </text>

            {/* Labels */}
            <text x={mapX(0)} y={svgHeight - 10} fill="#94a3b8" fontSize="10">u=0 (s=0)</text>
            <text x={mapX(10) - 50} y={svgHeight - 10} fill="#94a3b8" fontSize="10">u=1 (s=L)</text>
          </svg>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Toplam Yay Uzunluğu (L)' : 'Total Arc Length (L)'}</div>
          <div className="font-mono text-base font-bold text-emerald-400">
            {simulation.totalLength.toFixed(3)} m
          </div>
          <div className="text-[10px] text-slate-300 font-mono">s(1) = ∫ ||r&apos;(u)|| du</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Ham Hız Dalgalanması' : 'Raw Speed Fluctuation'}</div>
          <div className="font-mono text-base font-bold text-rose-400">
            ±{simulation.unparameterizedSpeedVariation.toFixed(2)} m/s
          </div>
          <div className="text-[10px] text-slate-300 font-mono">{isTr ? 'Parametresiz u(t) sarsıntısı' : 'Without arc parameter'}</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Mekanik Sarsıntı Azalımı' : 'Jerk Reduction'}</div>
          <div className="font-mono text-base font-bold text-amber-400">
            %{simulation.parameterizationJerkReductionPercent}
          </div>
          <div className="text-[10px] text-slate-300 font-mono">da/dt → 0 teğetsel</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Aktif Mesafe (s) & Konum' : 'Current Distance & Pos'}</div>
          <div className="font-mono text-base font-bold text-cyan-400">
            s = {activePoint.s.toFixed(2)} m
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            ({activePoint.x.toFixed(1)}, {activePoint.y.toFixed(1)})
          </div>
        </div>
      </div>
    </section>
  );
}
