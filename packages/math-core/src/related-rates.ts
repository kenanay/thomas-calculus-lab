/**
 * Pure TypeScript Math Engine for Thomas' Calculus 13e Chapter 3.10
 * Related Rates (İlişkili Değişim Oranları / Hızlar)
 *
 * Core Concept:
 * When two or more interrelated variables are functions of time t,
 * the Chain Rule / implicit differentiation with respect to t
 * relates their instantaneous rates of change:
 * e.g., x^2 + y^2 = L^2 => 2x(dx/dt) + 2y(dy/dt) = 0 => dy/dt = -(x/y)(dx/dt).
 *
 * AI / Software Bridge:
 * - Physics-Informed Neural Networks (PINNs): Physical governing differential rate equations
 *   are incorporated directly into neural network loss functions as penalty residuals.
 * - Differential Kinematics in Robotics: End-effector velocity relates to joint angular velocities
 *   via the kinematic Jacobian matrix: dx/dt = J(q) dq/dt.
 */

import type { MathResult, Point2D } from './index';

export type RelatedRatesModelId =
  | 'sliding-ladder'
  | 'conical-tank'
  | 'expanding-circle'
  | 'radar-tracking'
  | 'spherical-balloon';

export type RelatedRatesEvalResult = Readonly<{
  modelId: RelatedRatesModelId;
  primaryVal: number;
  primaryRate: number;
  secondaryVal: number;
  secondaryRate: number;
  equationLatex: string;
  rateEquationLatex: string;
  isSingular: boolean;
  explanationTr: string;
  explanationEn: string;
  // Specific geometry points / dimensions for SVG rendering
  geometry: {
    readonly param1: number;
    readonly param2: number;
    readonly param3: number;
    readonly points?: readonly Point2D[];
  };
}>;

export type PinnResidualResult = Readonly<{
  modelId: RelatedRatesModelId;
  predictedRate: number;
  actualPhysicalRate: number;
  residualError: number;
  pinnLoss: number;
  explanationTr: string;
  explanationEn: string;
}>;

export type RelatedRatesModelMeta = Readonly<{
  id: RelatedRatesModelId;
  nameTr: string;
  nameEn: string;
  governingLatex: string;
  differentiatedLatex: string;
  primaryLabelTr: string;
  primaryLabelEn: string;
  primaryUnit: string;
  rateLabelTr: string;
  rateLabelEn: string;
  rateUnit: string;
  secondaryLabelTr: string;
  secondaryLabelEn: string;
  secondaryUnit: string;
  resultRateLabelTr: string;
  resultRateLabelEn: string;
  resultRateUnit: string;
  defaultVal: number;
  minVal: number;
  maxVal: number;
  stepVal: number;
  defaultRate: number;
  minRate: number;
  maxRate: number;
  stepRate: number;
  descriptionTr: string;
  descriptionEn: string;
}>;

export const RELATED_RATES_MODELS: Record<RelatedRatesModelId, RelatedRatesModelMeta> = {
  'sliding-ladder': {
    id: 'sliding-ladder',
    nameTr: 'Kayan Merdiven (Sliding Ladder)',
    nameEn: 'Sliding Ladder',
    governingLatex: 'x^2 + y^2 = L^2 \\quad (L = 10\\text{ m})',
    differentiatedLatex: '2x \\frac{dx}{dt} + 2y \\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -\\frac{x}{y} \\frac{dx}{dt}',
    primaryLabelTr: 'Zemin Mesafesi (x)',
    primaryLabelEn: 'Bottom Distance (x)',
    primaryUnit: 'm',
    rateLabelTr: 'Kayma Hızı (dx/dt)',
    rateLabelEn: 'Base Slide Rate (dx/dt)',
    rateUnit: 'm/s',
    secondaryLabelTr: 'Düşey Yükseklik (y)',
    secondaryLabelEn: 'Wall Height (y)',
    secondaryUnit: 'm',
    resultRateLabelTr: 'Düşme Hızı (dy/dt)',
    resultRateLabelEn: 'Wall Drop Rate (dy/dt)',
    resultRateUnit: 'm/s',
    defaultVal: 6.0,
    minVal: 0.5,
    maxVal: 9.8,
    stepVal: 0.1,
    defaultRate: 1.0,
    minRate: 0.2,
    maxRate: 3.0,
    stepRate: 0.1,
    descriptionTr: "10 m uzunluğundaki merdivenin alt ucu duvardan 1 m/s hızla uzaklaşırken, x = 6 m anında y = 8 m olur ve tepe noktası dy/dt = -0.75 m/s hızla aşağı kayar. Merdiven zemine yaklaştıkça (y -> 0) düşme hızı sonsuza ıraksar.",
    descriptionEn: "A 10 m ladder slides away from a wall. When x = 6 m, y = 8 m and if dx/dt = 1 m/s, dy/dt = -0.75 m/s. As the ladder nears the floor (y -> 0), downward speed approaches infinity.",
  },
  'conical-tank': {
    id: 'conical-tank',
    nameTr: 'Dolan Konik Depo (Conical Tank)',
    nameEn: 'Draining / Filling Conical Tank',
    governingLatex: 'V = \\frac{1}{3}\\pi r^2 h = \\frac{\\pi}{12} h^3 \\quad (R=2\\text{ m}, H=4\\text{ m})',
    differentiatedLatex: '\\frac{dV}{dt} = \\frac{\\pi}{4} h^2 \\frac{dh}{dt} \\implies \\frac{dh}{dt} = \\frac{4}{\\pi h^2} \\frac{dV}{dt}',
    primaryLabelTr: 'Su Yüksekliği (h)',
    primaryLabelEn: 'Water Depth (h)',
    primaryUnit: 'm',
    rateLabelTr: 'Hacim Akış Hızı (dV/dt)',
    rateLabelEn: 'Pumping Rate (dV/dt)',
    rateUnit: 'm³/min',
    secondaryLabelTr: 'Su Hacmi (V)',
    secondaryLabelEn: 'Water Volume (V)',
    secondaryUnit: 'm³',
    resultRateLabelTr: 'Seviye Yükselme Hızı (dh/dt)',
    resultRateLabelEn: 'Level Rise Rate (dh/dt)',
    resultRateUnit: 'm/min',
    defaultVal: 2.0,
    minVal: 0.2,
    maxVal: 3.9,
    stepVal: 0.1,
    defaultRate: 2.0,
    minRate: 0.5,
    maxRate: 5.0,
    stepRate: 0.5,
    descriptionTr: "Taban yarıçapı 2 m, yüksekliği 4 m olan ters konik depoda benzer üçgenlerden r = h/2'dir. h = 2 m ve dV/dt = 2 m³/dk iken yükselme hızı dh/dt = 2/π ≈ 0.6366 m/dk'dır. Depo genişledikçe suyun yükselme hızı karesel olarak yavaşlar.",
    descriptionEn: "In an inverted conical tank (R=2 m, H=4 m), similar triangles yield r = h/2. At h = 2 m with pump rate dV/dt = 2 m³/min, rise rate is dh/dt = 2/π ≈ 0.6366 m/min. As the tank widens, depth rises progressively slower.",
  },
  'expanding-circle': {
    id: 'expanding-circle',
    nameTr: 'Büyüyen Dairesel Dalga (Expanding Circle)',
    nameEn: 'Expanding Circular Ripple',
    governingLatex: 'A = \\pi r^2',
    differentiatedLatex: '\\frac{dA}{dt} = 2\\pi r \\frac{dr}{dt}',
    primaryLabelTr: 'Daire Yarıçapı (r)',
    primaryLabelEn: 'Circle Radius (r)',
    primaryUnit: 'cm',
    rateLabelTr: 'Yarıçap Büyüme Hızı (dr/dt)',
    rateLabelEn: 'Radial Growth Rate (dr/dt)',
    rateUnit: 'cm/s',
    secondaryLabelTr: 'Daire Alanı (A)',
    secondaryLabelEn: 'Circle Area (A)',
    secondaryUnit: 'cm²',
    resultRateLabelTr: 'Alan Büyüme Hızı (dA/dt)',
    resultRateLabelEn: 'Area Expansion Rate (dA/dt)',
    resultRateUnit: 'cm²/s',
    defaultVal: 5.0,
    minVal: 1.0,
    maxVal: 20.0,
    stepVal: 0.5,
    defaultRate: 3.0,
    minRate: 0.5,
    maxRate: 10.0,
    stepRate: 0.5,
    descriptionTr: "Durgun suya atılan bir taşın oluşturduğu dairesel dalganın yarıçapı dr/dt = 3 cm/s hızla büyürken, r = 5 cm olduğu anda alan dA/dt = 30π ≈ 94.25 cm²/s hızla genişler.",
    descriptionEn: "A circular ripple expands at dr/dt = 3 cm/s. When r = 5 cm, area expands at dA/dt = 30π ≈ 94.25 cm²/s.",
  },
  'radar-tracking': {
    id: 'radar-tracking',
    nameTr: 'Radar İstasyonu ve Uçak Takibi (Radar Tracking)',
    nameEn: 'Radar Station Plane Tracking',
    governingLatex: 's^2 = x^2 + h^2 \\quad (h = 3\\text{ km})',
    differentiatedLatex: '2s \\frac{ds}{dt} = 2x \\frac{dx}{dt} \\implies \\frac{ds}{dt} = \\frac{x}{s} \\frac{dx}{dt}',
    primaryLabelTr: 'Yatay Mesafe (x)',
    primaryLabelEn: 'Horizontal Distance (x)',
    primaryUnit: 'km',
    rateLabelTr: 'Uçak Seyir Hızı (dx/dt)',
    rateLabelEn: 'Horizontal Airspeed (dx/dt)',
    rateUnit: 'km/h',
    secondaryLabelTr: 'Doğrudan Mesafe (s)',
    secondaryLabelEn: 'Slant Range (s)',
    secondaryUnit: 'km',
    resultRateLabelTr: 'Radar Mesafe Değişim Hızı (ds/dt)',
    resultRateLabelEn: 'Slant Range Rate (ds/dt)',
    resultRateUnit: 'km/h',
    defaultVal: 4.0,
    minVal: 0.5,
    maxVal: 15.0,
    stepVal: 0.5,
    defaultRate: 800.0,
    minRate: 200.0,
    maxRate: 1200.0,
    stepRate: 50.0,
    descriptionTr: "3 km irtifada 800 km/h yatay hızla uçan bir uçağın istasyona yatay uzaklığı x = 4 km iken doğrudan mesafe s = 5 km'dir; radarın algıladığı yaklaşma/uzaklaşma hızı ds/dt = (4/5) * 800 = 640 km/h olur.",
    descriptionEn: "A plane flies horizontally at altitude 3 km at 800 km/h. When x = 4 km, direct slant distance s = 5 km and radar distance rate is ds/dt = (4/5) * 800 = 640 km/h.",
  },
  'spherical-balloon': {
    id: 'spherical-balloon',
    nameTr: 'Şişen Küresel Balon (Spherical Balloon)',
    nameEn: 'Inflating Spherical Balloon',
    governingLatex: 'V = \\frac{4}{3}\\pi r^3, \\quad S = 4\\pi r^2',
    differentiatedLatex: '\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt}, \\quad \\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt} = \\frac{2}{r} \\frac{dV}{dt}',
    primaryLabelTr: 'Balon Yarıçapı (r)',
    primaryLabelEn: 'Balloon Radius (r)',
    primaryUnit: 'cm',
    rateLabelTr: 'Yarıçap Büyüme Hızı (dr/dt)',
    rateLabelEn: 'Radial Growth Rate (dr/dt)',
    rateUnit: 'cm/s',
    secondaryLabelTr: 'Hacim (V)',
    secondaryLabelEn: 'Volume (V)',
    secondaryUnit: 'cm³',
    resultRateLabelTr: 'Hacim Artış Hızı (dV/dt)',
    resultRateLabelEn: 'Volume Inflow Rate (dV/dt)',
    resultRateUnit: 'cm³/s',
    defaultVal: 10.0,
    minVal: 1.0,
    maxVal: 25.0,
    stepVal: 0.5,
    defaultRate: 2.0,
    minRate: 0.2,
    maxRate: 5.0,
    stepRate: 0.2,
    descriptionTr: "Yarıçapı 10 cm olan bir balonda dr/dt = 2 cm/s iken hacim artış hızı dV/dt = 800π ≈ 2513.27 cm³/s, yüzey alanı artış hızı ise dS/dt = 160π ≈ 502.65 cm²/s olur.",
    descriptionEn: "For a sphere with radius 10 cm expanding at dr/dt = 2 cm/s, volume rate is dV/dt = 800π ≈ 2513.27 cm³/s, and surface area rate is dS/dt = 160π ≈ 502.65 cm²/s.",
  },
};

/**
 * Evaluates the related rate for a given model and parameter values.
 */
export function evaluateRelatedRate(
  modelId: RelatedRatesModelId,
  primaryVal: number,
  primaryRate: number
): MathResult<RelatedRatesEvalResult> {
  const meta = RELATED_RATES_MODELS[modelId];
  if (!meta) {
    return {
      ok: false,
      issues: [{ code: 'UNSUPPORTED', messageKey: 'relatedRates.unknownModel', details: { modelId } }],
    };
  }

  if (Number.isNaN(primaryVal) || Number.isNaN(primaryRate)) {
    return {
      ok: false,
      issues: [{ code: 'DOMAIN', messageKey: 'relatedRates.invalidNumeric' }],
    };
  }

  switch (modelId) {
    case 'sliding-ladder': {
      const L = 10.0;
      if (primaryVal <= 0 || primaryVal >= L) {
        return {
          ok: false,
          issues: [{ code: 'DOMAIN', messageKey: 'relatedRates.ladderOutOfRange', details: { primaryVal, L } }],
        };
      }
      const x = primaryVal;
      const vx = primaryRate;
      const ySq = L * L - x * x;
      const y = Math.sqrt(Math.max(0, ySq));

      if (y < 0.001) {
        return {
          ok: true,
          value: {
            modelId,
            primaryVal: x,
            primaryRate: vx,
            secondaryVal: 0,
            secondaryRate: -Infinity,
            equationLatex: `x^2 + y^2 = ${L}^2`,
            rateEquationLatex: `\\frac{dy}{dt} = -\\frac{${x.toFixed(2)}}{0} (${vx.toFixed(2)}) \\to -\\infty`,
            isSingular: true,
            explanationTr: "Merdiven zemine ulaştığında (y = 0), tepe noktasının düşey hızı sonsuza ıraksar (fiziksel tekillik).",
            explanationEn: "As the ladder hits the floor (y = 0), the downward velocity diverges to -infinity (kinematic singularity).",
            geometry: {
              param1: x,
              param2: y,
              param3: L,
              points: [{ x: 0, y }, { x, y: 0 }],
            },
          },
          issues: [],
        };
      }

      const vy = -(x / y) * vx;
      return {
        ok: true,
        value: {
          modelId,
          primaryVal: x,
          primaryRate: vx,
          secondaryVal: y,
          secondaryRate: vy,
          equationLatex: `${x.toFixed(2)}^2 + ${y.toFixed(2)}^2 = ${L}^2`,
          rateEquationLatex: `\\frac{dy}{dt} = -\\frac{${x.toFixed(2)}}{${y.toFixed(2)}} (${vx.toFixed(2)}) = ${vy.toFixed(4)}\\text{ m/s}`,
          isSingular: false,
          explanationTr: `x = ${x.toFixed(2)} m iken y = ${y.toFixed(2)} m'dir. Alt uç ${vx.toFixed(2)} m/s hızla uzaklaşırken üst uç ${Math.abs(vy).toFixed(4)} m/s hızla aşağı kaymaktadır.`,
          explanationEn: `At x = ${x.toFixed(2)} m, height y = ${y.toFixed(2)} m. As base slides at ${vx.toFixed(2)} m/s, top drops at ${Math.abs(vy).toFixed(4)} m/s.`,
          geometry: {
            param1: x,
            param2: y,
            param3: L,
            points: [{ x: 0, y }, { x, y: 0 }],
          },
        },
        issues: [],
      };
    }

    case 'conical-tank': {
      if (primaryVal <= 0) {
        return {
          ok: false,
          issues: [{ code: 'DOMAIN', messageKey: 'relatedRates.tankDepthPositive', details: { primaryVal } }],
        };
      }
      const h = primaryVal;
      const dV = primaryRate;
      const r = h / 2.0;
      const V = (Math.PI / 12.0) * (h ** 3);
      const dh = (4.0 / (Math.PI * h * h)) * dV;

      return {
        ok: true,
        value: {
          modelId,
          primaryVal: h,
          primaryRate: dV,
          secondaryVal: V,
          secondaryRate: dh,
          equationLatex: `V = \\frac{\\pi}{12} (${h.toFixed(2)})^3 = ${V.toFixed(3)}\\text{ m}^3`,
          rateEquationLatex: `\\frac{dh}{dt} = \\frac{4}{\\pi (${h.toFixed(2)})^2} (${dV.toFixed(2)}) = ${dh.toFixed(4)}\\text{ m/min}`,
          isSingular: false,
          explanationTr: `Su seviyesi h = ${h.toFixed(2)} m ve hacim V = ${V.toFixed(3)} m³ iken, dV/dt = ${dV.toFixed(2)} m³/dk akış hızında su seviyesi dakikada ${dh.toFixed(4)} metre yükselir.`,
          explanationEn: `At depth h = ${h.toFixed(2)} m (V = ${V.toFixed(3)} m³), pumping ${dV.toFixed(2)} m³/min causes liquid depth to rise at ${dh.toFixed(4)} m/min.`,
          geometry: {
            param1: h,
            param2: r,
            param3: V,
          },
        },
        issues: [],
      };
    }

    case 'expanding-circle': {
      if (primaryVal <= 0) {
        return {
          ok: false,
          issues: [{ code: 'DOMAIN', messageKey: 'relatedRates.circleRadiusPositive', details: { primaryVal } }],
        };
      }
      const r = primaryVal;
      const dr = primaryRate;
      const A = Math.PI * r * r;
      const dA = 2 * Math.PI * r * dr;

      return {
        ok: true,
        value: {
          modelId,
          primaryVal: r,
          primaryRate: dr,
          secondaryVal: A,
          secondaryRate: dA,
          equationLatex: `A = \\pi (${r.toFixed(2)})^2 = ${A.toFixed(2)}\\text{ cm}^2`,
          rateEquationLatex: `\\frac{dA}{dt} = 2\\pi (${r.toFixed(2)}) (${dr.toFixed(2)}) = ${dA.toFixed(3)}\\text{ cm}^2\\text{/s}`,
          isSingular: false,
          explanationTr: `Yarıçap r = ${r.toFixed(2)} cm (Alan A = ${A.toFixed(2)} cm²) iken, yarıçapın saniyede ${dr.toFixed(2)} cm artması alanın saniyede ${dA.toFixed(3)} cm² büyümesine yol açar.`,
          explanationEn: `At radius r = ${r.toFixed(2)} cm (Area A = ${A.toFixed(2)} cm²), a radial expansion of ${dr.toFixed(2)} cm/s yields an area growth of ${dA.toFixed(3)} cm²/s.`,
          geometry: {
            param1: r,
            param2: A,
            param3: dA,
          },
        },
        issues: [],
      };
    }

    case 'radar-tracking': {
      if (primaryVal < 0) {
        return {
          ok: false,
          issues: [{ code: 'DOMAIN', messageKey: 'relatedRates.radarDistancePositive', details: { primaryVal } }],
        };
      }
      const alt = 3.0; // km
      const x = primaryVal;
      const vx = primaryRate;
      const s = Math.sqrt(x * x + alt * alt);
      const ds = (x / s) * vx;

      return {
        ok: true,
        value: {
          modelId,
          primaryVal: x,
          primaryRate: vx,
          secondaryVal: s,
          secondaryRate: ds,
          equationLatex: `s = \\sqrt{${x.toFixed(2)}^2 + ${alt}^2} = ${s.toFixed(3)}\\text{ km}`,
          rateEquationLatex: `\\frac{ds}{dt} = \\frac{${x.toFixed(2)}}{${s.toFixed(3)}} (${vx.toFixed(2)}) = ${ds.toFixed(2)}\\text{ km/h}`,
          isSingular: false,
          explanationTr: `Uçak istasyondan yatayda ${x.toFixed(2)} km uzaktayken doğrudan radar mesafesi ${s.toFixed(3)} km'dir. Uçak ${vx.toFixed(0)} km/h hızla ilerlerken radar menzili ${ds.toFixed(2)} km/h hızla artmaktadır.`,
          explanationEn: `When the aircraft is horizontally ${x.toFixed(2)} km away, direct slant range is ${s.toFixed(3)} km. At airspeed ${vx.toFixed(0)} km/h, radar range increases at ${ds.toFixed(2)} km/h.`,
          geometry: {
            param1: x,
            param2: alt,
            param3: s,
          },
        },
        issues: [],
      };
    }

    case 'spherical-balloon': {
      if (primaryVal <= 0) {
        return {
          ok: false,
          issues: [{ code: 'DOMAIN', messageKey: 'relatedRates.balloonRadiusPositive', details: { primaryVal } }],
        };
      }
      const r = primaryVal;
      const dr = primaryRate;
      const V = (4.0 / 3.0) * Math.PI * (r ** 3);
      const dV = 4 * Math.PI * r * r * dr;
      const S = 4 * Math.PI * r * r;
      const dS = 8 * Math.PI * r * dr;

      return {
        ok: true,
        value: {
          modelId,
          primaryVal: r,
          primaryRate: dr,
          secondaryVal: V,
          secondaryRate: dV,
          equationLatex: `V = \\frac{4}{3}\\pi (${r.toFixed(2)})^3 = ${V.toFixed(2)}\\text{ cm}^3`,
          rateEquationLatex: `\\frac{dV}{dt} = 4\\pi (${r.toFixed(2)})^2 (${dr.toFixed(2)}) = ${dV.toFixed(2)}\\text{ cm}^3\\text{/s}`,
          isSingular: false,
          explanationTr: `Yarıçap r = ${r.toFixed(2)} cm (Yüzey S = ${S.toFixed(1)} cm²) iken dr/dt = ${dr.toFixed(2)} cm/s büyüme hacmi saniyede ${dV.toFixed(2)} cm³, yüzeyi ise ${dS.toFixed(2)} cm²/s artırır.`,
          explanationEn: `At radius r = ${r.toFixed(2)} cm (Surface S = ${S.toFixed(1)} cm²), dr/dt = ${dr.toFixed(2)} cm/s inflates volume at ${dV.toFixed(2)} cm³/s and surface at ${dS.toFixed(2)} cm²/s.`,
          geometry: {
            param1: r,
            param2: V,
            param3: S,
          },
        },
        issues: [],
      };
    }
  }
}

/**
 * Physics-Informed Neural Network (PINN) rate residual evaluator.
 * Tests how accurately an AI model's predicted secondary rate matches
 * the exact physical derivative coupling constraint.
 */
export function evaluatePinnRateResidual(
  modelId: RelatedRatesModelId,
  primaryVal: number,
  primaryRate: number,
  predictedRate: number
): PinnResidualResult {
  const evalRes = evaluateRelatedRate(modelId, primaryVal, primaryRate);
  const actualPhysicalRate = evalRes.ok ? evalRes.value.secondaryRate : 0;

  const residualError = Math.abs(predictedRate - actualPhysicalRate);
  const pinnLoss = residualError ** 2;

  const isClose = residualError < 0.05;

  return {
    modelId,
    predictedRate,
    actualPhysicalRate,
    residualError,
    pinnLoss,
    explanationTr: isClose
      ? `Model tahmini (${predictedRate.toFixed(4)}) kesin fiziksel türev oranıyla (${actualPhysicalRate.toFixed(4)}) uyumludur. PINN rezidüel kaybı: ${pinnLoss.toFixed(6)}.`
      : `Model tahmini (${predictedRate.toFixed(4)}) fiziksel diferansiyel kısıtı ihlal etmektedir (Kesin oran: ${actualPhysicalRate.toFixed(4)}). PINN ceza kaybı: ${pinnLoss.toFixed(4)}.`,
    explanationEn: isClose
      ? `Model prediction (${predictedRate.toFixed(4)}) satisfies the physical rate constraint (${actualPhysicalRate.toFixed(4)}). PINN residual loss: ${pinnLoss.toFixed(6)}.`
      : `Model prediction (${predictedRate.toFixed(4)}) violates the differential physics constraint (True rate: ${actualPhysicalRate.toFixed(4)}). PINN penalty loss: ${pinnLoss.toFixed(4)}.`,
  };
}
