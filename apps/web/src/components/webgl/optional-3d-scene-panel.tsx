'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const LazyMathWebglViewer = dynamic(
  () => import('./math-webgl-viewer').then((mod) => mod.MathWebglViewer),
  { ssr: false }
);

export interface Optional3DScenePanelProps {
  readonly sceneFile: string;
  readonly locale: 'tr' | 'en';
  readonly title: string;
  readonly caption: string;
  readonly scaleFactor?: number;
}

export function Optional3DScenePanel({
  sceneFile,
  locale,
  title,
  caption,
  scaleFactor = 1.0
}: Optional3DScenePanelProps) {
  const [open, setOpen] = useState(false);
  const isTr = locale === 'tr';

  return (
    <section
      aria-label={title}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300">
            {isTr ? 'SEÇMELİ 3B WEBGL · BLENDER→GLB' : 'OPTIONAL 3D WEBGL · BLENDER→GLB'}
          </span>
          <h2 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-slate-100">
            {title}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {isTr
              ? 'Yalnızca açıldığında yüklenir (lazy-load). 3B sahne görsel sezgi içindir; tek başına matematiksel ispat değildir.'
              : 'Lazy-loaded only when opened. The 3D scene supports geometric intuition and is not a standalone mathematical proof.'}
          </p>
        </div>

        <button
          type="button"
          data-testid="toggle-3d-glb-scene"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-xl border border-cyan-700 bg-cyan-700 px-4 py-2 text-xs font-semibold text-white transition hover:bg-cyan-800"
        >
          {open
            ? isTr
              ? '3B WebGL Sahnesini Kapat'
              : 'Hide 3D WebGL Scene'
            : isTr
              ? '3B WebGL (.glb) Sahnesini Aç'
              : 'Open 3D WebGL (.glb) Scene'}
        </button>
      </div>

      {open ? (
        <div className="mt-4">
          <LazyMathWebglViewer
            sceneFile={sceneFile}
            locale={locale}
            title={title}
            caption={caption}
            scaleFactor={scaleFactor}
          />
        </div>
      ) : null}
    </section>
  );
}
