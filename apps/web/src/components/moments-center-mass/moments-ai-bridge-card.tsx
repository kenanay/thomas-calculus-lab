'use client';

import React, { useState } from 'react';
import { simulateRoboticsZmp } from '@calculus/math-core';

interface MomentsAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function MomentsAiBridgeCard({ locale }: MomentsAiBridgeCardProps) {
  const isTr = locale === 'tr';

  const [stepCount, setStepCount] = useState<number>(30);
  const [footprintWidth, setFootprintWidth] = useState<number>(0.20); // 20 cm foot length

  const simulation = simulateRoboticsZmp(stepCount, footprintWidth);

  // SVG Chart dimensions
  const svgWidth = 600;
  const svgHeight = 220;
  const paddingX = 55;
  const paddingY = 30;

  const yMin = -0.25;
  const yMax = 0.25;

  const mapTimeX = (t: number) =>
    paddingX + t * (svgWidth - 2 * paddingX);
  const mapValueY = (val: number) =>
    svgHeight - paddingY - ((val - yMin) / (yMax - yMin)) * (svgHeight - 2 * paddingY);

  const buildPath = (data: readonly number[]) => {
    return data.reduce((acc, val, idx) => {
      const t = simulation.timeSteps[idx] ?? 0;
      const px = mapTimeX(t).toFixed(1);
      const py = mapValueY(val).toFixed(1);
      return idx === 0 ? `M ${px} ${py}` : `${acc} L ${px} ${py}`;
    }, '');
  };

  const comPathD = buildPath(simulation.comTrajectoryX);
  const zmpStabPathD = buildPath(simulation.stabilizedZmpX);
  const zmpUncompPathD = buildPath(simulation.uncompensatedZmpX);

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="zmp-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & ROBOTİK KÖPRÜSÜ'
              : 'AI & HUMANOID ROBOTICS SIMULATION BRIDGE'}
          </span>
          <h2 id="zmp-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'İki Ayaklı Robotik, Sıfır Moment Noktası (ZMP) & Kütle Merkezi (CoM) Denge Kontrolü'
              : 'Bipedal Robotics, Zero Moment Point (ZMP) & Center of Mass (CoM) Stability'}
          </h2>
        </div>
        <span className="text-xs font-mono text-amber-300 bg-amber-950/80 border border-amber-800 px-2.5 py-1 rounded">
          Linear Inverted Pendulum Model (LIPM)
        </span>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed mb-6">
        {isTr
          ? 'İnsansı robotların (Boston Dynamics Atlas, Tesla Optimus, Unitree H1) adımlarken devrilmesini önlemek, Arşimet’in moment ve kalkülüsün kütle merkezi (CoM) formüllerinin dinamik genellemesine dayanır. Yerçekimi ve eylemsizlik kuvvetlerinin moment toplamının sıfırlandığı noktaya Sıfır Moment Noktası (ZMP: Zero Moment Point) denir: x_ZMP = x_CoM - (z_CoM / g) ẍ_CoM. Ayak tabanının temas poligonu dışına taşan her moment dengesizliği robotu yere devirir. Model Öngörülü Kontrol (MPC) ve pekiştirmeli öğrenme (RL), kütle merkezinin ivmesini sürekli entegre ederek ZMP\'yi güvenli poligonda tutar.'
          : 'Preventing humanoid robots (Boston Dynamics Atlas, Tesla Optimus, Unitree H1) from tipping over while walking relies on dynamic extensions of Archimedean moments and calculus centers of mass (CoM). The ground location where tipping moments from gravity and inertia cancel out is called the Zero Moment Point (ZMP): x_ZMP = x_CoM - (z_CoM / g) ẍ_CoM. When the ZMP drifts beyond the convex foot support polygon, rotational acceleration triggers a fall. Modern Model Predictive Control (MPC) and reinforcement learning constrain CoM accelerations in real-time to preserve stability.'}
      </p>

      {/* Control Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 mb-6 text-xs">
        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Zaman Adımı Çözünürlüğü (N):' : 'Time Step Resolution (N):'}</span>
            <span className="font-mono text-amber-400 font-bold">{stepCount}</span>
          </div>
          <input
            type="range"
            min={10}
            max={50}
            step={2}
            value={stepCount}
            onChange={(e) => setStepCount(Number(e.target.value))}
            aria-label={isTr ? 'Zaman adımı çözünürlüğü' : 'Time step resolution'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-slate-300 mb-1">
            <span>{isTr ? 'Ayak Taban Poligonu Boyu:' : 'Foot Support Length:'}</span>
            <span className="font-mono text-amber-400 font-bold">{(footprintWidth * 100).toFixed(0)} cm</span>
          </div>
          <input
            type="range"
            min={0.10}
            max={0.30}
            step={0.02}
            value={footprintWidth}
            onChange={(e) => setFootprintWidth(Number(e.target.value))}
            aria-label={isTr ? 'Ayak temas poligonu genişliği' : 'Footprint support polygon width'}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>
      </div>

      {/* SVG Chart */}
      <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 mb-6 flex flex-col items-center">
        <div className="w-full max-w-[620px] overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full h-auto bg-slate-900/60 rounded-lg border border-slate-800"
            role="img"
            aria-label={isTr ? 'Robotik ZMP ve CoM yörünge stabilitesi grafiği' : 'Robotics ZMP and CoM stability chart'}
          >
            {/* Grid & Reference zero */}
            <line x1={paddingX} y1={mapValueY(0)} x2={svgWidth - paddingX} y2={mapValueY(0)} stroke="#334155" strokeWidth="1" />
            <line x1={paddingX} y1={paddingY} x2={paddingX} y2={svgHeight - paddingY} stroke="#334155" strokeWidth="1" />

            {/* Safe Foot Polygon Boundary Shading */}
            <rect
              x={paddingX}
              y={mapValueY(simulation.supportPolygonMax)}
              width={svgWidth - 2 * paddingX}
              height={mapValueY(simulation.supportPolygonMin) - mapValueY(simulation.supportPolygonMax)}
              fill="#10b981"
              fillOpacity="0.08"
            />
            <line
              x1={paddingX}
              y1={mapValueY(simulation.supportPolygonMax)}
              x2={svgWidth - paddingX}
              y2={mapValueY(simulation.supportPolygonMax)}
              stroke="#10b981"
              strokeDasharray="4 3"
              strokeWidth="1.5"
            />
            <line
              x1={paddingX}
              y1={mapValueY(simulation.supportPolygonMin)}
              x2={svgWidth - paddingX}
              y2={mapValueY(simulation.supportPolygonMin)}
              stroke="#10b981"
              strokeDasharray="4 3"
              strokeWidth="1.5"
            />

            {/* Curves */}
            <path d={comPathD} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />
            <path d={zmpStabPathD} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
            <path d={zmpUncompPathD} fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 2" />

            {/* Axis Labels */}
            <text x={svgWidth - 45} y={mapValueY(0) + 16} fill="#94a3b8" fontSize="10" fontFamily="monospace">
              t (s)
            </text>
            <text x={paddingX} y={paddingY - 10} fill="#94a3b8" fontSize="10" fontFamily="monospace">
              x (m)
            </text>

            <text x={paddingX + 10} y={mapValueY(simulation.supportPolygonMax) - 6} fill="#10b981" fontSize="10" fontFamily="monospace">
              +{(footprintWidth / 2 * 100).toFixed(0)} cm (Ayak Ucu Sınırı)
            </text>
            <text x={paddingX + 10} y={mapValueY(simulation.supportPolygonMin) + 14} fill="#10b981" fontSize="10" fontFamily="monospace">
              -{(footprintWidth / 2 * 100).toFixed(0)} cm (Topuk Sınırı)
            </text>
          </svg>
        </div>

        {/* Chart Legend */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-mono mt-3">
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="w-4 h-0.5 border-t border-dashed border-slate-400 inline-block" />
            <span>{isTr ? 'Kütle Merkezi CoM x(t)' : 'Center of Mass CoM x(t)'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sky-400">
            <span className="w-4 h-0.5 bg-sky-400 inline-block" />
            <span>{isTr ? 'Stabilize ZMP (Poligon İçi)' : 'Stabilized ZMP (Safe)'}</span>
          </div>
          <div className="flex items-center gap-1.5 text-rose-400">
            <span className="w-4 h-0.5 border-t border-dashed border-rose-400 inline-block" />
            <span>{isTr ? 'Dengesiz ZMP (Devrilme Riski)' : 'Uncompensated ZMP (Tipping)'}</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Denge Poligon Sınırı' : 'Support Boundary'}</div>
          <div className="font-mono text-sm font-bold text-emerald-400">
            ±{(footprintWidth / 2 * 100).toFixed(1)} cm
          </div>
          <div className="text-[10px] text-slate-300 font-mono">[-L/2, +L/2]</div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Stabilize Maks ZMP' : 'Stabilized Peak ZMP'}</div>
          <div className="font-mono text-sm font-bold text-sky-400">
            {(simulation.stabilizedMaxAbsZmp * 100).toFixed(1)} cm
          </div>
          <div className="text-[10px] text-emerald-400 font-mono">
            {simulation.isStabilizedSafe ? (isTr ? '✓ Güvenli Bölge' : '✓ Safe Inside') : '⚠️ Taşma'}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Kısıtsız Maks ZMP' : 'Uncompensated Peak'}</div>
          <div className="font-mono text-sm font-bold text-rose-400">
            {(simulation.uncompensatedMaxAbsZmp * 100).toFixed(1)} cm
          </div>
          <div className="text-[10px] text-rose-400 font-mono">
            {simulation.isUncompensatedSafe ? '✓ Güvenli' : (isTr ? '⚠️ Devrilme Torku' : '⚠️ Tipping Moment')}
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
          <div className="text-[11px] text-slate-400 mb-0.5">{isTr ? 'Momentum İvmesi' : 'CoM Dynamic Height'}</div>
          <div className="font-mono text-sm font-bold text-amber-400">
            z = 80 cm
          </div>
          <div className="text-[10px] text-slate-300 font-mono">
            ω₀ = √(g/z) ≈ 3.5 rad/s
          </div>
        </div>
      </div>
    </section>
  );
}
