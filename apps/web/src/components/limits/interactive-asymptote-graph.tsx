'use client';

import type {InfinityAsymptoteModelId, Point2D} from '@calculus/math-core';
import {
  INFINITY_ASYMPTOTE_CATALOG,
  sampleInfinityAsymptoteCurve
} from '@calculus/math-core';

type InteractiveAsymptoteGraphProps = Readonly<{
  locale: string;
  selectedModel: InfinityAsymptoteModelId;
  magnitude: number;
}>;

export function InteractiveAsymptoteGraph({
  locale,
  selectedModel,
  magnitude
}: InteractiveAsymptoteGraphProps) {
  const isTr = locale === 'tr';
  const model = INFINITY_ASYMPTOTE_CATALOG[selectedModel];
  const [xMin, xMax] = model.xRange;
  const [yMin, yMax] = model.yRange;
  const width = 600;
  const height = 420;
  const padding = 48;
  const sx = (x: number) => padding + ((x - xMin) / (xMax - xMin)) * (width - 2 * padding);
  const sy = (y: number) => height - padding - ((y - yMin) / (yMax - yMin)) * (height - 2 * padding);
  const points = sampleInfinityAsymptoteCurve(selectedModel, xMin, xMax, 260, Math.max(Math.abs(yMin), Math.abs(yMax)));

  const chunks: string[] = [];
  let current: Point2D[] = [];
  const flush = () => {
    if (current.length > 1) {
      chunks.push(current.map((point, index) => `${index === 0 ? 'M' : 'L'} ${sx(point.x).toFixed(1)} ${sy(point.y).toFixed(1)}`).join(' '));
    }
    current = [];
  };
  for (const point of points) {
    if (point === null) flush();
    else current.push(point);
  }
  flush();

  const asymptotePath = model.endAsymptote.kind === 'horizontal'
    ? `M ${sx(xMin)} ${sy(model.endAsymptote.value)} L ${sx(xMax)} ${sy(model.endAsymptote.value)}`
    : `M ${sx(xMin)} ${sy(model.endAsymptote.slope * xMin + model.endAsymptote.intercept)} L ${sx(xMax)} ${sy(model.endAsymptote.slope * xMax + model.endAsymptote.intercept)}`;

  return (
    <div className="limit-graph-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="limit-svg-canvas"
        role="img"
        aria-label={isTr
          ? `${model.nameTr} grafiği; fonksiyon eğrisi düz çizgi, asimptotlar kesikli çizgidir.`
          : `${model.nameEn} graph; the function is solid and asymptotes are dashed.`}
      >
        <defs>
          <clipPath id="infinity-plot-clip">
            <rect x={padding} y={padding} width={width - 2 * padding} height={height - 2 * padding} />
          </clipPath>
        </defs>
        {[-6, -4, -2, 0, 2, 4, 6].filter((x) => x >= xMin && x <= xMax).map((x) => (
          <g key={`x-${x}`}>
            <line x1={sx(x)} x2={sx(x)} y1={padding} y2={height - padding} stroke="rgba(255,255,255,.08)" />
            <text x={sx(x)} y={height - padding + 18} fill="#94a3b8" textAnchor="middle" fontSize="11">{x}</text>
          </g>
        ))}
        {[-4, -2, 0, 2, 4, 6].filter((y) => y >= yMin && y <= yMax).map((y) => (
          <g key={`y-${y}`}>
            <line x1={padding} x2={width - padding} y1={sy(y)} y2={sy(y)} stroke="rgba(255,255,255,.08)" />
            <text x={padding - 8} y={sy(y) + 4} fill="#94a3b8" textAnchor="end" fontSize="11">{y}</text>
          </g>
        ))}
        <line x1={padding} x2={width - padding} y1={sy(0)} y2={sy(0)} stroke="#64748b" />
        <line x1={sx(0)} x2={sx(0)} y1={padding} y2={height - padding} stroke="#64748b" />
        <g clipPath="url(#infinity-plot-clip)">
          <path d={asymptotePath} fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="8 6" />
          {model.verticalAsymptote !== null && (
            <line
              x1={sx(model.verticalAsymptote)}
              x2={sx(model.verticalAsymptote)}
              y1={padding}
              y2={height - padding}
              stroke="#fb7185"
              strokeWidth="2"
              strokeDasharray="8 6"
            />
          )}
          {chunks.map((path, index) => (
            <path key={index} d={path} fill="none" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
          ))}
        </g>
        <text x={width - padding} y={padding - 12} fill="#fbbf24" textAnchor="end" fontSize="12">
          {isTr ? 'kesikli: asimptot' : 'dashed: asymptote'}
        </text>
      </svg>
      <p className="visual-note">
        {isTr
          ? `Tablo ±${magnitude} değerini hesaplar; grafik okunabilirlik için sabit pencerede dalları ve asimptotları gösterir. Kesikli çizgi ispat değildir.`
          : `The table evaluates ±${magnitude}; the graph keeps a fixed readable window for branches and asymptotes. A dashed line is not a proof.`}
      </p>
    </div>
  );
}
