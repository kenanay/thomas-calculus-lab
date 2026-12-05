'use client';

import type { OdeApplicationResult, OdeApplicationModelId } from '@calculus/math-core';
import { ODE_APPLICATION_MODELS, solveOdeApplication } from '@calculus/math-core';

interface AiBridgeCardProps {
  result?: OdeApplicationResult;
  modelId?: OdeApplicationModelId;
  locale: 'tr' | 'en';
}

export function OdeApplicationsAiBridgeCard({
  result,
  modelId = 'brine-tank',
  locale,
}: AiBridgeCardProps) {
  const isTr = locale === 'tr';
  const activeResult =
    result ??
    solveOdeApplication(
      modelId,
      ODE_APPLICATION_MODELS[modelId]?.defaultY0 ?? 10
    );
  const { model, systemIdLoss, estimatedParam } = activeResult;

  return (
    <section
      className="bg-gradient-to-br from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-800/40 rounded-xl p-6 shadow-xl my-8 text-slate-100"
      aria-labelledby="ai-bridge-apps-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-800/40 pb-4 mb-5">
        <div>
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ VE BİLİMSEL MAKİNE ÖĞRENİMİ KÖPRÜSÜ'
              : 'ARTIFICIAL INTELLIGENCE & SCIENTIFIC ML BRIDGE'}
          </span>
          <h2 id="ai-bridge-apps-heading" className="text-xl font-bold text-slate-100">
            {isTr
              ? 'Fizik-Bilinçli Yapay Zekâ (PINNs) ve Sistem Tanımlama (System Identification)'
              : 'Physics-Informed Neural Networks (PINNs) & Inverse System Identification'}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            Scientific ML / PINNs
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
            Inverse Problem Solver
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Fiziksel Model Diferansiyeli' : 'Physical Model ODE'}
          </span>
          <div className="text-xs font-mono text-emerald-300 font-semibold truncate">
            {model.standardFormLatex}
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Korunum denkliği: Durum türevi ile dış etkenler arasındaki fiziksel yasa.'
              : 'Conservation law: Physical relationship between derivative and external inputs.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'PINN Diferansiyel Kaybı (Residual)' : 'PINN Differential Loss (Residual)'}
          </span>
          <div className="text-sm font-mono text-cyan-300 font-semibold">
            <code>L_ode ≈ {systemIdLoss.toFixed(5)}</code>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Gürültülü sensör noktalarında korunum yasasının sağlanma hatası.'
              : 'Mean squared violation of physical governing law across sample points.'}
          </p>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-lg border border-slate-800/80">
          <span className="text-xs text-slate-400 block mb-1">
            {isTr ? 'Kestirilen Fiziksel Parametre' : 'Identified Physical Parameter'}
          </span>
          <div className="text-sm font-mono text-amber-300 font-semibold">
            <code>θ̂ = {estimatedParam.toFixed(4)}</code>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            {isTr
              ? 'Sensör verisinden gradyan inişi ile öğrenilen katsayı (k, r/V veya R/L).'
              : 'Learned coefficient (k, r/V, or R/L) optimized directly from sensor data.'}
          </p>
        </div>
      </div>

      <div className="space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-4 rounded-lg border border-slate-800">
        <h3 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
          <span>⚙️</span>
          <span>
            {isTr
              ? 'İleri Problemden Ters Probleme: Yapay Zekâ Fiziksel Yasaları Nasıl Keşfeder?'
              : 'From Forward to Inverse Problems: How AI Discovers Physical Laws'}
          </span>
        </h3>
        <p>
          {isTr
            ? "Geleneksel kalkülüs problemlerinde parametreler (ör. k soğuma katsayısı, R/L zaman sabiti veya debi) verilir ve gelecekteki y(t) yörüngesi hesaplanır (İleri Problem). Ancak gerçek dünyada (örneğin akıllı binalarda enerji tüketimi, pillerin şarj durumu veya kimyasal reaktörler) bu katsayılar doğrudan ölçülemez. Yalnızca gürültülü sensörlerden alınan sıcaklık, derişim veya akım ölçümleri mevcuttur (Ters Problem)."
            : "In classical calculus, parameters (such as thermal cooling rate k, RL time constant, or flow rates) are given, and we solve for trajectory y(t) (Forward Problem). In modern engineering (smart buildings, battery state-of-charge, industrial reactors), parameters cannot be directly probed; only noisy sensor measurements exist (Inverse Problem)."}
        </p>
        <div className="bg-slate-900/90 p-3 rounded font-mono text-xs text-emerald-300 border border-emerald-900/40">
          <code>{"L(θ) = MSE(y_pred - y_sensor) + λ · MSE(dy/dt - f(t, y; θ))"}</code>
        </div>
        <p>
          {isTr
            ? 'Fizik-Bilinçli Sinir Ağları (PINNs), otomatik türev alma (Automatic Differentiation / Backpropagation) sayesinde sinir ağının türevini diferansiyel denkleme sokar. Fiziksel korunum yasasını bir ceza terimi olarak kullanarak az sayıda gürültülü sensör ölçümünden bile bilinmeyen fiziksel parametreleri (θ) yüksek hassasiyetle öğrenir.'
            : 'Physics-Informed Neural Networks (PINNs) evaluate temporal derivatives via automatic differentiation. Using the ODE residual as a physics penalty loss, PINNs accurately deduce the underlying physical parameters θ even from sparse and noisy sensor measurements.'}
        </p>
      </div>
    </section>
  );
}
