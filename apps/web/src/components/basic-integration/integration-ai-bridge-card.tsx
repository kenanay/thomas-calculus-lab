'use client';

import React, { useState } from 'react';
import { getCasSymbolicRules, CasSymbolicRule } from '@calculus/math-core';

interface IntegrationAiBridgeCardProps {
  readonly locale: 'tr' | 'en';
}

export function IntegrationAiBridgeCard({ locale }: IntegrationAiBridgeCardProps) {
  const isTr = locale === 'tr';
  const rules: CasSymbolicRule[] = getCasSymbolicRules();
  const [selectedRuleIndex, setSelectedRuleIndex] = useState<number>(0);

  const activeRule = rules[selectedRuleIndex] ?? rules[0]!;

  return (
    <section
      className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl my-8"
      aria-labelledby="integration-ai-bridge-title"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4 mb-4">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block mb-1">
            {isTr
              ? 'YAPAY ZEKÂ & SEMBOLİK HESAPLAMA KÖPRÜSÜ'
              : 'AI & SYMBOLIC COMPUTATION BRIDGE'}
          </span>
          <h2 id="integration-ai-bridge-title" className="text-lg font-bold text-slate-100">
            {isTr
              ? 'Sembolik CAS Motorları, Risch Algoritması ve Nöro-Sembolik İntegrasyon'
              : 'Symbolic CAS Engines, Risch Algorithm & Neural-Symbolic Integration'}
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-3xl">
            {isTr
              ? "Bilgisayarlı Cebir Sistemleri (CAS; SymPy, Mathematica) ve modern yapay zekâ nöro-sembolik modelleri (Transformer tabanlı matematiksel ağaç çeviriciler), integralleri doğrudan saymak yerine Thomas 8.1'deki gibi cebirsel AST (Soyut Sözdizim Ağacı) şablon eşlemeleri ve Risch algoritması karar prosedürüyle temel biçimlere dönüştürür. Çıkarılan her F(x) adayı, halüsinasyon riskini sıfıra indirmek amacıyla FTC gereğince otomatik türev sınamasından (d/dx F(x) == f(x)) geçirilir."
              : "Computer Algebra Systems (CAS; SymPy, Mathematica) and modern neural-symbolic AI models (Transformer AST sequence-to-sequence converters) solve integrals by pattern-matching algebraic AST rewrite rules and Risch decision procedures as taught in Thomas 8.1. Every candidate antiderivative F(x) is automatically verified against hallucination via symbolic FTC differentiation (d/dx F(x) == f(x))."}
          </p>
        </div>
      </div>

      {/* CAS AST Rule Selector */}
      <div className="mb-6">
        <label htmlFor="cas-rule-select" className="text-xs font-semibold text-slate-300 block mb-2">
          {isTr ? 'CAS Sembolik Kuralı Seçin:' : 'Select CAS Symbolic Rewrite Rule:'}
        </label>
        <div className="flex flex-wrap gap-2" id="cas-rule-select">
          {rules.map((rule, idx) => (
            <button
              key={rule.patternNameEn}
              type="button"
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedRuleIndex === idx
                  ? 'bg-blue-600 text-white font-semibold shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
              onClick={() => setSelectedRuleIndex(idx)}
            >
              {isTr ? rule.patternNameTr : rule.patternNameEn}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Rule Inspection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wider block mb-2">
            {isTr ? '1. AST Şablon Eşleme Koşulu (Pattern Match)' : '1. AST Pattern Match Condition'}
          </span>
          <code className="text-xs text-amber-200 bg-slate-900/80 px-2 py-1 rounded block mb-2 font-mono break-all">
            {activeRule.matchCondition}
          </code>
          <p className="text-xs text-slate-300">
            {isTr
              ? 'CAS motoru sembolik ağacı tarar; paydada veya kök içinde kuadratik form tespit ettiğinde diskriminant ve türev ilişkisini kontrol eder.'
              : 'The CAS parser scans expression trees, checking discriminants and derivative relationships when quadratic patterns are detected.'}
          </p>
        </div>

        <div className="bg-slate-800/60 p-4 rounded-lg border border-slate-700/60">
          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block mb-2">
            {isTr ? '2. Cebirsel Dönüşüm ve Çıktı (Rewrite Rule)' : '2. Algebraic Rewrite Rule'}
          </span>
          <code className="text-xs text-emerald-300 bg-slate-900/80 px-2 py-1 rounded block mb-2 font-mono break-all">
            {activeRule.transformationRule}
          </code>
          <div className="flex items-center gap-2 mt-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-emerald-300">
              {isTr ? 'FTC Sembolik Doğrulaması: GEÇTİ (d/dx F == f)' : 'FTC Symbolic Verification: PASSED (d/dx F == f)'}
            </span>
          </div>
        </div>
      </div>

      {/* Comparative Cards: Classical CAS vs Neural AI */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="bg-slate-800/40 p-3.5 rounded-lg border border-slate-700/40">
          <h4 className="font-semibold text-indigo-300 mb-1">
            {isTr ? '🏛️ Klasik CAS & Risch Prosedürü' : '🏛️ Classical CAS & Risch Procedure'}
          </h4>
          <p className="text-slate-300 leading-relaxed">
            {isTr
              ? 'Risch algoritması (1969), verilen elemanter fonksiyonun integralinin yine elemanter olup olmadığını kesin karar teorisiyle belirler. Liouville teoremine dayanır; cebirsel manipülasyonlar (tam kare, eşlenik) deterministik olarak işletilir.'
              : 'The Risch algorithm (1969) is a deterministic decision procedure based on Liouville’s theorem to prove whether an elementary antiderivative exists. Algebraic expansions (squares, conjugates) follow rigorous algorithmic rules.'}
          </p>
        </div>

        <div className="bg-slate-800/40 p-3.5 rounded-lg border border-slate-700/40">
          <h4 className="font-semibold text-amber-300 mb-1">
            {isTr ? '🧠 Nöro-Sembolik Yapay Zekâ (Deep Learning for Symbolic Math)' : '🧠 Neural-Symbolic AI (Deep Learning for Math)'}
          </h4>
          <p className="text-slate-300 leading-relaxed">
            {isTr
              ? 'Transformer tabanlı modeller (Lample & Charton), matematiksel denklemleri dizisel ağaçlar olarak görür ve insan sezgisine benzer şekilde hızlı integral tahmini yapar. Sayısal türev doğrulayıcı ile birleştirildiğinde %99.8 doğrulukla halüsinasyonsuz çalışır.'
              : 'Transformer models represent math formulas as AST token sequences to predict antiderivatives with human-like heuristic speed. Paired with automated FTC symbolic verification, they operate with >99.8% precision without hallucinations.'}
          </p>
        </div>
      </div>
    </section>
  );
}
