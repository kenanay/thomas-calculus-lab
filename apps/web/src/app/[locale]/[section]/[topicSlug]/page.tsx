import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';

import {DivergenceTheoremLab} from '@/components/divergence-theorem/divergence-theorem-lab';
import {StokesTheoremLab} from '@/components/stokes-theorem/stokes-theorem-lab';
import {SurfaceIntegralsLab} from '@/components/surface-integrals/surface-integrals-lab';
import {SurfacesAndAreaLab} from '@/components/surfaces-and-area/surfaces-and-area-lab';
import {GreensTheoremLab} from '@/components/greens-theorem/greens-theorem-lab';
import {PathIndependencePotentialLab} from '@/components/path-independence-potential/path-independence-potential-lab';
import {VectorFieldsWorkFluxLab} from '@/components/vector-fields-work-flux/vector-fields-work-flux-lab';
import {LineIntegralsLab} from '@/components/line-integrals/line-integrals-lab';
import {MultipleIntegralSubstitutionsLab} from '@/components/multiple-integral-substitutions/multiple-integral-substitutions-lab';
import {TripleCylindricalSphericalLab} from '@/components/triple-cylindrical-spherical/triple-cylindrical-spherical-lab';
import {MomentsCenters3DLab} from '@/components/moments-centers-3d/moments-centers-3d-lab';
import {TripleIntegralsRectangularLab} from '@/components/triple-integrals-rectangular/triple-integrals-rectangular-lab';
import {DoubleIntegralsPolarLab} from '@/components/double-integrals-polar/double-integrals-polar-lab';
import {AreaDoubleIntegrationLab} from '@/components/area-double-integration/area-double-integration-lab';
import {DoubleIntegralsGeneralLab} from '@/components/double-integrals-general/double-integrals-general-lab';
import {DoubleIntegralsRectanglesLab} from '@/components/double-integrals-rectangles/double-integrals-rectangles-lab';
import {ConstrainedPartialsLab} from '@/components/constrained-partials/constrained-partials-lab';
import {TaylorTwoVariablesLab} from '@/components/taylor-two-variables/taylor-two-variables-lab';
import {LagrangeMultipliersLab} from '@/components/lagrange-multipliers/lagrange-multipliers-lab';
import {MultivariableExtremaLab} from '@/components/multivariable-extrema/multivariable-extrema-lab';
import {TangentPlanesLab} from '@/components/tangent-planes/tangent-planes-lab';
import {DirectionalGradientLab} from '@/components/directional-gradient/directional-gradient-lab';
import {MultivariableChainRuleLab} from '@/components/multivariable-chain-rule/multivariable-chain-rule-lab';
import {PartialDerivativesLab} from '@/components/partial-derivatives/partial-derivatives-lab';
import {MultivariableLimitsLab} from '@/components/multivariable-limits/multivariable-limits-lab';
import {MultivariableFunctionsLab} from '@/components/multivariable-functions/multivariable-functions-lab';
import {PolarKinematicsLab} from '@/components/polar-kinematics/polar-kinematics-lab';
import {AccelerationComponentsLab} from '@/components/acceleration-components/acceleration-components-lab';
import {SpaceArcLengthLab} from '@/components/space-arc-length/space-arc-length-lab';
import {CurvatureLab} from '@/components/curvature/curvature-lab';
import {ProjectileMotionLab} from '@/components/projectile-motion/projectile-motion-lab';
import {SpaceCurvesLab} from '@/components/space-curves/space-curves-lab';
import {QuadricSurfacesLab} from '@/components/quadric-surfaces/quadric-surfaces-lab';
import {LinesPlanesLab} from '@/components/lines-planes/lines-planes-lab';
import {CrossProductLab} from '@/components/cross-product/cross-product-lab';
import {DotProductLab} from '@/components/dot-product/dot-product-lab';
import {SpaceVectorsLab} from '@/components/space-vectors/space-vectors-lab';
import {SpaceCoordinatesLab} from '@/components/space-coordinates/space-coordinates-lab';
import {PolarConicsLab} from '@/components/polar-conics/polar-conics-lab';
import {ConicSectionsLab} from '@/components/conic-sections/conic-sections-lab';
import {PolarAreasLengthsLab} from '@/components/polar-areas-lengths/polar-areas-lengths-lab';
import {PolarGraphingLab} from '@/components/polar-graphing/polar-graphing-lab';
import {PolarCoordinatesLab} from '@/components/polar-coordinates/polar-coordinates-lab';
import {ParametricCalculusLab} from '@/components/parametric-calculus/parametric-calculus-lab';
import {ParametricCurvesLab} from '@/components/parametric-curves/parametric-curves-lab';
import {BinomialSeriesLab} from '@/components/binomial-series/binomial-series-lab';
import {TaylorConvergenceLab} from '@/components/taylor-convergence/taylor-convergence-lab';
import {TaylorMaclaurinLab} from '@/components/taylor-maclaurin/taylor-maclaurin-lab';
import {PowerSeriesLab} from '@/components/power-series/power-series-lab';
import {AlternatingSeriesLab} from '@/components/alternating-series/alternating-series-lab';
import {RatioRootTestsLab} from '@/components/ratio-root-tests/ratio-root-tests-lab';
import {ComparisonTestsLab} from '@/components/comparison-tests/comparison-tests-lab';
import {IntegralTestLab} from '@/components/integral-test/integral-test-lab';
import {InfiniteSeriesLab} from '@/components/infinite-series/infinite-series-lab';
import {SequencesLab} from '@/components/sequences/sequences-lab';
import {PhasePlanesLab} from '@/components/phase-planes/phase-planes-lab';
import {AutonomousEquationsLab} from '@/components/autonomous-equations/autonomous-equations-lab';
import {OdeApplicationsLab} from '@/components/ode-applications/ode-applications-lab';
import {FirstOrderLinearLab} from '@/components/first-order-linear/first-order-linear-lab';
import {SlopeFieldsEulerLab} from '@/components/slope-fields-euler/slope-fields-euler-lab';
import {ProbabilityLab} from '@/components/probability/probability-lab';
import {ImproperIntegralsLab} from '@/components/improper-integrals/improper-integrals-lab';
import {NumericalIntegrationLab} from '@/components/numerical-integration/numerical-integration-lab';
import {IntegralTablesCasLab} from '@/components/integral-tables-cas/integral-tables-cas-lab';
import {PartialFractionsLab} from '@/components/partial-fractions/partial-fractions-lab';
import {TrigSubLab} from '@/components/trigonometric-substitutions/trig-sub-lab';
import {TrigIntegralsLab} from '@/components/trigonometric-integrals/trig-integrals-lab';
import {ByPartsLab} from '@/components/integration-by-parts/by-parts-lab';
import {IntegrationLab} from '@/components/basic-integration/integration-lab';
import {ChainRuleLab} from '@/components/chain-rule/chain-rule-lab';
import {CompositionLab} from '@/components/composition/composition-lab';
import {DerivativeLab} from '@/components/derivative/derivative-lab';
import {DerivativeFunctionLab} from '@/components/derivative-function/derivative-function-lab';
import {DifferentiationRulesLab} from '@/components/differentiation-rules/differentiation-rules-lab';
import {ExponentialLab} from '@/components/exponential/exponential-lab';
import {FunctionLab} from '@/components/function/function-lab';
import {GraphingLab} from '@/components/graphing/graphing-lab';
import {ImplicitDifferentiationLab} from '@/components/implicit-differentiation/implicit-differentiation-lab';
import {InverseDerivativesLab} from '@/components/inverse-derivatives/inverse-derivatives-lab';
import {InverseTrigLab} from '@/components/inverse-trig-derivatives/inverse-trig-lab';
import {RelatedRatesLab} from '@/components/related-rates/related-rates-lab';
import {LinearizationLab} from '@/components/linearization/linearization-lab';
import {ExtremeValuesLab} from '@/components/extreme-values/extreme-values-lab';
import {MeanValueLab} from '@/components/mean-value-theorem/mean-value-lab';
import {MonotonicityLab} from '@/components/monotonicity/monotonicity-lab';
import {ConcavityLab} from '@/components/concavity/concavity-lab';
import {LHopitalLab} from '@/components/lhopital/lhopital-lab';
import {AppliedOptimizationLab} from '@/components/applied-optimization/optimization-lab';
import {NewtonLab} from '@/components/newtons-method/newton-lab';
import {AntiderivativesLab} from '@/components/antiderivatives/antiderivatives-lab';
import {FiniteSumsLab} from '@/components/finite-sums/finite-sums-lab';
import {SigmaLab} from '@/components/sigma-notation/sigma-lab';
import {DefiniteIntegralLab} from '@/components/definite-integral/definite-integral-lab';
import {FundamentalTheoremLab} from '@/components/fundamental-theorem/fundamental-theorem-lab';
import {SubstitutionLab} from '@/components/substitution-method/substitution-lab';
import {DefiniteSubAreaLab} from '@/components/definite-substitution-area/definite-sub-area-lab';
import {CrossSectionVolumeLab} from '@/components/cross-section-volume/cross-section-volume-lab';
import {CylindricalShellsLab} from '@/components/cylindrical-shells/cylindrical-shells-lab';
import {ArcLengthLab} from '@/components/arc-length/arc-length-lab';
import {SurfaceAreaLab} from '@/components/surface-area/surface-area-lab';
import {WorkFluidLab} from '@/components/work-fluid/work-fluid-lab';
import {MomentsLab} from '@/components/moments-center-mass/moments-lab';
import {LogarithmLab} from '@/components/logarithm-integral/logarithm-lab';
import {DifferentialLab} from '@/components/exponential-differential/differential-lab';
import {HyperbolicLab} from '@/components/hyperbolic-functions/hyperbolic-lab';
import {GrowthLab} from '@/components/growth-rates/growth-lab';
import {InverseLab} from '@/components/inverse/inverse-lab';
import {ContinuityLab} from '@/components/limits/continuity-lab';
import {InfinityAsymptotesLab} from '@/components/limits/infinity-asymptotes-lab';
import {LimitLab} from '@/components/limits/limit-lab';
import {MatrixLab} from '@/components/matrix/matrix-lab';
import {OneSidedLab} from '@/components/limits/one-sided-lab';
import {PreciseLimitLab} from '@/components/limits/precise-limit-lab';
import {RateOfChangeLab} from '@/components/rate-of-change/rate-of-change-lab';
import {RatesLab} from '@/components/limits/rates-lab';
import {TrigDerivativesLab} from '@/components/trigonometric-derivatives/trigonometric-derivatives-lab';
import {TrigonometryLab} from '@/components/trigonometry/trigonometry-lab';
import {resolveTopicPath, topicStaticParams} from '@/content/topics';
import {isLocale} from '@/i18n/routing';

type TopicPageProps = {
  params: Promise<{locale: string; section: string; topicSlug: string}>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return topicStaticParams();
}

export async function generateMetadata({params}: TopicPageProps): Promise<Metadata> {
  const {locale, section, topicSlug} = await params;
  if (!isLocale(locale)) return {};
  const topic = resolveTopicPath(locale, section, topicSlug);
  if (!topic) return {};

  if (topic.id === 'thomas-16-08-the-divergence-theorem-and-a-unified-theory') {
    const t = await getTranslations({locale, namespace: 'DivergenceTheoremLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-16-07-stokes-theorem') {
    const t = await getTranslations({locale, namespace: 'StokesTheoremLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-16-06-surface-integrals') {
    const t = await getTranslations({locale, namespace: 'SurfaceIntegralsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-16-05-surfaces-and-area') {
    const t = await getTranslations({locale, namespace: 'SurfacesAndAreaLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-16-04-greens-theorem-in-the-plane') {
    const t = await getTranslations({locale, namespace: 'GreensTheoremLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-16-03-path-independence-and-potential-functions') {
    const t = await getTranslations({locale, namespace: 'PathIndependencePotentialLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-16-02-vector-fields-work-circulation-and-flux') {
    const t = await getTranslations({locale, namespace: 'VectorFieldsWorkFluxLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-16-01-line-integrals') {
    const t = await getTranslations({locale, namespace: 'LineIntegralsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-15-08-substitutions-in-multiple-integrals') {
    const t = await getTranslations({locale, namespace: 'MultipleIntegralSubstitutionsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-15-07-triple-integrals-in-cylindrical-and-spherical-coordinates') {
    const t = await getTranslations({locale, namespace: 'TripleCylindricalSphericalLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-15-06-moments-and-centers-of-mass-3d') {
    const t = await getTranslations({locale, namespace: 'MomentsCenters3DLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-15-05-triple-integrals-in-rectangular-coordinates') {
    const t = await getTranslations({locale, namespace: 'TripleIntegralsRectangularLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-15-04-double-integrals-in-polar-form') {
    const t = await getTranslations({locale, namespace: 'DoubleIntegralsPolarLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-15-03-area-by-double-integration') {
    const t = await getTranslations({locale, namespace: 'AreaDoubleIntegrationLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-15-02-double-integrals-over-general-regions') {
    const t = await getTranslations({locale, namespace: 'DoubleIntegralsGeneralLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-15-01-double-and-iterated-integrals-over-rectangles') {
    const t = await getTranslations({locale, namespace: 'DoubleIntegralsRectanglesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-10-partial-derivatives-with-constrained-variables') {
    const t = await getTranslations({locale, namespace: 'ConstrainedPartialsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-09-taylors-formula-for-two-variables') {
    const t = await getTranslations({locale, namespace: 'TaylorTwoVariablesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-08-lagrange-multipliers') {
    const t = await getTranslations({locale, namespace: 'LagrangeMultipliersLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-07-extreme-values-and-saddle-points') {
    const t = await getTranslations({locale, namespace: 'MultivariableExtremaLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-06-tangent-planes-and-differentials') {
    const t = await getTranslations({locale, namespace: 'TangentPlanesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-05-directional-derivatives-and-gradient-vectors') {
    const t = await getTranslations({locale, namespace: 'DirectionalGradientLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-04-the-chain-rule') {
    const t = await getTranslations({locale, namespace: 'MultivariableChainRuleLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-03-partial-derivatives') {
    const t = await getTranslations({locale, namespace: 'PartialDerivativesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-02-limits-and-continuity-in-higher-dimensions') {
    const t = await getTranslations({locale, namespace: 'MultivariableLimitsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-14-01-functions-of-several-variables') {
    const t = await getTranslations({locale, namespace: 'MultivariableFunctionsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-13-06-velocity-and-acceleration-in-polar-coordinates') {
    const t = await getTranslations({locale, namespace: 'PolarKinematicsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-13-05-tangential-and-normal-components-of-acceleration') {
    const t = await getTranslations({locale, namespace: 'AccelerationComponentsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-13-04-curvature-and-normal-vectors') {
    const t = await getTranslations({locale, namespace: 'CurvatureLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-13-03-arc-length-in-space') {
    const t = await getTranslations({locale, namespace: 'SpaceArcLengthLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-13-02-integrals-of-vector-functions-projectile-motion') {
    const t = await getTranslations({locale, namespace: 'ProjectileMotionLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-13-01-curves-in-space-and-their-tangents') {
    const t = await getTranslations({locale, namespace: 'SpaceCurvesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-12-06-cylinders-and-quadric-surfaces') {
    const t = await getTranslations({locale, namespace: 'QuadricSurfacesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-12-05-lines-and-planes-in-space') {
    const t = await getTranslations({locale, namespace: 'LinesPlanesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-12-04-the-cross-product') {
    const t = await getTranslations({locale, namespace: 'CrossProductLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-12-03-the-dot-product') {
    const t = await getTranslations({locale, namespace: 'DotProductLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-12-02-vectors') {
    const t = await getTranslations({locale, namespace: 'SpaceVectorsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-12-01-three-dimensional-coordinate-systems') {
    const t = await getTranslations({locale, namespace: 'SpaceCoordinatesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-11-07-conics-in-polar-coordinates') {
    const t = await getTranslations({locale, namespace: 'PolarConicsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-11-06-conic-sections') {
    const t = await getTranslations({locale, namespace: 'ConicSectionsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-11-05-areas-and-lengths-in-polar-coordinates') {
    const t = await getTranslations({locale, namespace: 'PolarAreasLengthsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-11-04-graphing-polar-coordinate-equations') {
    const t = await getTranslations({locale, namespace: 'PolarGraphingLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-11-03-polar-coordinates') {
    const t = await getTranslations({locale, namespace: 'PolarCoordinatesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-11-02-calculus-with-parametric-curves') {
    const t = await getTranslations({locale, namespace: 'ParametricCalculusLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-11-01-parametrizations-of-plane-curves') {
    const t = await getTranslations({locale, namespace: 'ParametricCurvesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-10-the-binomial-series-and-applications-of-taylor-series') {
    const t = await getTranslations({locale, namespace: 'BinomialSeriesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-09-convergence-of-taylor-series') {
    const t = await getTranslations({locale, namespace: 'TaylorConvergenceLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-08-taylor-and-maclaurin-series') {
    const t = await getTranslations({locale, namespace: 'TaylorMaclaurinLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-07-power-series') {
    const t = await getTranslations({locale, namespace: 'PowerSeriesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-06-alternating-series-conditional-convergence') {
    const t = await getTranslations({locale, namespace: 'AlternatingSeriesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-05-ratio-and-root-tests') {
    const t = await getTranslations({locale, namespace: 'RatioRootTestsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-04-comparison-tests') {
    const t = await getTranslations({locale, namespace: 'ComparisonTestsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-03-the-integral-test') {
    const t = await getTranslations({locale, namespace: 'IntegralTestLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-02-infinite-series') {
    const t = await getTranslations({locale, namespace: 'InfiniteSeriesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-10-01-sequences') {
    const t = await getTranslations({locale, namespace: 'SequencesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-09-05-systems-of-equations-phase-planes') {
    const t = await getTranslations({locale, namespace: 'PhasePlanesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-09-04-graphical-solutions-autonomous-equations') {
    const t = await getTranslations({locale, namespace: 'AutonomousEquationsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-09-03-differential-equation-applications') {
    const t = await getTranslations({locale, namespace: 'OdeApplicationsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-09-02-first-order-linear-equations') {
    const t = await getTranslations({locale, namespace: 'FirstOrderLinearLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-09-01-solutions-slope-fields-eulers-method') {
    const t = await getTranslations({locale, namespace: 'SlopeFieldsEulerLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-09-probability') {
    const t = await getTranslations({locale, namespace: 'ProbabilityLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-08-improper-integrals') {
    const t = await getTranslations({locale, namespace: 'ImproperIntegralsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-07-numerical-integration') {
    const t = await getTranslations({locale, namespace: 'NumericalIntegrationLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-06-integral-tables-and-cas') {
    const t = await getTranslations({locale, namespace: 'IntegralTablesCasLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-05-partial-fractions') {
    const t = await getTranslations({locale, namespace: 'PartialFractionsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-04-trigonometric-substitutions') {
    const t = await getTranslations({locale, namespace: 'TrigSubLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-03-trigonometric-integrals') {
    const t = await getTranslations({locale, namespace: 'TrigIntegralsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-02-integration-by-parts') {
    const t = await getTranslations({locale, namespace: 'ByPartsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-08-01-using-basic-integration-formulas') {
    const t = await getTranslations({locale, namespace: 'BasicIntegrationLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-07-04-relative-rates-of-growth') {
    const t = await getTranslations({locale, namespace: 'GrowthLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-07-03-hyperbolic-functions') {
    const t = await getTranslations({locale, namespace: 'HyperbolicLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-07-02-exponential-change-separable-equations') {
    const t = await getTranslations({locale, namespace: 'DifferentialLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-07-01-the-logarithm-defined-as-an-integral') {
    const t = await getTranslations({locale, namespace: 'LogarithmLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-06-06-moments-and-centers-of-mass') {
    const t = await getTranslations({locale, namespace: 'MomentsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-06-05-work-and-fluid-forces') {
    const t = await getTranslations({locale, namespace: 'WorkFluidLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-06-04-areas-of-surfaces-of-revolution') {
    const t = await getTranslations({locale, namespace: 'SurfaceAreaLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-06-03-arc-length') {
    const t = await getTranslations({locale, namespace: 'ArcLengthLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-06-02-volumes-using-cylindrical-shells') {
    const t = await getTranslations({locale, namespace: 'CylindricalShellsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-06-01-volumes-using-cross-sections') {
    const t = await getTranslations({locale, namespace: 'CrossSectionVolumeLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-05-06-definite-substitutions-and-area-between-curves') {
    const t = await getTranslations({locale, namespace: 'DefiniteSubAreaLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-05-05-indefinite-integrals-and-the-substitution-method') {
    const t = await getTranslations({locale, namespace: 'SubstitutionLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-05-04-the-fundamental-theorem-of-calculus') {
    const t = await getTranslations({locale, namespace: 'FundamentalTheoremLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-05-03-the-definite-integral') {
    const t = await getTranslations({locale, namespace: 'DefiniteIntegralLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-05-02-sigma-notation-and-limits-of-finite-sums') {
    const t = await getTranslations({locale, namespace: 'SigmaLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-05-01-area-and-estimating-with-finite-sums') {
    const t = await getTranslations({locale, namespace: 'FiniteSumsLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-04-08-antiderivatives') {
    const t = await getTranslations({locale, namespace: 'AntiderivativesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-04-07-newtons-method') {
    const t = await getTranslations({locale, namespace: 'NewtonLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-04-06-applied-optimization') {
    const t = await getTranslations({locale, namespace: 'AppliedOptimizationLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-04-05-indeterminate-forms-lhopitals-rule') {
    const t = await getTranslations({locale, namespace: 'LHopitalLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-04-04-concavity-curve-sketching') {
    const t = await getTranslations({locale, namespace: 'ConcavityLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-04-03-monotonicity-and-first-derivative-test') {
    const t = await getTranslations({locale, namespace: 'MonotonicityLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-04-02-mean-value-theorem') {
    const t = await getTranslations({locale, namespace: 'MeanValueTheoremLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-04-01-extreme-values') {
    const t = await getTranslations({locale, namespace: 'ExtremeValuesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-11-linearization-differentials') {
    const t = await getTranslations({locale, namespace: 'LinearizationLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-10-related-rates') {
    const t = await getTranslations({locale, namespace: 'RelatedRatesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-09-inverse-trigonometric-functions') {
    const t = await getTranslations({locale, namespace: 'InverseTrigLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-08-derivatives-of-inverse-functions-and-logarithms') {
    const t = await getTranslations({locale, namespace: 'InverseDerivativesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-07-implicit-differentiation') {
    const t = await getTranslations({locale, namespace: 'ImplicitLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-06-the-chain-rule') {
    const t = await getTranslations({locale, namespace: 'ChainRuleLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-05-trigonometric-derivatives') {
    const t = await getTranslations({locale, namespace: 'TrigDerivativesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-04-rate-of-change') {
    const t = await getTranslations({locale, namespace: 'RateOfChangeLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-03-differentiation-rules') {
    const t = await getTranslations({locale, namespace: 'DifferentiationRulesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-02-the-derivative-as-a-function') {
    const t = await getTranslations({locale, namespace: 'DerivativeFunctionLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-03-01-tangents-and-derivative-at-a-point') {
    const t = await getTranslations({locale, namespace: 'DerivativeLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-05-continuity') {
    const t = await getTranslations({locale, namespace: 'ContinuityLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-06-limits-involving-infinity-asymptotes') {
    const t = await getTranslations({locale, namespace: 'InfinityAsymptotesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-04-one-sided-limits') {
    const t = await getTranslations({locale, namespace: 'OneSidedLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-03-precise-definition-limit') {
    const t = await getTranslations({locale, namespace: 'PreciseLimitLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-02-limit-of-a-function-limit-laws') {
    const t = await getTranslations({locale, namespace: 'LimitLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-02-01-rates-of-change-tangents') {
    const t = await getTranslations({locale, namespace: 'RatesLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-06-inverse-functions-logarithms') {
    const t = await getTranslations({locale, namespace: 'InverseLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-05-exponential-functions') {
    const t = await getTranslations({locale, namespace: 'ExponentialLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-04-graphing-software') {
    const t = await getTranslations({locale, namespace: 'GraphingLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-03-trigonometric-functions') {
    const t = await getTranslations({locale, namespace: 'TrigonometryLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-02-combining-functions') {
    const t = await getTranslations({locale, namespace: 'CompositionLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  if (topic.id === 'thomas-01-01-functions') {
    const t = await getTranslations({locale, namespace: 'FunctionLab'});
    return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
  }

  const t = await getTranslations({locale, namespace: 'MatrixLab'});
  return {title: t('metadataTitle'), description: t('metadataDescription'), authors: [{name: 'Kenan AY'}]};
}

export default async function TopicPage({params}: TopicPageProps) {
  const {locale, section, topicSlug} = await params;
  if (!isLocale(locale)) notFound();
  const topic = resolveTopicPath(locale, section, topicSlug);
  if (!topic) notFound();

  setRequestLocale(locale);

  if (topic.id === 'thomas-16-08-the-divergence-theorem-and-a-unified-theory') {
    return <DivergenceTheoremLab />;
  }

  if (topic.id === 'thomas-16-07-stokes-theorem') {
    return <StokesTheoremLab />;
  }

  if (topic.id === 'thomas-16-06-surface-integrals') {
    return <SurfaceIntegralsLab />;
  }

  if (topic.id === 'thomas-16-05-surfaces-and-area') {
    return <SurfacesAndAreaLab />;
  }

  if (topic.id === 'thomas-16-04-greens-theorem-in-the-plane') {
    return <GreensTheoremLab />;
  }

  if (topic.id === 'thomas-16-03-path-independence-and-potential-functions') {
    return <PathIndependencePotentialLab />;
  }

  if (topic.id === 'thomas-16-02-vector-fields-work-circulation-and-flux') {
    return <VectorFieldsWorkFluxLab />;
  }

  if (topic.id === 'thomas-16-01-line-integrals') {
    return <LineIntegralsLab />;
  }

  if (topic.id === 'thomas-15-08-substitutions-in-multiple-integrals') {
    return <MultipleIntegralSubstitutionsLab />;
  }

  if (topic.id === 'thomas-15-07-triple-integrals-in-cylindrical-and-spherical-coordinates') {
    return <TripleCylindricalSphericalLab />;
  }

  if (topic.id === 'thomas-15-06-moments-and-centers-of-mass-3d') {
    return <MomentsCenters3DLab />;
  }

  if (topic.id === 'thomas-15-05-triple-integrals-in-rectangular-coordinates') {
    return <TripleIntegralsRectangularLab />;
  }

  if (topic.id === 'thomas-15-04-double-integrals-in-polar-form') {
    return <DoubleIntegralsPolarLab />;
  }

  if (topic.id === 'thomas-15-03-area-by-double-integration') {
    return <AreaDoubleIntegrationLab />;
  }

  if (topic.id === 'thomas-15-02-double-integrals-over-general-regions') {
    return <DoubleIntegralsGeneralLab />;
  }

  if (topic.id === 'thomas-15-01-double-and-iterated-integrals-over-rectangles') {
    return <DoubleIntegralsRectanglesLab />;
  }

  if (topic.id === 'thomas-14-10-partial-derivatives-with-constrained-variables') {
    return <ConstrainedPartialsLab />;
  }

  if (topic.id === 'thomas-14-09-taylors-formula-for-two-variables') {
    return <TaylorTwoVariablesLab />;
  }

  if (topic.id === 'thomas-14-08-lagrange-multipliers') {
    return <LagrangeMultipliersLab />;
  }

  if (topic.id === 'thomas-14-07-extreme-values-and-saddle-points') {
    return <MultivariableExtremaLab />;
  }

  if (topic.id === 'thomas-14-06-tangent-planes-and-differentials') {
    return <TangentPlanesLab />;
  }

  if (topic.id === 'thomas-14-05-directional-derivatives-and-gradient-vectors') {
    return <DirectionalGradientLab />;
  }

  if (topic.id === 'thomas-14-04-the-chain-rule') {
    return <MultivariableChainRuleLab />;
  }

  if (topic.id === 'thomas-14-03-partial-derivatives') {
    return <PartialDerivativesLab />;
  }

  if (topic.id === 'thomas-14-02-limits-and-continuity-in-higher-dimensions') {
    return <MultivariableLimitsLab />;
  }

  if (topic.id === 'thomas-14-01-functions-of-several-variables') {
    return <MultivariableFunctionsLab />;
  }

  if (topic.id === 'thomas-13-06-velocity-and-acceleration-in-polar-coordinates') {
    return <PolarKinematicsLab />;
  }

  if (topic.id === 'thomas-13-05-tangential-and-normal-components-of-acceleration') {
    return <AccelerationComponentsLab />;
  }

  if (topic.id === 'thomas-13-04-curvature-and-normal-vectors') {
    return <CurvatureLab />;
  }

  if (topic.id === 'thomas-13-03-arc-length-in-space') {
    return <SpaceArcLengthLab />;
  }

  if (topic.id === 'thomas-13-02-integrals-of-vector-functions-projectile-motion') {
    return <ProjectileMotionLab />;
  }

  if (topic.id === 'thomas-13-01-curves-in-space-and-their-tangents') {
    return <SpaceCurvesLab />;
  }

  if (topic.id === 'thomas-12-06-cylinders-and-quadric-surfaces') {
    return <QuadricSurfacesLab />;
  }

  if (topic.id === 'thomas-12-05-lines-and-planes-in-space') {
    return <LinesPlanesLab />;
  }

  if (topic.id === 'thomas-12-04-the-cross-product') {
    return <CrossProductLab locale={locale} />;
  }

  if (topic.id === 'thomas-12-03-the-dot-product') {
    return <DotProductLab locale={locale} />;
  }

  if (topic.id === 'thomas-12-02-vectors') {
    return <SpaceVectorsLab locale={locale} />;
  }

  if (topic.id === 'thomas-12-01-three-dimensional-coordinate-systems') {
    return <SpaceCoordinatesLab locale={locale} />;
  }

  if (topic.id === 'thomas-11-07-conics-in-polar-coordinates') {
    return <PolarConicsLab locale={locale} />;
  }

  if (topic.id === 'thomas-11-06-conic-sections') {
    return <ConicSectionsLab locale={locale} />;
  }

  if (topic.id === 'thomas-11-05-areas-and-lengths-in-polar-coordinates') {
    return <PolarAreasLengthsLab locale={locale} />;
  }

  if (topic.id === 'thomas-11-04-graphing-polar-coordinate-equations') {
    return <PolarGraphingLab locale={locale} />;
  }

  if (topic.id === 'thomas-11-03-polar-coordinates') {
    return <PolarCoordinatesLab locale={locale} />;
  }

  if (topic.id === 'thomas-11-02-calculus-with-parametric-curves') {
    return <ParametricCalculusLab locale={locale} />;
  }

  if (topic.id === 'thomas-11-01-parametrizations-of-plane-curves') {
    return <ParametricCurvesLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-10-the-binomial-series-and-applications-of-taylor-series') {
    return <BinomialSeriesLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-09-convergence-of-taylor-series') {
    return <TaylorConvergenceLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-08-taylor-and-maclaurin-series') {
    return <TaylorMaclaurinLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-07-power-series') {
    return <PowerSeriesLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-06-alternating-series-conditional-convergence') {
    return <AlternatingSeriesLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-05-ratio-and-root-tests') {
    return <RatioRootTestsLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-04-comparison-tests') {
    return <ComparisonTestsLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-03-the-integral-test') {
    return <IntegralTestLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-02-infinite-series') {
    return <InfiniteSeriesLab locale={locale} />;
  }

  if (topic.id === 'thomas-10-01-sequences') {
    return <SequencesLab locale={locale} />;
  }

  if (topic.id === 'thomas-09-05-systems-of-equations-phase-planes') {
    return <PhasePlanesLab locale={locale} />;
  }

  if (topic.id === 'thomas-09-04-graphical-solutions-autonomous-equations') {
    return <AutonomousEquationsLab locale={locale} />;
  }

  if (topic.id === 'thomas-09-03-differential-equation-applications') {
    return <OdeApplicationsLab locale={locale} />;
  }

  if (topic.id === 'thomas-09-02-first-order-linear-equations') {
    return <FirstOrderLinearLab locale={locale} />;
  }

  if (topic.id === 'thomas-09-01-solutions-slope-fields-eulers-method') {
    return <SlopeFieldsEulerLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-09-probability') {
    return <ProbabilityLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-08-improper-integrals') {
    return <ImproperIntegralsLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-07-numerical-integration') {
    return <NumericalIntegrationLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-06-integral-tables-and-cas') {
    return <IntegralTablesCasLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-05-partial-fractions') {
    return <PartialFractionsLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-04-trigonometric-substitutions') {
    return <TrigSubLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-03-trigonometric-integrals') {
    return <TrigIntegralsLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-02-integration-by-parts') {
    return <ByPartsLab locale={locale} />;
  }

  if (topic.id === 'thomas-08-01-using-basic-integration-formulas') {
    return <IntegrationLab locale={locale} />;
  }

  if (topic.id === 'thomas-07-04-relative-rates-of-growth') {
    return <GrowthLab locale={locale} />;
  }

  if (topic.id === 'thomas-07-03-hyperbolic-functions') {
    return <HyperbolicLab locale={locale} />;
  }

  if (topic.id === 'thomas-07-02-exponential-change-separable-equations') {
    return <DifferentialLab locale={locale} />;
  }

  if (topic.id === 'thomas-07-01-the-logarithm-defined-as-an-integral') {
    return <LogarithmLab locale={locale} />;
  }

  if (topic.id === 'thomas-06-06-moments-and-centers-of-mass') {
    return <MomentsLab locale={locale} />;
  }

  if (topic.id === 'thomas-06-05-work-and-fluid-forces') {
    return <WorkFluidLab locale={locale} />;
  }

  if (topic.id === 'thomas-06-04-areas-of-surfaces-of-revolution') {
    return <SurfaceAreaLab locale={locale} />;
  }

  if (topic.id === 'thomas-06-03-arc-length') {
    return <ArcLengthLab locale={locale} />;
  }

  if (topic.id === 'thomas-06-02-volumes-using-cylindrical-shells') {
    return <CylindricalShellsLab locale={locale} />;
  }

  if (topic.id === 'thomas-06-01-volumes-using-cross-sections') {
    return <CrossSectionVolumeLab locale={locale} />;
  }

  if (topic.id === 'thomas-05-06-definite-substitutions-and-area-between-curves') {
    return <DefiniteSubAreaLab locale={locale} />;
  }

  if (topic.id === 'thomas-05-05-indefinite-integrals-and-the-substitution-method') {
    return <SubstitutionLab locale={locale} />;
  }

  if (topic.id === 'thomas-05-04-the-fundamental-theorem-of-calculus') {
    return <FundamentalTheoremLab locale={locale} />;
  }

  if (topic.id === 'thomas-05-03-the-definite-integral') {
    return <DefiniteIntegralLab locale={locale} />;
  }

  if (topic.id === 'thomas-05-02-sigma-notation-and-limits-of-finite-sums') {
    return <SigmaLab locale={locale} />;
  }

  if (topic.id === 'thomas-05-01-area-and-estimating-with-finite-sums') {
    return <FiniteSumsLab locale={locale} />;
  }

  if (topic.id === 'thomas-04-08-antiderivatives') {
    return <AntiderivativesLab locale={locale} />;
  }

  if (topic.id === 'thomas-04-07-newtons-method') {
    return <NewtonLab locale={locale} />;
  }

  if (topic.id === 'thomas-04-06-applied-optimization') {
    return <AppliedOptimizationLab locale={locale} />;
  }

  if (topic.id === 'thomas-04-05-indeterminate-forms-lhopitals-rule') {
    return <LHopitalLab locale={locale} />;
  }

  if (topic.id === 'thomas-04-04-concavity-curve-sketching') {
    return <ConcavityLab locale={locale} />;
  }

  if (topic.id === 'thomas-04-03-monotonicity-and-first-derivative-test') {
    return <MonotonicityLab locale={locale} />;
  }

  if (topic.id === 'thomas-04-02-mean-value-theorem') {
    return <MeanValueLab locale={locale} />;
  }

  if (topic.id === 'thomas-04-01-extreme-values') {
    return <ExtremeValuesLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-11-linearization-differentials') {
    return <LinearizationLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-10-related-rates') {
    return <RelatedRatesLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-09-inverse-trigonometric-functions') {
    return <InverseTrigLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-08-derivatives-of-inverse-functions-and-logarithms') {
    return <InverseDerivativesLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-07-implicit-differentiation') {
    return <ImplicitDifferentiationLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-06-the-chain-rule') {
    return <ChainRuleLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-05-trigonometric-derivatives') {
    return <TrigDerivativesLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-04-rate-of-change') {
    return <RateOfChangeLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-03-differentiation-rules') {
    return <DifferentiationRulesLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-02-the-derivative-as-a-function') {
    return <DerivativeFunctionLab locale={locale} />;
  }

  if (topic.id === 'thomas-03-01-tangents-and-derivative-at-a-point') {
    return <DerivativeLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-05-continuity') {
    return <ContinuityLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-06-limits-involving-infinity-asymptotes') {
    return <InfinityAsymptotesLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-04-one-sided-limits') {
    return <OneSidedLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-03-precise-definition-limit') {
    return <PreciseLimitLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-02-limit-of-a-function-limit-laws') {
    return <LimitLab locale={locale} />;
  }

  if (topic.id === 'thomas-02-01-rates-of-change-tangents') {
    return <RatesLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-06-inverse-functions-logarithms') {
    return <InverseLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-05-exponential-functions') {
    return <ExponentialLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-04-graphing-software') {
    return <GraphingLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-03-trigonometric-functions') {
    return <TrigonometryLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-02-combining-functions') {
    return <CompositionLab locale={locale} />;
  }

  if (topic.id === 'thomas-01-01-functions') {
    return <FunctionLab locale={locale} />;
  }

  return <MatrixLab locale={locale} />;
}
