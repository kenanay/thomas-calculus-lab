import Link from 'next/link';
import {topicPath, type TopicId} from '@/content/topics';
import type {Locale} from '@/i18n/routing';

type CurriculumTopic = Readonly<{
  id: TopicId;
  code: string;
  sourceBadge: string;
  bridgeBadge?: string;
  titleTr: string;
  titleEn: string;
  descTr: string;
  descEn: string;
}>;

type CurriculumChapter = Readonly<{
  chapterId: string;
  numberTr: string;
  numberEn: string;
  titleTr: string;
  titleEn: string;
  topics: readonly CurriculumTopic[];
}>;

const CHAPTERS: readonly CurriculumChapter[] = [
  {
    chapterId: 'ch-13-vector-valued-functions-and-motion-in-space',
    numberTr: 'BÖLÜM 13',
    numberEn: 'CHAPTER 13',
    titleTr: 'Vektör Değerli Fonksiyonlar ve Uzayda Hareket (Vector-Valued Functions and Motion in Space)',
    titleEn: 'Vector-Valued Functions and Motion in Space',
    topics: [
      {
        id: 'thomas-13-01-curves-in-space-and-their-tangents',
        code: '§13.1',
        sourceBadge: 'Thomas Ch. 13 (s. 751)',
        bridgeBadge: 'KÖPRÜ: Otonom Drone Yörünge Planlama, Kinematik Kalman Filtresi ve SO(3)',
        titleTr: 'Uzayda Eğriler ve Teğetleri',
        titleEn: 'Curves in Space and Their Tangents',
        descTr: 'Vektör değerli konum fonksiyonu r(t) = f(t)i + g(t)j + h(t)k, hız vektörü v(t) = r\'(t), sürat |v(t)|, birim teğet vektör T(t) = v/|v|, ivme a(t) = r\'\'(t), sabit uzunluklu fonksiyonların dikliği r(t)·r\'(t) = 0 ve drone kinematik yörüngeleri.',
        descEn: 'Vector-valued position function r(t) = f(t)i + g(t)j + h(t)k, velocity vector v(t) = r\'(t), speed |v(t)|, unit tangent vector T(t) = v/|v|, acceleration a(t) = r\'\'(t), constant-length orthogonality r(t)·r\'(t) = 0, and drone kinematic trajectories.'
      },
      {
        id: 'thomas-13-02-integrals-of-vector-functions-projectile-motion',
        code: '§13.2',
        sourceBadge: 'Thomas Ch. 13 (s. 759)',
        bridgeBadge: 'KÖPRÜ: Fizik Motorları, Sayısal İntegrasyon ve IMU Ölü Hesaplama',
        titleTr: 'Vektör Fonksiyonlarının İntegralleri ve Eğik Atış Hareketi',
        titleEn: 'Integrals of Vector Functions; Projectile Motion',
        descTr: 'Bileşen bazında belirsiz/belirli vektör integrali, başlangıç değer problemleri (IVP), ideal eğik atış r(t), maksimum yükseklik z_max, menzil R = v₀²sin(2α)/g, 3B yan rüzgârlı yörünge sapması ve fizik motoru sayısal integrasyonu.',
        descEn: 'Componentwise indefinite/definite vector integrals, initial value problems (IVPs), ideal projectile trajectories r(t), peak altitude z_max, horizontal range R = v₀²sin(2α)/g, 3D crosswind drift, and physics engine numerical integration.'
      },
      {
        id: 'thomas-13-03-arc-length-in-space',
        code: '§13.3',
        sourceBadge: 'Thomas Ch. 13 (s. 768)',
        bridgeBadge: 'KÖPRÜ: Robot Rota Maliyeti (Path Cost) ve Eşit Yay Adımlı Spline Örnekleme',
        titleTr: 'Uzayda Yay Uzunluğu',
        titleEn: 'Arc Length in Space',
        descTr: 'Uzaysal eğriyi n adet çokgen kiriş parçasına bölerek yay uzunluğu L = ∫|v(t)|dt hesabı, yay uzunluğu parametresi s(t), hız bağıntısı ds/dt = |v(t)|, birim teğet T = dr/ds ve robot rota maliyeti.',
        descEn: 'Approximating 3D space curve distance by n polygonal chords converging to L = ∫|v(t)|dt, arc-length parameter s(t), speed relation ds/dt = |v(t)|, unit tangent T = dr/ds, and robot path cost.'
      }
    ]
  },
  {
    chapterId: 'ch-12-vectors-and-the-geometry-of-space',
    numberTr: 'BÖLÜM 12',
    numberEn: 'CHAPTER 12',
    titleTr: 'Vektörler ve Uzayın Geometrisi (Vectors and the Geometry of Space)',
    titleEn: 'Vectors and the Geometry of Space',
    topics: [
      {
        id: 'thomas-12-01-three-dimensional-coordinate-systems',
        code: '§12.1',
        sourceBadge: 'Thomas Ch. 12 (s. 704)',
        bridgeBadge: 'KÖPRÜ: 3B Nokta Bulutları (Point Clouds) ve Küresel Komşuluk Sorguları',
        titleTr: 'Üç Boyutlu Koordinat Sistemleri',
        titleEn: 'Three-Dimensional Coordinate Systems',
        descTr: 'Sağ-el kuralına uyan ℝ³ dik koordinat sistemi, xy/yz/xz koordinat düzlemleri, uzayda iki nokta arası Pisagor uzaklığı |P₁P₂| = √((x₂-x₁)²+(y₂-y₁)²+(z₂-z₁)²), küre denklemi (x-x₀)²+(y-y₀)²+(z-z₀)² = a² ve 3B nokta bulutu komşuluk küreleri.',
        descEn: 'Right-handed ℝ³ coordinate systems, xy/yz/xz coordinate planes, distance in space |P₁P₂| = √((x₂-x₁)²+(y₂-y₁)²+(z₂-z₁)²), standard sphere equation (x-x₀)²+(y-y₀)²+(z-z₀)² = a², and 3D point-cloud ball queries.'
      },
      {
        id: 'thomas-12-02-vectors',
        code: '§12.2',
        sourceBadge: 'Thomas Ch. 12 (s. 709)',
        bridgeBadge: 'KÖPRÜ: Öznitelik Vektörleri (Feature Embeddings) ve ℓ₂-Normalizasyonu',
        titleTr: 'Vektörler',
        titleEn: 'Vectors',
        descTr: 'Yönlü doğru parçaları, bileşen biçimi v = ⟨v₁, v₂, v₃⟩ = v₁i + v₂j + v₃k, vektör normu |v| = √(v₁²+v₂²+v₃²), paralelkenar toplama yasası w = u + kv, birim yön vektörü u_hat = v/|v| ve yapay zekâ öznitelik gömmeleri.',
        descEn: 'Directed line segments, component form v = ⟨v₁, v₂, v₃⟩ = v₁i + v₂j + v₃k, magnitude |v| = √(v₁²+v₂²+v₃²), parallelogram addition law w = u + kv, unit direction u_hat = v/|v|, and AI feature embeddings.'
      },
      {
        id: 'thomas-12-03-the-dot-product',
        code: '§12.3',
        sourceBadge: 'Thomas Ch. 12 (s. 718)',
        bridgeBadge: 'KÖPRÜ: Kosinüs Benzerliği (Cosine Similarity) ve Öz-Dikkat (Attention) Öncülü',
        titleTr: 'Nokta Çarpımı',
        titleEn: 'The Dot Product',
        descTr: 'Nokta çarpımı u·v = u₁v₁ + u₂v₂ + u₃v₃ = |u||v|cos(θ), iki vektör arasındaki açı, diklik testi (u·v = 0), dik izdüşüm proj_v(u) = ((u·v)/|v|²)v, sabit kuvvetin yaptığı iş W = F·PQ ve Transformer dikkat skoru.',
        descEn: 'Dot product u·v = u₁v₁ + u₂v₂ + u₃v₃ = |u||v|cos(θ), angle between vectors, orthogonality test (u·v = 0), vector projection proj_v(u) = ((u·v)/|v|²)v, mechanical work W = F·PQ, and Transformer attention scores.'
      },
      {
        id: 'thomas-12-04-the-cross-product',
        code: '§12.4',
        sourceBadge: 'Thomas Ch. 12 (s. 726)',
        bridgeBadge: 'KÖPRÜ: 3B Üçgen Ağ (Mesh) Yüzey Normalleri ve Bilgisayar Grafiği',
        titleTr: 'Vektörel Çarpım',
        titleEn: 'The Cross Product',
        descTr: 'Sağ-el kuralıyla yönlenen vektörel çarpım u×v determinantı, paralelkenar alanı |u×v| = |u||v|sin(θ), üçgen alanı ½|u×v|, düzlem birim normali n̂, tork τ = r×F, karma çarpımla paralelyüz hacmi |(u×v)·w| ve 3B grafik yüzey normalleri.',
        descEn: 'Right-hand rule cross product u×v determinant, parallelogram area |u×v| = |u||v|sin(θ), triangle area ½|u×v|, unit plane normal n̂, torque τ = r×F, parallelepiped box volume |(u×v)·w|, and 3D mesh surface normals.'
      },
      {
        id: 'thomas-12-05-lines-and-planes-in-space',
        code: '§12.5',
        sourceBadge: 'Thomas Ch. 12 (s. 732)',
        bridgeBadge: 'KÖPRÜ: 3B Işın İzleme (Ray Tracing) ve SVM Karar Hiperdüzlemi Marjı',
        titleTr: 'Uzayda Doğrular ve Düzlemler',
        titleEn: 'Lines and Planes in Space',
        descTr: 'Uzayda doğruların vektörel/parametrik denklemleri r(t) = r₀ + tv, nokta-doğru dik uzaklığı |P₀S×v|/|v|, düzlem denklemi Ax+By+Cz=D, doğru-düzlem delme parametresi t*, iki düzlemin arakesiti ve dihedral açısı ile SVM karar hiperdüzlemleri.',
        descEn: 'Vector and parametric equations of lines r(t) = r₀ + tv, point-to-line distance |P₀S×v|/|v|, plane equation Ax+By+Cz=D, ray-plane intersection t*, plane-plane intersection and dihedral angle, and SVM decision hyperplanes.'
      },
      {
        id: 'thomas-12-06-cylinders-and-quadric-surfaces',
        code: '§12.6',
        sourceBadge: 'Thomas Ch. 12 (s. 740)',
        bridgeBadge: 'KÖPRÜ: Kuadratik Kayıp Yüzeyleri (Loss Landscapes) ve Eyer Noktası Geometrisi',
        titleTr: 'Silindirler ve Kuadrik Yüzeyler',
        titleEn: 'Cylinders and Quadric Surfaces',
        descTr: 'Silindirler, elipsoidler x²/a²+y²/b²+z²/c²=1, eliptik ve hiperbolik paraboloidler z=y²/b²-x²/a², bir/iki yapraklı hiperboloidler, yatay/dikey kesit izleri (traces), Hessian özdeğerleri ve derin öğrenme eyer noktaları.',
        descEn: 'Cylinders, ellipsoids x²/a²+y²/b²+z²/c²=1, elliptic and hyperbolic paraboloids z=y²/b²-x²/a², hyperboloids of one and two sheets, cross-sectional traces, Hessian eigenvalues, and deep learning saddle points.'
      }
    ]
  },
  {
    chapterId: 'ch-11-parametric-equations-and-polar-coordinates',
    numberTr: 'BÖLÜM 11',
    numberEn: 'CHAPTER 11',
    titleTr: 'Parametrik Denklemler ve Kutupsal Koordinatlar (Parametric Equations and Polar Coordinates)',
    titleEn: 'Parametric Equations and Polar Coordinates',
    topics: [
      {
        id: 'thomas-11-01-parametrizations-of-plane-curves',
        code: '§11.1',
        sourceBadge: 'Thomas Ch. 11 (s. 653)',
        bridgeBadge: 'KÖPRÜ: Hareket Planlama ve Parametrik Yörüngeler',
        titleTr: 'Düzlem Eğrilerinin Parametrelendirilmesi',
        titleEn: 'Parametrizations of Plane Curves',
        descTr: 'Parametrik denklemler x = f(t), y = g(t), hareket yönü (orientation) oku, başlangıç/bitiş noktaları, parametreyi yok etme, sikloid/brakistokron eğrileri ve robotik hareket planlamada parametrik yörüngeler.',
        descEn: 'Parametric equations x = f(t), y = g(t), orientation arrows, initial/terminal points, eliminating the parameter, cycloid/brachistochrone curves, and parametric trajectories in motion planning.'
      },
      {
        id: 'thomas-11-02-calculus-with-parametric-curves',
        code: '§11.2',
        sourceBadge: 'Thomas Ch. 11 (s. 661)',
        bridgeBadge: 'KÖPRÜ: Otonom Yörünge Eğriliği ve Yay Uzunluğu',
        titleTr: 'Parametrik Eğrilerle Kalkülüs',
        titleEn: 'Calculus with Parametric Curves',
        descTr: 'Parametrik teğet eğimi dy/dx = (dy/dt)/(dx/dt), ikinci türev ve konkavlık d²y/dx² = (d/dt(dy/dx))/(dx/dt), yatay/düşey teğetler, yay uzunluğu integrali ∫ √((dx/dt)² + (dy/dt)²) dt ve otonom yörünge planlama.',
        descEn: 'Parametric tangent slope dy/dx = (dy/dt)/(dx/dt), second derivative and concavity d²y/dx² = (d/dt(dy/dx))/(dx/dt), horizontal/vertical tangents, arc length integral ∫ √((dx/dt)² + (dy/dt)²) dt, and autonomous trajectory planning.'
      },
      {
        id: 'thomas-11-03-polar-coordinates',
        code: '§11.3',
        sourceBadge: 'Thomas Ch. 11 (s. 671)',
        bridgeBadge: 'KÖPRÜ: Sensörlerde Açı/Mesafe Öznitelikleri (LiDAR & Radar)',
        titleTr: 'Kutupsal Koordinatlar',
        titleEn: 'Polar Coordinates',
        descTr: 'Kutup ve kutupsal eksen, yönlü uzaklık r ve yönlü açı θ, negatif r ve (-r, θ+π) eşdeğer gösterimleri, x = r cos θ, y = r sin θ çift yönlü dönüşüm kutuları, r = 4 cos θ çemberi ve LiDAR/Radar sensör projeksiyonu.',
        descEn: 'Pole and polar axis, directed distance r and angle θ, negative r and (-r, θ+π) equivalent representations, bidirectional x = r cos θ, y = r sin θ coordinate boxes, r = 4 cos θ circle, and LiDAR/Radar sensor projection.'
      },
      {
        id: 'thomas-11-04-graphing-polar-coordinate-equations',
        code: '§11.4',
        sourceBadge: 'Thomas Ch. 11 (s. 675)',
        bridgeBadge: 'KÖPRÜ: Radyal Örüntüler ve Algılama Geometrisi',
        titleTr: 'Kutupsal Koordinat Denklemlerinin Grafikleri',
        titleEn: 'Graphing Polar Coordinate Equations',
        descTr: 'Kutupsal simetri testleri (x-ekseni, y-ekseni, kutup), kutupsal teğet eğimi dy/dx = ((dr/dθ)sin θ + r cos θ)/((dr/dθ)cos θ - r sin θ), gül eğrileri, kardioid, iç ilmekli limaçon, Arşimet sarmalı ve radyal algılama örüntüleri.',
        descEn: 'Polar symmetry tests (x-axis, y-axis, origin), slope of a polar curve dy/dx = ((dr/dθ)sin θ + r cos θ)/((dr/dθ)cos θ - r sin θ), rose curves, cardioids, limaçons, Archimedean spirals, and radial sensing patterns.'
      },
      {
        id: 'thomas-11-05-areas-and-lengths-in-polar-coordinates',
        code: '§11.5',
        sourceBadge: 'Thomas Ch. 11 (s. 679)',
        bridgeBadge: 'KÖPRÜ: Kutupsal Koordinat İntegrasyonu ve LiDAR Serbest Alan İzi',
        titleTr: 'Kutupsal Koordinatlarda Alan ve Uzunluklar',
        titleEn: 'Areas and Lengths in Polar Coordinates',
        descTr: 'Yelpaze biçimli daire dilimleriyle kutupsal alan A = ∫ (1/2)r² dθ, iki eğri arası alan ∫ (1/2)(r₂² - r₁²) dθ, kutupsal yay uzunluğu L = ∫ √(r² + (dr/dθ)²) dθ, kardioid/sarmal/gül integralleri ve LiDAR serbest alan izi hesabı.',
        descEn: 'Polar fan-sector area A = ∫ (1/2)r² dθ, area between two polar curves ∫ (1/2)(r₂² - r₁²) dθ, polar arc length L = ∫ √(r² + (dr/dθ)²) dθ, cardioid/spiral/rose integrals, and LiDAR free-space footprint integration.'
      },
      {
        id: 'thomas-11-06-conic-sections',
        code: '§11.6',
        sourceBadge: 'Thomas Ch. 11 (s. 683)',
        bridgeBadge: 'KÖPRÜ: Bilgisayarla Görme Konik Modelleri ve Gauss Elipsoidleri',
        titleTr: 'Konik Kesitler',
        titleEn: 'Conic Sections',
        descTr: 'Parabol (y² = 4px), elips (x²/a² + y²/b² = 1, PF₁ + PF₂ = 2a) ve hiperbol (x²/a² - y²/b² = 1, |PF₁ - PF₂| = 2a), odak-doğrultman oranı PF = e·PD, dışmerkezlilik e = c/a ve bilgisayarla görmede konik modeller.',
        descEn: 'Parabolas (y² = 4px), ellipses (x²/a² + y²/b² = 1, PF₁ + PF₂ = 2a), and hyperbolas (x²/a² - y²/b² = 1, |PF₁ - PF₂| = 2a), focus-directrix law PF = e·PD, eccentricity e = c/a, and computer vision conic models.'
      },
      {
        id: 'thomas-11-07-conics-in-polar-coordinates',
        code: '§11.7',
        sourceBadge: 'Thomas Ch. 11 (s. 692)',
        bridgeBadge: 'KÖPRÜ: Kepler Yörünge Dinamiği ve Fizik-Bilgili Sinir Ağları',
        titleTr: 'Kutupsal Koordinatlarda Konikler',
        titleEn: 'Conics in Polar Coordinates',
        descTr: 'Odak kutupta (0,0) ve doğrultman x = ±k, y = ±k için kutupsal konik denklemleri r = ke / (1 ± e cos θ) ve r = ke / (1 ± e sin θ), günberi r_min = ke/(1+e) ve günöte r_max = ke/(1-e), Kepler elipsleri ve yörünge mekaniği.',
        descEn: 'Polar equations of conics with focus at the pole r = ke / (1 ± e cos θ) and r = ke / (1 ± e sin θ), perihelion r_min = ke/(1+e) and aphelion r_max = ke/(1-e), Keplerian ellipses, and orbital mechanics.'
      }
    ]
  },
  {
    chapterId: 'ch-10-infinite-sequences-and-series',
    numberTr: 'BÖLÜM 10',
    numberEn: 'CHAPTER 10',
    titleTr: 'Sonsuz Diziler ve Seriler (Infinite Sequences and Series)',
    titleEn: 'Infinite Sequences and Series',
    topics: [
      {
        id: 'thomas-10-01-sequences',
        code: '§10.1',
        sourceBadge: 'Thomas Ch. 10 (s. 572)',
        bridgeBadge: 'KÖPRÜ: İteratif Optimizasyon & Teorem 6',
        titleTr: 'Diziler',
        titleEn: 'Sequences',
        descTr: 'Sonsuz sayı dizileri ({a_n}), kesin ε-N yakınsama koridoru, Sıkıştırma (Sandwich) Teoremi, 6 temel limit tablosu (Teorem 5), Monoton Dizi Teoremi (Teorem 6) ve yapay zekâ iteratif eğitim kaybı yakınsama garantileri.',
        descEn: 'Infinite sequences ({a_n}), formal ε-N convergence tube, Sandwich Theorem, 6 fundamental limits (Theorem 5), Monotonic Sequence Theorem (Theorem 6), and iterative training loss convergence guarantees in AI.'
      },
      {
        id: 'thomas-10-02-infinite-series',
        code: '§10.2',
        sourceBadge: 'Thomas Ch. 10 (s. 584)',
        bridgeBadge: 'KÖPRÜ: RL İndirgenmiş Ödül & Kesme Hatası',
        titleTr: 'Sonsuz Seriler',
        titleEn: 'Infinite Series',
        descTr: 'Kısmi toplamlar dizisi ({s_n}), geometrik seriler (S = a/(1-r)), teleskopik serilerde terim iptali, harmonik serinin a_n → 0 tuzağı, Iraksaklık İçin n. Terim Testi (Teorem 7) ve pekiştirmeli öğrenmede (RL) indirgenmiş ödül serileri.',
        descEn: 'Sequence of partial sums ({s_n}), geometric series (S = a/(1-r)), telescoping cancellation, the harmonic series a_n → 0 trap, the n-th Term Test for Divergence (Theorem 7), and discounted return series in Reinforcement Learning (RL).'
      },
      {
        id: 'thomas-10-03-the-integral-test',
        code: '§10.3',
        sourceBadge: 'Thomas Ch. 10 (s. 593)',
        bridgeBadge: 'KÖPRÜ: Robbins–Monro SGD & Power-Law Kuyruk',
        titleTr: 'İntegral Testi',
        titleEn: 'The Integral Test',
        descTr: 'Pozitif terimli azalan serilerde birim dikdörtgen kutularla ∫₁^∞ f(x) dx karşılaştırması (Teorem 9), p-serileri (p > 1 yakınsama eşiği), İntegral Kalan Kestirimi kıskacı ve SGD Robbins–Monro öğrenme oranı koşulları.',
        descEn: 'Comparing unit-width rectangles of positive decreasing series with ∫₁^∞ f(x) dx (Theorem 9), p-series (p > 1 convergence threshold), Integral Remainder Estimate bounds, and Robbins–Monro SGD step-size conditions.'
      },
      {
        id: 'thomas-10-04-comparison-tests',
        code: '§10.4',
        sourceBadge: 'Thomas Ch. 10 (s. 600)',
        bridgeBadge: 'KÖPRÜ: Kesme Hatası Üst Sınırı & Θ(b_n)',
        titleTr: 'Karşılaştırma Testleri',
        titleEn: 'Comparison Tests',
        descTr: 'Doğrudan Karşılaştırma Testi (Teorem 10: 0 ≤ a_n ≤ b_n), Limit Karşılaştırma Testi (Teorem 11: lim a_n/b_n = c), p-serisi ve geometrik seri kıyaslamaları ile sayısal çekirdeklerde kesme hatası üst sınırı (R_N^(a) ≤ R_N^(b)).',
        descEn: 'Direct Comparison Test (Theorem 10: 0 ≤ a_n ≤ b_n), Limit Comparison Test (Theorem 11: lim a_n/b_n = c), benchmark p-series and geometric series comparisons, and bounding truncation error in numerical AI kernels.'
      },
      {
        id: 'thomas-10-05-ratio-and-root-tests',
        code: '§10.5',
        sourceBadge: 'Thomas Ch. 10 (s. 604)',
        bridgeBadge: 'KÖPRÜ: Spektral Yarıçap ρ(W) & Seri Kararlılığı',
        titleTr: 'Mutlak Yakınsama; Oran ve Kök Testleri',
        titleEn: 'Absolute Convergence; The Ratio and Root Tests',
        descTr: 'Mutlak Yakınsama Teoremi (Teorem 12: ∑|a_n| < ∞ ⟹ ∑a_n yakınsar), Oran Testi (Teorem 13: lim|a_{n+1}/a_n| = ρ), Kök Testi (Teorem 14: lim|a_n|^(1/n) = ρ) ve derin ağlarda spektral yarıçap / gradyan kararlılığı eşiği (ρ < 1).',
        descEn: 'Absolute Convergence Theorem (Theorem 12: ∑|a_n| < ∞ ⟹ ∑a_n converges), Ratio Test (Theorem 13: lim|a_{n+1}/a_n| = ρ), Root Test (Theorem 14: lim|a_n|^(1/n) = ρ), and spectral radius / gradient stability threshold (ρ < 1) in deep networks.'
      },
      {
        id: 'thomas-10-06-alternating-series-conditional-convergence',
        code: '§10.6',
        sourceBadge: 'Thomas Ch. 10 (s. 610)',
        bridgeBadge: 'KÖPRÜ: Alternanslı Sayısal Yaklaşım & Teorem 16',
        titleTr: 'Alternanslı Seriler ve Koşullu Yakınsama',
        titleEn: 'Alternating Series and Conditional Convergence',
        descTr: 'Alternanslı Seri Testi (Leibniz Teoremi — Teorem 15), Kestirim Teoremi (Teorem 16: |L - s_n| ≤ u_{n+1}), koşullu yakınsama ile mutlak yakınsama ayrımı (Teorem 17) ve sayısal çekirdeklerde alternanslı yaklaşım.',
        descEn: 'Alternating Series Test (Leibniz’s Theorem — Theorem 15), Estimation Theorem (Theorem 16: |L - s_n| ≤ u_{n+1}), conditional vs. absolute convergence (Theorem 17), and alternating numerical approximation.'
      },
      {
        id: 'thomas-10-07-power-series',
        code: '§10.7',
        sourceBadge: 'Thomas Ch. 10 (s. 616)',
        bridgeBadge: 'KÖPRÜ: Yerel Fonksiyon Temsilleri & Yakınsama Yarıçapı',
        titleTr: 'Kuvvet Serileri',
        titleEn: 'Power Series',
        descTr: 'Kuvvet serileri için Yakınsama Teoremi (Teorem 18: yakınsama yarıçapı R ve yakınsama aralığı I), terim terim türev (Teorem 21) ve integrasyon (Teorem 22) ile yapay zekâda yerel fonksiyon temsilleri.',
        descEn: 'Convergence Theorem for Power Series (Theorem 18: radius R and interval I of convergence), term-by-term differentiation (Theorem 21) and integration (Theorem 22), and local function representations in AI.'
      },
      {
        id: 'thomas-10-08-taylor-and-maclaurin-series',
        code: '§10.8',
        sourceBadge: 'Thomas Ch. 10 (s. 626)',
        bridgeBadge: 'KÖPRÜ: Yapay Zekâ Hesaplamasında Fonksiyon Yaklaşımları',
        titleTr: 'Taylor ve Maclaurin Serileri',
        titleEn: 'Taylor and Maclaurin Series',
        descTr: 'x = a merkezli Taylor serisi (c_k = f^(k)(a)/k!), a = 0 merkezli Maclaurin serisi, n. mertebe Taylor polinomlarının (P_n(x)) sinüs/üstel/kosinüs yaklaşım hatası ve yapay zekâ hesaplamasında fonksiyon yaklaşımları.',
        descEn: 'Taylor series centered at x = a (c_k = f^(k)(a)/k!), Maclaurin series at a = 0, approximation error of order-n Taylor polynomials (P_n(x)) for sine/exponential/cosine, and function approximations in AI computing.'
      },
      {
        id: 'thomas-10-09-convergence-of-taylor-series',
        code: '§10.9',
        sourceBadge: 'Thomas Ch. 10 (s. 631)',
        bridgeBadge: 'KÖPRÜ: Yaklaşım Geçerliliği ve Kararlılığı',
        titleTr: 'Taylor Serilerinin Yakınsaklığı',
        titleEn: 'Convergence of Taylor Series',
        descTr: 'Taylor Teoremi (Teorem 23: f(x) = P_n(x) + R_n(x) ve lim R_n(x) = 0 yakınsama ölçütü), Kalan Kestirimi Teoremi (Teorem 24: |R_n(x)| ≤ M|x-a|^(n+1)/(n+1)!), Euler Özdeşliği ve yaklaşım geçerliliği/kararlılığı.',
        descEn: 'Taylor’s Theorem (Theorem 23: f(x) = P_n(x) + R_n(x) and lim R_n(x) = 0 convergence criterion), Remainder Estimation Theorem (Theorem 24: |R_n(x)| ≤ M|x-a|^(n+1)/(n+1)!), Euler’s Identity, and approximation validity and stability.'
      },
      {
        id: 'thomas-10-10-the-binomial-series-and-applications-of-taylor-series',
        code: '§10.10',
        sourceBadge: 'Thomas Ch. 10 (s. 638)',
        bridgeBadge: 'KÖPRÜ: Sayısal Çekirdeklerde Yaklaşımlar',
        titleTr: 'Binom Serisi ve Taylor Serilerinin Uygulamaları',
        titleEn: 'The Binomial Series and Applications of Taylor Series',
        descTr: 'Genelleştirilmiş binom katsayıları C(m, k) ve Binom Serisi (1 + x)^m (|x| < 1), temel olmayan integrallerin (∫ e^(-t²) dt) seri ile hesabı, 0/0 limitleri ve yapay zekâ sayısal çekirdeklerinde (rsqrt LayerNorm ve GELU erf) yaklaşımlar.',
        descEn: 'Generalized binomial coefficients C(m, k) and Binomial Series (1 + x)^m (|x| < 1), evaluating nonelementary integrals (∫ e^(-t²) dt), indeterminate limits, and approximations in numerical AI kernels (rsqrt LayerNorm and GELU erf).'
      }
    ]
  },
  {
    chapterId: 'ch-9-first-order-differential-equations',
    numberTr: 'BÖLÜM 9',
    numberEn: 'CHAPTER 9',
    titleTr: 'Birinci Derece Diferansiyel Denklemler (First-Order Differential Equations)',
    titleEn: 'First-Order Differential Equations',
    topics: [
      {
        id: 'thomas-09-01-solutions-slope-fields-eulers-method',
        code: '§9.1',
        sourceBadge: 'Thomas Ch. 9 (s. 536)',
        bridgeBadge: 'KÖPRÜ: Neural ODEs & Simülasyon',
        titleTr: 'Çözümler, Eğim Alanları ve Euler Yöntemi',
        titleEn: 'Solutions, Slope Fields, and Euler’s Method',
        descTr: 'Birinci derece diferansiyel denklemler (dy/dx = f(x, y)), integral eğrileri ailesi, yön/eğim alanı kafesi, adım adım sayısal Euler integrasyonu, yerel O(h²) ve küresel O(h) kesme hataları ile ResNet ve Neural ODEs derin öğrenme bağlantısı.',
        descEn: 'First-order differential equations (dy/dx = f(x, y)), family of integral curves, slope/direction fields, step-by-step numerical Euler integration, local O(h²) vs global O(h) truncation errors, and connections to ResNet & Neural ODEs.'
      },
      {
        id: 'thomas-09-02-first-order-linear-equations',
        code: '§9.2',
        sourceBadge: 'Thomas Ch. 9 (s. 544)',
        bridgeBadge: 'KÖPRÜ: State-Space & SSM (Mamba)',
        titleTr: 'Birinci Derece Lineer Denklemler',
        titleEn: 'First-Order Linear Equations',
        descTr: 'Standart form (dy/dx + P(x)y = Q(x)), v(x) = exp(∫ P(x)dx) integral çarpanı ile çarpım türevi kuralına dönüşüm, geçici (transient) ve kararlı (steady-state) durum ayrışımı ile Mamba ve S4 durum-uzay modellerindeki O(log L) paralel associative scan bağlantısı.',
        descEn: 'Standard form (dy/dx + P(x)y = Q(x)), product rule transformation via integrating factor v(x) = exp(∫ P(x)dx), transient vs steady-state response decomposition, and connections to O(log L) parallel associative scans in Mamba & S4 state-space models.'
      },
      {
        id: 'thomas-09-03-differential-equation-applications',
        code: '§9.3',
        sourceBadge: 'Thomas Ch. 9 (s. 550)',
        bridgeBadge: 'KÖPRÜ: PINNs & Sistem Tanılama',
        titleTr: 'Diferansiyel Denklem Uygulamaları',
        titleEn: 'Differential Equation Applications',
        descTr: 'Sabit ve değişken hacimli tuzlu su karışım tankları, Newton soğuma yasası ve seri RL elektrik devrelerinde diferansiyel modelleme, zaman sabiti (τ), kararlı durum dengesi ve Fizik Bilgili Sinir Ağları (PINNs) ile sistem tanılama.',
        descEn: 'Differential equation modeling for constant and variable volume brine tanks, Newton’s law of cooling, and series RL circuits, featuring time constant (τ), steady-state equilibrium, and Physics-Informed Neural Networks (PINNs) system identification.'
      },
      {
        id: 'thomas-09-04-graphical-solutions-autonomous-equations',
        code: '§9.4',
        sourceBadge: 'Thomas Ch. 9 (s. 556)',
        bridgeBadge: 'KÖPRÜ: Gradient Flow & Attractors',
        titleTr: 'Otonom Denklemlerin Grafik Çözümleri',
        titleEn: 'Graphical Solutions of Autonomous Equations',
        descTr: 'Zamana açıkça bağlı olmayan (dy/dt = f(y)) otonom diferansiyel denklemlerde denge noktaları, dikey faz doğrusu yön okları, kararlılık analizi (çekiciler, iticiler, yarı-kararlı düğümler), büküm seviyeleri ve sürekli zamanlı gradyan akışı optimizasyonu.',
        descEn: 'Equilibrium points, vertical phase line direction arrows, stability classification (sinks, sources, semi-stable nodes), inflection levels, and continuous-time gradient flow optimization in autonomous ODEs (dy/dt = f(y)).'
      },
      {
        id: 'thomas-09-05-systems-of-equations-phase-planes',
        code: '§9.5',
        sourceBadge: 'Thomas Ch. 9 (s. 563)',
        bridgeBadge: 'KÖPRÜ: Min-Max GAN & Faz Akışı',
        titleTr: 'Denklem Sistemleri ve Faz Düzlemleri',
        titleEn: 'Systems of Equations and Phase Planes',
        descTr: 'İki boyutlu otonom diferansiyel denklem sistemleri (dx/dt = F(x,y), dy/dt = G(x,y)), 2B faz düzlemi yörüngeleri, sıfır eğrileri (nullclines), Lotka–Volterra av-avcı periyodik döngüleri, rekabetçi türler, sönümlü sarkaç ve GAN Min-Max dönel vektör alanları.',
        descEn: 'Coupled 2D autonomous systems (dx/dt = F(x,y), dy/dt = G(x,y)), phase plane trajectories, nullclines, Lotka–Volterra predator-prey cycles, competitive species coexistence, damped pendulums, and Min-Max GAN rotational vector fields.'
      }
    ]
  },
  {
    chapterId: 'ch-8-techniques-of-integration',
    numberTr: 'BÖLÜM 8',
    numberEn: 'CHAPTER 8',
    titleTr: 'İntegrasyon Teknikleri (Techniques of Integration)',
    titleEn: 'Techniques of Integration',
    topics: [
      {
        id: 'thomas-08-01-using-basic-integration-formulas',
        code: '§8.1',
        sourceBadge: 'Thomas Ch. 8 (s. 456)',
        bridgeBadge: 'KÖPRÜ: CAS & Nöro-Sembolik AI',
        titleTr: 'Temel İntegral Formüllerinin Kullanımı',
        titleEn: 'Using Basic Integration Formulas',
        descTr: 'Standart formüller tablosu, tam kareye tamamlama cebirsel manipülasyonu, payı parçalama ve değişken değiştirme, trigonometrik eşlenikle genişletme, FTC türev doğrulaması ve yapay zekâ sembolik hesaplama motorları.',
        descEn: 'Table of basic integrals, completing the square algebraic manipulation, fraction splitting and substitution, trigonometric conjugate expansion, FTC derivative verification, and neural-symbolic CAS AI engines.'
      },
      {
        id: 'thomas-08-02-integration-by-parts',
        code: '§8.2',
        sourceBadge: 'Thomas Ch. 8 (s. 461)',
        bridgeBadge: 'KÖPRÜ: Neural ODE Adjoint State',
        titleTr: 'Kısmi İntegrasyon',
        titleEn: 'Integration by Parts',
        descTr: 'Çarpım kuralının integrasyon eşleniği (∫ u dv = uv - ∫ v du), LIATE kuralı, polinomları sıfırlayan Tablo Yöntemi, döngüsel integraller, gizli çarpan ve Neural ODE Adjoint State geriye yayılımı.',
        descEn: 'Product rule counterpart (∫ u dv = uv - ∫ v du), LIATE priority rule, Tabular Integration method, looping integrals, hidden factor technique, and Neural ODE Adjoint State continuous backpropagation.'
      },
      {
        id: 'thomas-08-03-trigonometric-integrals',
        code: '§8.3',
        sourceBadge: 'Thomas Ch. 8 (s. 469)',
        bridgeBadge: 'KÖPRÜ: Fourier Neural Operators (FNO)',
        titleTr: 'Trigonometrik İntegraller',
        titleEn: 'Trigonometric Integrals',
        descTr: 'Kuvvetlerin ve çarpımların integralleri (∫ sin^m x cos^n x dx, ∫ sec^m x tan^n x dx), tek/çift kuvvet stratejileri, yarım açı indirgemeleri, çarpım-toplam formülleri ve Fourier Neural Operator (FNO) frekans ayrışımı.',
        descEn: 'Integrals of powers and products (∫ sin^m x cos^n x dx, ∫ sec^m x tan^n x dx), odd/even power strategies, half-angle reductions, product-to-sum identities, and Fourier Neural Operator (FNO) spectral decoupling.'
      },
      {
        id: 'thomas-08-04-trigonometric-substitutions',
        code: '§8.4',
        sourceBadge: 'Thomas Ch. 8 (s. 475)',
        bridgeBadge: 'KÖPRÜ: Normalizing Flows & Jacobian',
        titleTr: 'Trigonometrik Değişken Değiştirme',
        titleEn: 'Trigonometric Substitutions',
        descTr: 'Karekök içeren cebirsel ifadelerin (√(a²-x²), √(a²+x²), √(x²-a²)) trigonometrik dönüşümlerle integrasyonu, referans dik üçgen ile geri yerine koyma, tam kareye tamamlama ve Normalizing Flows Jacobian kuralı.',
        descEn: 'Integration of radical expressions (√(a²-x²), √(a²+x²), √(x²-a²)) via trigonometric substitutions, reference right triangle back-substitution, completing the square, and Normalizing Flows Jacobian rule.'
      },
      {
        id: 'thomas-08-05-partial-fractions',
        code: '§8.5',
        sourceBadge: 'Thomas Ch. 8 (s. 480)',
        bridgeBadge: 'KÖPRÜ: State-Space Modelleri & Kutup Ayrışımı',
        titleTr: 'Basit Kesirler Yöntemiyle Rasyonel Fonksiyonların İntegrasyonu',
        titleEn: 'Integration of Rational Functions by Partial Fractions',
        descTr: 'Rasyonel fonksiyonların integrasyonu: Polinom uzun bölmesi, doğrusal ve tekrarlayan çarpanlar, Heaviside örtme yöntemi, indirgenemeyen ikinci derece terimler ve State-Space (S4/Mamba) yapay zekâ mimarilerinde kutup ayrışımı.',
        descEn: 'Integration of rational functions: Polynomial long division, distinct and repeated linear factors, Heaviside cover-up method, irreducible quadratic factors, and pole decomposition in State-Space AI models (S4/Mamba).'
      },
      {
        id: 'thomas-08-06-integral-tables-and-cas',
        code: '§8.6',
        sourceBadge: 'Thomas Ch. 8 (s. 489)',
        bridgeBadge: 'KÖPRÜ: Nöro-Sembolik AI & Lean 4',
        titleTr: 'İntegral Tabloları ve Bilgisayarlı Cebir Sistemleri',
        titleEn: 'Integral Tables and Computer Algebra Systems',
        descTr: 'İntegral tabloları, indirgeme bağıntıları, şablon eşleme, Bilgisayarlı Cebir Sistemleri (CAS) sembolik çözümleri, sahte süreksizlik dal düzeltmeleri ve AlphaProof/Lean 4 nöro-sembolik doğrulama döngüleri.',
        descEn: 'Integral tables, reduction formulas, template matching, Computer Algebra System (CAS) symbolic solutions, branch cut spurious discontinuity corrections, and AlphaProof/Lean 4 neuro-symbolic verification loops.'
      },
      {
        id: 'thomas-08-07-numerical-integration',
        code: '§8.7',
        sourceBadge: 'Thomas Ch. 8 (s. 494)',
        bridgeBadge: 'KÖPRÜ: PINNs & Neural ODE Kuadratür',
        titleTr: 'Sayısal İntegrasyon: Trapez ve Simpson Yöntemleri',
        titleEn: 'Numerical Integration: Trapezoidal & Simpson\'s Rules',
        descTr: 'Analitik ters türevi olmayan integraller, Trapez ve Simpson 1/3 yöntemleri, O(h²) ve O(h⁴) hata sınırları, kübik polinom kesinliği ve PINNs/Neural ODE yapay zekâ modellerinde sayısal kararlılık.',
        descEn: 'Numerical quadrature for non-elementary integrals, Trapezoidal and Simpson\'s 1/3 rules, O(h²) and O(h⁴) theoretical error bounds, cubic polynomial exactness, and numerical stability in PINNs/Neural ODE models.'
      },
      {
        id: 'thomas-08-08-improper-integrals',
        code: '§8.8',
        sourceBadge: 'Thomas Ch. 8 (s. 504)',
        bridgeBadge: 'KÖPRÜ: Kalın Kuyruklu Olasılık & Kırpma',
        titleTr: 'Has Olmayan İntegraller: Sonsuz Sınırlar ve Düşey Asimptotlar',
        titleEn: 'Improper Integrals: Infinite Limits and Vertical Asymptotes',
        descTr: 'Sonsuz sınırlar (Tip I), düşey asimptot tekillikleri (Tip II), p-integrali kriterleri, Gabriel Borusu paradoksu, üstel/Gauss sönümleme ve derin üretken modellerde bölüşüm fonksiyonu (Z) ile gradyan kırpma.',
        descEn: 'Infinite integration limits (Type I), vertical asymptote singularities (Type II), p-integral criteria, Gabriel\'s horn paradox, exponential/Gaussian tails, and partition functions (Z) with gradient clipping in deep generative models.'
      },
      {
        id: 'thomas-08-09-probability',
        code: '§8.9',
        sourceBadge: 'Thomas Ch. 8 (s. 515)',
        bridgeBadge: 'KÖPRÜ: MLE & Varyans Çöküşü',
        titleTr: 'Olasılık: Sürekli Rastgele Değişkenler ve Yoğunluk Fonksiyonları',
        titleEn: 'Probability: Continuous Random Variables & Density Functions',
        descTr: 'Sürekli olasılık yoğunluğu f(x), kümülatif dağılım F(x), FTC bağıntısı f(x)=F\'(x), beklenen değer kütle merkezi, varyans yayılımı ve yapay zekâda Maksimum Olabilirlik (MLE) ile varyans çöküşü.',
        descEn: 'Continuous probability density f(x), cumulative distribution F(x), FTC duality f(x)=F\'(x), expected value center of mass, variance dispersion, and Maximum Likelihood Estimation (MLE) variance collapse in AI.'
      }
    ]
  },
  {
    chapterId: 'ch-7-integrals-and-transcendental-functions',
    numberTr: 'BÖLÜM 7',
    numberEn: 'CHAPTER 7',
    titleTr: 'İntegraller ve Aşkın Fonksiyonlar (Integrals and Transcendental Functions)',
    titleEn: 'Integrals and Transcendental Functions',
    topics: [
      {
        id: 'thomas-07-01-the-logarithm-defined-as-an-integral',
        code: '§7.1',
        sourceBadge: 'Thomas Ch. 7 (s. 420)',
        bridgeBadge: 'KÖPRÜ: Log-Likelihood & Log-Sum-Exp',
        titleTr: 'İntegral Olarak Tanımlanan Logaritma',
        titleEn: 'The Logarithm Defined as an Integral',
        descTr: 'Kuvvet kuralı boşluğu (n = -1), hiperbolik alan integrali ln(x) = ∫₁ˣ (1/t) dt, FTC türevi d/dx ln(x) = 1/x, cebirsel kuralların kalkülüs ispatları, Euler sayısı e (ln e = 1) ve yapay zekâda sayısal taşmayı önleyen Log-Sum-Exp stabilizasyonu.',
        descEn: 'Power rule void (n = -1), hyperbolic area integral ln(x) = ∫₁ˣ (1/t) dt, FTC derivative d/dx ln(x) = 1/x, calculus proofs of log rules, Euler e (ln e = 1), and AI Log-Sum-Exp numerical stabilization.'
      },
      {
        id: 'thomas-07-02-exponential-change-separable-equations',
        code: '§7.2',
        sourceBadge: 'Thomas Ch. 7 (s. 429)',
        bridgeBadge: 'KÖPRÜ: LR Azalımı & Ağırlık Çürümesi ODE',
        titleTr: 'Üstel Değişim ve Ayrılabilir Diferansiyel Denklemler',
        titleEn: 'Exponential Change and Separable Differential Equations',
        descTr: 'Üstel büyüme/bozunma dy/dt = ky (y = y₀ e^{kt}), yarı ömür t₁/₂ = ln 2 / |k|, Newton soğuma yasası dT/dt = -k(T - T_s), ayrılabilir denklemler, eğim alanı, Euler adımları ve optimizasyon öğrenme oranı & ağırlık çürümesi gradyan akışı.',
        descEn: 'Exponential growth/decay dy/dt = ky (y = y₀ e^{kt}), half-life t₁/₂ = ln 2 / |k|, Newton’s law of cooling dT/dt = -k(T - T_s), separable ODEs, slope fields, Euler steps, and optimization LR schedules & weight decay gradient flows.'
      },
      {
        id: 'thomas-07-03-hyperbolic-functions',
        code: '§7.3',
        sourceBadge: 'Thomas Ch. 7 (s. 439)',
        bridgeBadge: 'KÖPRÜ: Tanh Aktivasyonu & Doyum',
        titleTr: 'Hiperbolik Fonksiyonlar',
        titleEn: 'Hyperbolic Functions',
        descTr: 'Birim hiperbol x² - y² = 1 geometrisi, sinh, cosh, tanh tanımları, cosh² - sinh² = 1 özdeşliği, asılı katenar kablo denklemi y = a cosh(x/a), ters hiperbolikler ve yapay zekâda sıfır-merkezli Tanh aktivasyonu ile kaybolan gradyan problemi.',
        descEn: 'Unit hyperbola x² - y² = 1 geometry, sinh, cosh, tanh definitions, cosh² - sinh² = 1 identity, catenary cable y = a cosh(x/a), inverse hyperbolics, and zero-centered Tanh activation dynamics with vanishing gradient saturation in deep learning.'
      },
      {
        id: 'thomas-07-04-relative-rates-of-growth',
        code: '§7.4',
        sourceBadge: 'Thomas Ch. 7 (s. 449)',
        bridgeBadge: 'KÖPRÜ: Transformer Dikkat O(N²)',
        titleTr: 'Bağıl Büyüme Oranları',
        titleEn: 'Relative Rates of Growth',
        descTr: 'Sonsuza gidişte limit oranları, üstel baskınlık (eˣ ≫ xᵏ), logaritmik sönümleme (ln x ≪ xᵃ), aynı hızda büyüme (f = O(g)), Büyük-O / Küçük-o hiyerarşisi ve yapay zekâda Transformer Self-Attention O(N²) karmaşıklığı.',
        descEn: 'Limit ratios at infinity, exponential dominance (eˣ ≫ xᵏ), logarithmic slowness (ln x ≪ xᵃ), same-rate growth (f = O(g)), Big-O / Little-o hierarchies, and Transformer Self-Attention quadratic scaling.'
      }
    ]
  },
  {
    chapterId: 'ch-6-applications-of-definite-integrals',
    numberTr: 'BÖLÜM 6',
    numberEn: 'CHAPTER 6',
    titleTr: 'Belirli İntegralin Uygulamaları (Applications of Definite Integrals)',
    titleEn: 'Applications of Definite Integrals',
    topics: [
      {
        id: 'thomas-06-01-volumes-using-cross-sections',
        code: '§6.1',
        sourceBadge: 'Thomas Ch. 6 (s. 365)',
        bridgeBadge: 'KÖPRÜ: BT/MRI Dilimleme & NeRF',
        titleTr: 'Kesitlerle Hacim Hesabı',
        titleEn: 'Volumes Using Cross-Sections',
        descTr: 'Cavalieri İlkesi, genel dilimleme yöntemi V = ∫ A(x) dx, dönel katılarda Disk ve Halka (Washer) yöntemleri, geometrik kesitli yapılar, dy dilimleme ve 3B NeRF hacimsel rendering.',
        descEn: 'Cavalieri’s Principle, general slicing V = ∫ A(x) dx, Disk and Washer revolution methods, geometric cross-sections, dy-slicing, and 3D NeRF volumetric rendering.'
      },
      {
        id: 'thomas-06-02-volumes-using-cylindrical-shells',
        code: '§6.2',
        sourceBadge: 'Thomas Ch. 6 (s. 376)',
        bridgeBadge: 'KÖPRÜ: 3D LiDAR & CUDA',
        titleTr: 'Silindirik Kabuklarla Hacim Hesabı',
        titleEn: 'Volumes Using Cylindrical Shells',
        descTr: 'Dönme eksenine paralel silindirik kabuklar (V = 2π ∫ r(x) h(x) dx), cebirsel kilitlenmeyi aşma, açılan şerit animasyonu ve 3B LiDAR radyal vokselleştirme.',
        descEn: 'Cylindrical shell integration (V = 2π ∫ r(x) h(x) dx), overcoming inversion deadlock, unrolling shell animation, and 3D LiDAR radial voxelization in CUDA.'
      },
      {
        id: 'thomas-06-03-arc-length',
        code: '§6.3',
        sourceBadge: 'Thomas Ch. 6 (s. 384)',
        bridgeBadge: 'KÖPRÜ: Robotik Yörünge & Sabit Hız',
        titleTr: 'Yay Uzunluğu',
        titleEn: 'Arc Length',
        descTr: 'Eğri yay uzunluğu formülü L = ∫ √(1 + [f\'(x)]²) dx, Ortalama Değer Teoremi ile kiriş çokgeni yakınsama kanıtı, dy integrali ve robotik kol/araçlarda sabit hızlı sarsıntısız yörünge parametrelendirmesi.',
        descEn: 'Arc length formula L = ∫ √(1 + [f\'(x)]²) dx, chord polygon convergence proof via MVT, dy-integration, and constant-speed zero-jerk spline trajectory parameterization in robotics.'
      },
      {
        id: 'thomas-06-04-areas-of-surfaces-of-revolution',
        code: '§6.4',
        sourceBadge: 'Thomas Ch. 6 (s. 390)',
        bridgeBadge: 'KÖPRÜ: 3B Mesh Alanı & Fotometri',
        titleTr: 'Dönel Yüzeylerin Alanları',
        titleEn: 'Areas of Surfaces of Revolution',
        descTr: 'Dönel yüzey alanı S = ∫ 2π r √(1 + [f\'(x)]²) dx, kesik koni (frustum) yanal alanı geometrisi, x ve y dönme ekseni yarıçapları, Cebrail\'in Borusu paradoksu ve 3B çokgen ağ (mesh) UV doku haritalama ile fotometrik ışınım simülasyonları.',
        descEn: 'Surface area of revolution S = ∫ 2π r √(1 + [f\'(x)]²) dx, conical frustum lateral geometry, x- and y-axis radii, Gabriel\'s Horn paradox, and 3D polygonal mesh UV unwrapping with photometric radiance flux.'
      },
      {
        id: 'thomas-06-05-work-and-fluid-forces',
        code: '§6.5',
        sourceBadge: 'Thomas Ch. 6 (s. 395)',
        bridgeBadge: 'KÖPRÜ: PINN & İş-Enerji',
        titleTr: 'İş ve Akışkan Kuvvetleri',
        titleEn: 'Work and Fluid Forces',
        descTr: 'Değişken kuvvet iş integrali W = ∫ F(x) dx, Hooke yasası yay gerilmesi, sıvı tankı pompalama integrali, dikey baraj plakalarında hidrostatik sıvı kuvveti F = ∫ ρ g y w(y) dy, ağır kablo çekme ve Physics-Informed Neural Networks (PINNs) ile enerji korunumu.',
        descEn: 'Variable force work integral W = ∫ F(x) dx, Hooke\'s law spring mechanics, tank pumping, hydrostatic force on vertical submerged plates F = ∫ ρ g y w(y) dy, cable hauling, and energy conservation in Physics-Informed Neural Networks (PINNs).'
      },
      {
        id: 'thomas-06-06-moments-and-centers-of-mass',
        code: '§6.6',
        sourceBadge: 'Thomas Ch. 6 (s. 404)',
        bridgeBadge: 'KÖPRÜ: Robotik ZMP & CoM Denge',
        titleTr: 'Momentler ve Kütle Merkezleri',
        titleEn: 'Moments and Centers of Mass',
        descTr: '1B çubuk kütle merkezi, 2B düzlemsel homojen levhalarda eksen momentleri (My = ∫ x(f-g) dx, Mx = ½ ∫ (f²-g²) dx), ağırlık merkezi koordinatları (x̄, ȳ), Pappus dönel hacim teoremi (V = 2π ȳ A) ve iki ayaklı insansı robotlarda Sıfır Moment Noktası (ZMP) dinamik denge kontrolü.',
        descEn: '1D linear rod centers of mass, 2D planar lamina moments about axes (My = ∫ x(f-g) dx, Mx = ½ ∫ (f²-g²) dx), centroid coordinates (x̄, ȳ), Theorem of Pappus for volumes (V = 2π ȳ A), and Zero Moment Point (ZMP) dynamic balance in humanoid robotics.'
      }
    ]
  },
  {
    chapterId: 'ch-5-integrals',
    numberTr: 'BÖLÜM 5',
    numberEn: 'CHAPTER 5',
    titleTr: 'İntegraller (Integrals)',
    titleEn: 'Integrals',
    topics: [
      {
        id: 'thomas-05-01-area-and-estimating-with-finite-sums',
        code: '§5.1',
        sourceBadge: 'Thomas Ch. 5 (s. 299)',
        bridgeBadge: 'KÖPRÜ: AUC-ROC & Ayrık Toplam',
        titleTr: 'Alan ve Sonlu Toplamlarla Tahmin',
        titleEn: 'Area and Estimating with Finite Sums',
        descTr: 'Parabollik alan tahmini, LRAM/RRAM/MRAM/Yamuk yaklaşımları, Sıkıştırma (Sandwich) alt-üst sınırları, O(1/n) vs O(1/n²) hata yakınsaması ve yapay zekâda AUC-ROC / kümülatif tensör toplamı köprüsü.',
        descEn: 'Parabolic area estimation, LRAM/RRAM/MRAM/Trapezoidal rules, Squeeze/Sandwich lower-upper bounds, O(1/n) vs O(1/n²) error convergence, and AUC-ROC / cumulative tensor sum bridge in AI.'
      },
      {
        id: 'thomas-05-02-sigma-notation-and-limits-of-finite-sums',
        code: '§5.2',
        sourceBadge: 'Thomas Ch. 5 (s. 309)',
        bridgeBadge: 'KÖPRÜ: Vektörel İndirgeme & Kahan',
        titleTr: 'Sigma Gösterimi ve Sonlu Toplamların Limitleri',
        titleEn: 'Sigma Notation & Limits of Finite Sums',
        descTr: 'Sigma cebirsel kuralları, Gauss tamsayı toplamı n(n+1)/2, kareler toplamı n(n+1)(2n+1)/6, n sonsuza giderken Riemann toplamının analitik limite yakınsaması ve GPU paralel ağaç indirgemesi.',
        descEn: 'Algebraic Sigma linearity rules, Gauss sum n(n+1)/2, sum of squares n(n+1)(2n+1)/6, limits of Riemann sums as n -> inf yielding exact area, and GPU tree reduction.'
      },
      {
        id: 'thomas-05-03-the-definite-integral',
        code: '§5.3',
        sourceBadge: 'Thomas Ch. 5 (s. 316)',
        bridgeBadge: 'KÖPRÜ: Sürekli Beklenti & Monte Carlo',
        titleTr: 'Belirli İntegral',
        titleEn: 'The Definite Integral',
        descTr: 'Riemann toplamı limiti, bölüntü normu ||P|| -> 0, sürekli fonksiyonların integrallenebilirliği, net işaretli alan, belirli integralin cebirsel kuralları, ortalama değer ve Monte Carlo integrasyonu.',
        descEn: 'Riemann sum limit, partition norm ||P|| -> 0, integrability of continuous functions, net signed area, algebraic integral rules, mean value of a function, and Monte Carlo integration.'
      },
      {
        id: 'thomas-05-04-the-fundamental-theorem-of-calculus',
        code: '§5.4',
        sourceBadge: 'Thomas Ch. 5 (s. 328)',
        bridgeBadge: 'KÖPRÜ: Nöral ODE & Sürekli Akışlar',
        titleTr: 'Kalkülüsün Temel Teoremi',
        titleEn: 'The Fundamental Theorem of Calculus',
        descTr: 'Birikim fonksiyonu F(x), FTC 1. Kısım d/dx ∫_a^x f(t) dt = f(x), Leibniz zincir kuralı, FTC 2. Kısım F(b) - F(a) değerlendirmesi, net yer değiştirme ve Nöral ODE sürekli akışları.',
        descEn: 'Accumulation function F(x), FTC Part 1 d/dx ∫_a^x f(t) dt = f(x), Leibniz chain rule, FTC Part 2 evaluation theorem F(b) - F(a), kinematics net displacement, and Neural ODE continuous flows.'
      },
      {
        id: 'thomas-05-05-indefinite-integrals-and-the-substitution-method',
        code: '§5.5',
        sourceBadge: 'Thomas Ch. 5 (s. 339)',
        bridgeBadge: 'KÖPRÜ: Normalizing Flows & Jacobi',
        titleTr: 'Belirsiz İntegraller ve Değişken Değiştirme Yöntemi',
        titleEn: 'Indefinite Integrals and the Substitution Method',
        descTr: 'Tersine zincir kuralı, u-ikamesi diferansiyel dönüşümü du = g\'(x) dx, sabit çarpan ayarlamaları, ters türev ailesi F(x) + C ve Normalizing Flows Jacobi esnemesi.',
        descEn: 'The Chain Rule in reverse, u-substitution differential scaling du = g\'(x) dx, constant adjustments, antiderivative family F(x) + C, and Normalizing Flows Jacobian stretching.'
      },
      {
        id: 'thomas-05-06-definite-substitutions-and-area-between-curves',
        code: '§5.6',
        sourceBadge: 'Thomas Ch. 5 (s. 347)',
        bridgeBadge: 'KÖPRÜ: Wasserstein & TV Mesafesi',
        titleTr: 'Belirli İntegralde Değişken Değiştirme ve Eğriler Arasındaki Alan',
        titleEn: 'Definite Substitutions & Area Between Curves',
        descTr: 'Sınır dönüşümü ∫_{g(a)}^{g(b)} f(u) du, x\'e geri dönüşsüz doğrudan değerlendirme, çift/tek fonksiyon simetrileri, iki eğri arasındaki alan, dy entegrasyonu ve GAN dağılım mesafesi.',
        descEn: 'Transformed bounds ∫_{g(a)}^{g(b)} f(u) du, evaluation without back-substitution, even/odd symmetries, area between curves, dy integration, and GAN divergence metrics.'
      }
    ]
  },
  {
    chapterId: 'ch-4-applications-of-derivatives',
    numberTr: 'BÖLÜM 4',
    numberEn: 'CHAPTER 4',
    titleTr: 'Türev Uygulamaları (Applications of Derivatives)',
    titleEn: 'Applications of Derivatives',
    topics: [
      {
        id: 'thomas-04-01-extreme-values',
        code: '§4.1',
        sourceBadge: 'Thomas Ch. 4 (s. 223)',
        bridgeBadge: 'KÖPRÜ: Kutu Kısıtlı Optimizasyon',
        titleTr: 'Fonksiyonların Ekstremum Değerleri',
        titleEn: 'Extreme Values of Functions',
        descTr: 'Ekstremum Değer Teoremi (EVT), Fermat Teoremi (f\'(c)=0), sivri uçlar (cusp/corner), Thomas 3-adım prosedürü ve yapay zekâda kutu kısıtlı optimizasyon (aktif sınırlar).',
        descEn: 'Extreme Value Theorem (EVT), Fermat’s Theorem (f\'(c)=0), cusps and corners, Thomas 3-step procedure, and box-constrained optimization with active boundaries in machine learning.'
      },
      {
        id: 'thomas-04-02-mean-value-theorem',
        code: '§4.2',
        sourceBadge: 'Thomas Ch. 4 (s. 232)',
        bridgeBadge: 'KÖPRÜ: Lipschitz İniş Lemması',
        titleTr: 'Ortalama Değer Teoremi',
        titleEn: 'The Mean Value Theorem',
        descTr: 'Rolle Teoremi, sekant kirişine paralel teğet c noktaları, hız koridoru radar modeli ve yapay zekâda Lipschitz gradyan yakınsama sınırı.',
        descEn: 'Rolle’s Theorem, parallel tangent c points, average speed enforcement radar model, and Lipschitz gradient descent convergence bounds in AI.'
      },
      {
        id: 'thomas-04-03-monotonicity-and-first-derivative-test',
        code: '§4.3',
        sourceBadge: 'Thomas Ch. 4 (s. 242)',
        bridgeBadge: 'KÖPRÜ: Gradyan Yönü & Momentum',
        titleTr: 'Monoton Fonksiyonlar ve Birinci Türev Testi',
        titleEn: 'Monotonic Functions & First Derivative Test',
        descTr: 'Türev işaretiyle artan/azalan aralıklar, Thomas 4 adımlı işaret tablosu, yerel tepe/çukur tespiti ve yapay zekâda eyer noktalarında momentum kurtarması.',
        descEn: 'Increasing/decreasing intervals via derivative signs, Thomas 4-step sign chart, local extrema detection, and momentum escaping saddle plateaus in AI.'
      },
      {
        id: 'thomas-04-04-concavity-curve-sketching',
        code: '§4.4',
        sourceBadge: 'Thomas Ch. 4 (s. 248)',
        bridgeBadge: 'KÖPRÜ: Hessian & Newton-Raphson',
        titleTr: 'Dışbükeylik ve Eğri Çizimi',
        titleEn: 'Concavity & Curve Sketching',
        descTr: 'İkinci türev işareti, konkav yukarı/aşağı teğet konumu, büküm noktaları, Teorem 5 (2. Türev Testi) ve yapay zekâda Hessian destekli 2. mertebe optimizasyon.',
        descEn: 'Second derivative sign, concave up/down tangent positioning, points of inflection, Theorem 5 (Second Derivative Test), and Hessian-driven 2nd-order optimization in AI.'
      },
      {
        id: 'thomas-04-05-indeterminate-forms-lhopitals-rule',
        code: '§4.5',
        sourceBadge: 'Thomas Ch. 4 (s. 258)',
        bridgeBadge: 'KÖPRÜ: Log-Sum-Exp & Softmax',
        titleTr: "Belirsiz Şekiller ve L'Hôpital Kuralı",
        titleEn: "Indeterminate Forms & L'Hôpital's Rule",
        descTr: '0/0 ve ∞/∞ belirsizlikleri, Cauchy MVT ispatı, ardışık türev adımları, tuzak durumlar ve derin öğrenmede Log-Sum-Exp sayısal kararlılığı.',
        descEn: '0/0 and inf/inf indeterminacies, Cauchy MVT proof, sequential derivatives, invalid pitfall forms, and Log-Sum-Exp numerical stability in deep learning.'
      },
      {
        id: 'thomas-04-06-applied-optimization',
        code: '§4.6',
        sourceBadge: 'Thomas Ch. 4 (s. 264)',
        bridgeBadge: 'KÖPRÜ: Kısıtlı PGD & Tasarım',
        titleTr: 'Uygulamalı Optimizasyon',
        titleEn: 'Applied Optimization',
        descTr: 'Thomas 6 adımlı prosedür, kutu katlama (x=L/6), silindirik teneke kutu maliyet minimizasyonu (h=2r), Fermat en kısa zaman (Snell yasası) ve derin öğrenmede Projected Gradient Descent.',
        descEn: 'Thomas 6-step procedure, box folding (x=L/6), can cost minimization (h=2r), Fermat least-time Snell law, and Projected Gradient Descent in AI.'
      },
      {
        id: 'thomas-04-07-newtons-method',
        code: '§4.7',
        sourceBadge: 'Thomas Ch. 4 (s. 276)',
        bridgeBadge: 'KÖPRÜ: 2. Mertebe Newton & Hessian',
        titleTr: 'Newton Yöntemi',
        titleEn: "Newton's Method",
        descTr: 'Teğet doğrusu ile lineerleştirme, karesel yakınsama, Thomas kübik örneği, yatay teğet/patolojik döngüler ve 2. mertebe Newton optimizasyonu.',
        descEn: "Tangent line linearization, quadratic convergence, Thomas cubic example, horizontal tangent/pathological cycle traps, and 2nd-order Newton optimization in AI."
      },
      {
        id: 'thomas-04-08-antiderivatives',
        code: '§4.8',
        sourceBadge: 'Thomas Ch. 4 (s. 281)',
        bridgeBadge: 'KÖPRÜ: Neural ODE & Birikim',
        titleTr: 'Ters Türevler (Belirsiz İntegral)',
        titleEn: 'Antiderivatives',
        descTr: 'Teorem 8 en genel ters türev (+C eğri ailesi), eğim alanları (direction fields), (x₀, y₀) başlangıç değer problemleri (IVP), serbest düşme kinematiği ve sürekli derinlikli yapay zekâda Neural ODE / gradyan birikimi.',
        descEn: 'Theorem 8 general antiderivatives (+C family), slope fields, initial value problems (IVPs), free-fall kinematics, and continuous-depth Neural ODEs / gradient accumulation in AI.'
      }
    ]
  },
  {
    chapterId: 'ch-3-derivatives',
    numberTr: 'BÖLÜM 3',
    numberEn: 'CHAPTER 3',
    titleTr: 'Türevler (Derivatives)',
    titleEn: 'Derivatives',
    topics: [
      {
        id: 'thomas-03-01-tangents-and-derivative-at-a-point',
        code: '§3.1',
        sourceBadge: 'Thomas Ch. 3 (s. 123)',
        bridgeBadge: 'KÖPRÜ: Loss Gradyanı',
        titleTr: 'Teğetler ve Bir Noktada Türev',
        titleEn: 'Tangents & the Derivative at a Point',
        descTr: 'Fark bölümü limiti, sekanttan teğete dinamik dönüşüm, köşe ve dik teğet tespiti ve tek parametreli yapay zekâ loss gradyanı.',
        descEn: 'Limit of difference quotients, dynamic secants to tangent, corners & vertical tangents, and single-parameter loss gradient.'
      },
      {
        id: 'thomas-03-02-the-derivative-as-a-function',
        code: '§3.2',
        sourceBadge: 'Thomas Ch. 3 (s. 128)',
        bridgeBadge: 'KÖPRÜ: Dual Number Autodiff',
        titleTr: 'Bir Fonksiyon Olarak Türev',
        titleEn: 'The Derivative as a Function',
        descTr: 'Türev fonksiyonu f\'(x), eşzamanlı eğim izleme (derivative tracing), dom(f\') kısıtları, köşeler, dik teğetler ve dual sayılarla ileri yönlü autodiff.',
        descEn: 'Derivative function f\'(x), synchronized derivative tracing, domain constraints dom(f\'), corners, vertical tangents, and forward autodiff via dual numbers.'
      },
      {
        id: 'thomas-03-03-differentiation-rules',
        code: '§3.3',
        sourceBadge: 'Thomas Ch. 3 (s. 136)',
        bridgeBadge: 'KÖPRÜ: Sembolik Türevleme',
        titleTr: 'Türev Kuralları',
        titleEn: 'Differentiation Rules',
        descTr: 'Kuvvet, sabit çarpan, toplam, çarpım ve bölüm kuralları, polinom türevleri ve sembolik otomatik türevleme temelleri.',
        descEn: 'Power, constant multiple, sum, product, and quotient rules, polynomial derivatives, and symbolic autodiff foundations.'
      },
      {
        id: 'thomas-03-04-rate-of-change',
        code: '§3.4',
        sourceBadge: 'Thomas Ch. 3 (s. 146)',
        bridgeBadge: 'KÖPRÜ: Momentum Optimizasyonu',
        titleTr: 'Değişim Oranı Olarak Türev',
        titleEn: 'The Derivative as a Rate of Change',
        descTr: 'Konum, anlık hız, sürat ve ivme hiyerarşisi, düşey atış hareketi ve SGD momentum optimizasyonu fiziksel analojisi.',
        descEn: 'Hierarchy of position, instantaneous velocity, speed, and acceleration, vertical projectile motion, and SGD momentum physical analogy.'
      },
      {
        id: 'thomas-03-05-trigonometric-derivatives',
        code: '§3.5',
        sourceBadge: 'Thomas Ch. 3 (s. 156)',
        bridgeBadge: 'KÖPRÜ: Transformer Pozisyon Kodlama',
        titleTr: 'Trigonometrik Fonksiyonların Türevleri',
        titleEn: 'Derivatives of Trigonometric Functions',
        descTr: 'Birim çemberde teğet hız vektörleri, sinüs/kosinüs limit ispatları ve Transformer mimarisinde sinüzoidal pozisyon kodlaması.',
        descEn: 'Tangent velocity vectors on the unit circle, sine/cosine limit proofs, and sinusoidal positional encodings in Transformers.'
      },
      {
        id: 'thomas-03-06-the-chain-rule',
        code: '§3.6',
        sourceBadge: 'Thomas Ch. 3 (s. 163)',
        bridgeBadge: 'KÖPRÜ: Backpropagation',
        titleTr: 'Zincir Kuralı',
        titleEn: 'The Chain Rule',
        descTr: 'Mekanik dişli oranı ve iç içe fonksiyon çarpanı dy/dx = (dy/du)(du/dx), dış-iç kuralı ve derin öğrenme geriye yayılım (backprop) algoritması.',
        descEn: 'Mechanical gear ratios and composite multipliers dy/dx = (dy/du)(du/dx), outside-inside rule, and deep learning backpropagation.'
      },
      {
        id: 'thomas-03-07-implicit-differentiation',
        code: '§3.7',
        sourceBadge: 'Thomas Ch. 3 (s. 171)',
        bridgeBadge: 'KÖPRÜ: Implicit Neural / SDF',
        titleTr: 'Kapalı Fonksiyon Türevi',
        titleEn: 'Implicit Differentiation',
        descTr: 'Kapalı eğriler (çember, Descartes yaprağı), zincir kuralı ile dy/dx izolasyonu ve 3B derin öğrenmede SDF / Seviye Kümeleri yüzey normalleri.',
        descEn: 'Implicit curves (circles, folium of Descartes), isolating dy/dx via chain rule, and SDF / Level Set surface normals in 3D deep learning.'
      },
      {
        id: 'thomas-03-08-derivatives-of-inverse-functions-and-logarithms',
        code: '§3.8',
        sourceBadge: 'Thomas Ch. 3 (s. 177)',
        bridgeBadge: 'KÖPRÜ: Cross-Entropy & Flows',
        titleTr: 'Ters Fonksiyonlar ve Logaritma Türevleri',
        titleEn: 'Derivatives of Inverse Functions and Logarithms',
        descTr: 'y=x simetrisi ve ters türev teoremi (f⁻¹)\'(b) = 1/f\'(a), d/dx[ln x] = 1/x, logaritmik türevleme ve Çapraz Entropi gradyan koruması.',
        descEn: 'y=x symmetry and inverse derivative theorem (f⁻¹)\'(b) = 1/f\'(a), d/dx[ln x] = 1/x, logarithmic differentiation, and Cross-Entropy gradient preservation.'
      },
      {
        id: 'thomas-03-09-inverse-trigonometric-functions',
        code: '§3.9',
        sourceBadge: 'Thomas Ch. 3 (s. 187)',
        bridgeBadge: 'KÖPRÜ: Robotik Açı / atan2',
        titleTr: 'Ters Trigonometrik Fonksiyonlar',
        titleEn: 'Inverse Trigonometric Functions',
        descTr: 'Birebirlik tanım aralıkları, arcsin/arccos/arctan türevlerinin dik üçgenle geometrik ispatı ve robotik odometri / EKF yönelim açısı kestirimi.',
        descEn: 'Restricted domains, right-triangle geometric proofs of arcsin/arccos/arctan derivatives, and robotic odometry / EKF orientation recovery.'
      },
      {
        id: 'thomas-03-10-related-rates',
        code: '§3.10',
        sourceBadge: 'Thomas Ch. 3 (s. 193)',
        bridgeBadge: 'KÖPRÜ: PINN Diferansiyel Kısıtı',
        titleTr: 'İlişkili Değişim Oranları',
        titleEn: 'Related Rates',
        descTr: 'Zamana bağlı değişkenler, 5 klasik model (merdiven, konik depo, dalga, radar, balon) ve PINN diferansiyel kısıt kaybı köprüsü.',
        descEn: 'Coupled time-dependent rates, 5 classical models (ladder, conical tank, ripple, radar, balloon), and PINN differential constraint loss.'
      },
      {
        id: 'thomas-03-11-linearization-differentials',
        code: '§3.11',
        sourceBadge: 'Thomas Ch. 3 (s. 202)',
        bridgeBadge: 'KÖPRÜ: 1. Mertebe Taylor',
        titleTr: 'Lineerleştirme ve Diferansiyeller',
        titleEn: 'Linearization and Differentials',
        descTr: 'Teğet doğrusu L(x), diferansiyel dy vs Δy ayrımı, mikroskop hata tüneli ve derin öğrenmede SGD güven bölgesi (trust region).',
        descEn: 'Tangent line L(x), dy vs Δy distinction, microscope error corridor, and SGD trust region in deep learning.'
      }
    ]
  },
  {
    chapterId: 'ch-2-limits',
    numberTr: 'BÖLÜM 2',
    numberEn: 'CHAPTER 2',
    titleTr: 'Limitler ve Süreklilik (Limits & Continuity)',
    titleEn: 'Limits & Continuity',
    topics: [
      {
        id: 'thomas-02-01-rates-of-change-tangents',
        code: '§2.1',
        sourceBadge: 'Thomas Ch. 2 (s. 59)',
        bridgeBadge: 'KÖPRÜ: Sayısal Gradyan',
        titleTr: 'Değişim Oranları ve Eğrilere Teğetler',
        titleEn: 'Rates of Change & Tangents',
        descTr: 'Galileo serbest düşme hızı, sekant kirişi eğimi, h→0 yaklaşımı ve sonlu farklarda katastrofik iptal analizi.',
        descEn: 'Galileo free-fall velocity, secant chord slopes, h→0 approach, and finite difference catastrophic cancellation.'
      },
      {
        id: 'thomas-02-02-limit-of-a-function-limit-laws',
        code: '§2.2',
        sourceBadge: 'Thomas Ch. 2 (s. 67)',
        bridgeBadge: 'KÖPRÜ: Floating Point',
        titleTr: 'Bir Fonksiyonun Limiti ve Limit Yasaları',
        titleEn: 'Limit of a Function & Limit Laws',
        descTr: 'İki taraflı limit yaklaşımı, kaldırılabilir delik süreksizliği, 6 limit yasası ve Sıkıştırma (Sandwich) Teoremi.',
        descEn: 'Two-sided approach, removable hole discontinuities, 6 fundamental limit laws, and the Squeeze Theorem.'
      },
      {
        id: 'thomas-02-03-precise-definition-limit',
        code: '§2.3',
        sourceBadge: 'Thomas Ch. 2 (s. 78)',
        bridgeBadge: 'KÖPRÜ: Adversarial Robustness',
        titleTr: 'Bir Limitin Kesin Tanımı (ε-δ)',
        titleEn: 'The Precise Definition of a Limit',
        descTr: 'Cauchy-Weierstrass formal ε-δ koridoru, asimetrik min(δ₁, δ₂) tüneli ve yapay zekâ hasmane gürültü direnci.',
        descEn: 'Formal Cauchy-Weierstrass ε-δ tolerance corridor, asymmetric min(δ₁, δ₂), and adversarial robustness.'
      },
      {
        id: 'thomas-02-04-one-sided-limits',
        code: '§2.4',
        sourceBadge: 'Thomas Ch. 2 (s. 88)',
        bridgeBadge: 'KÖPRÜ: ReLU Subgradient',
        titleTr: 'Tek Taraflı Limitler ve Parçalı Modeller',
        titleEn: 'One-Sided Limits & Piecewise Models',
        descTr: 'Sol ve sağ limitler, Teorem 6 iki taraflı varlık kriteri, Heaviside eşik adımı ve ReLU alt-gradyan hesabı.',
        descEn: 'Left and right limits, Theorem 6 two-sided existence, Heaviside step, and ReLU subgradient calculus.'
      },
      {
        id: 'thomas-02-05-continuity',
        code: '§2.5',
        sourceBadge: 'Thomas Ch. 2 (s. 95)',
        bridgeBadge: 'KÖPRÜ: Sürekli Optimizasyon',
        titleTr: 'Süreklilik ve Ara Değer Teoremi (IVT)',
        titleEn: 'Continuity & Intermediate Value Theorem',
        descTr: '3 koşullu süreklilik testi, delik onarımı, IVT bisection kök arayıcısı ve sürekli vekil optimizasyon.',
        descEn: '3-condition continuity test, hole remediation, IVT bisection root finder, and continuous surrogate optimization.'
      },
      {
        id: 'thomas-02-06-limits-involving-infinity-asymptotes',
        code: '§2.6',
        sourceBadge: 'Thomas Ch. 2 (s. 104)',
        bridgeBadge: 'KÖPRÜ: Overflow Normalization',
        titleTr: 'Sonsuzluk İçeren Limitler ve Asimptotlar',
        titleEn: 'Limits Involving Infinity & Asymptotes',
        descTr: 'x→±∞ son davranış, dikey, yatay ve eğik asimptotlar, rasyonel derece ayrımı ve kararlı Softmax normalizasyonu.',
        descEn: 'End behavior x→±∞, vertical/horizontal/oblique asymptotes, rational degree analysis, and stable softmax.'
      }
    ]
  },
  {
    chapterId: 'ch-1-functions',
    numberTr: 'BÖLÜM 1',
    numberEn: 'CHAPTER 1',
    titleTr: 'Fonksiyonlar (Functions)',
    titleEn: 'Functions',
    topics: [
      {
        id: 'thomas-01-01-functions',
        code: '§1.1',
        sourceBadge: 'Thomas Ch. 1 (s. 1)',
        titleTr: 'Fonksiyonlar ve Grafikleri',
        titleEn: 'Functions and Their Graphs',
        descTr: 'Tanım kümesi, görüntü kümesi, dikey doğru testi ve parça parça tanımlı modeller.',
        descEn: 'Domain and range, vertical line test, piecewise models, and elementary functions.'
      },
      {
        id: 'thomas-01-02-combining-functions',
        code: '§1.2',
        sourceBadge: 'Thomas Ch. 1 (s. 15)',
        titleTr: 'Fonksiyonların Birleştirilmesi',
        titleEn: 'Combining Functions',
        descTr: 'Cebirsel işlemler, bileşke (f∘g)(x), yatay-dikey ötelemeler ve simetri dönüşümleri.',
        descEn: 'Algebraic combinations, composition (f∘g)(x), shifting, scaling, and reflections.'
      },
      {
        id: 'thomas-01-03-trigonometric-functions',
        code: '§1.3',
        sourceBadge: 'Thomas Ch. 1 (s. 24)',
        bridgeBadge: 'KÖPRÜ: Transformer Encoding',
        titleTr: 'Trigonometrik Fonksiyonlar',
        titleEn: 'Trigonometric Functions',
        descTr: 'Birim çember, radyan dinamiği, sinüs/kosinüs dalgaları ve Transformer konumsal kodlama köprüsü.',
        descEn: 'Unit circle, radian dynamics, sine/cosine waves, and Transformer positional encodings.'
      },
      {
        id: 'thomas-01-04-graphing-software',
        code: '§1.4',
        sourceBadge: 'Thomas Ch. 1 (s. 35)',
        titleTr: 'Grafik Çizim Yazılımları',
        titleEn: 'Graphing Software',
        descTr: 'Gözlem pencereleri, örnekleme sıklığı, piksel çözünürlüğü ve grafik aldatmacaları.',
        descEn: 'Viewing windows, sampling frequency, pixel resolution limits, and graphical distortions.'
      },
      {
        id: 'thomas-01-05-exponential-functions',
        code: '§1.5',
        sourceBadge: 'Thomas Ch. 1 (s. 41)',
        titleTr: 'Üstel Fonksiyonlar',
        titleEn: 'Exponential Functions',
        descTr: 'Üstel büyüme, Euler sayısı e, yarılanma ömrü ve bileşik faiz dinamikleri.',
        descEn: 'Exponential growth, Euler number e, radioactive decay, and compound interest.'
      },
      {
        id: 'thomas-01-06-inverse-functions-logarithms',
        code: '§1.6',
        sourceBadge: 'Thomas Ch. 1 (s. 48)',
        titleTr: 'Ters Fonksiyonlar ve Logaritma',
        titleEn: 'Inverse Functions & Logarithms',
        descTr: 'Birebirlik, yatay doğru testi, y=x simetri yansıması ve doğal logaritma ln(x).',
        descEn: 'One-to-one property, horizontal line test, y=x symmetry, and natural logarithm ln(x).'
      }
    ]
  },
  {
    chapterId: 'ch-la-linear-algebra',
    numberTr: 'TAMAMLAYICI',
    numberEn: 'COMPLEMENTARY',
    titleTr: 'Lineer Cebir (Linear Algebra)',
    titleEn: 'Linear Algebra',
    topics: [
      {
        id: 'la-03-matrix-multiplication',
        code: 'LA-03',
        sourceBadge: 'EK: Linear Algebra',
        titleTr: 'Matris Çarpımı ve 2B Dönüşüm',
        titleEn: 'Matrix Multiplication & 2D Transformation',
        descTr: 'Boyut denetimi, satır×sütun iç çarpım izi, adım adım animatör ve 2B birim kare dönüşümü.',
        descEn: 'Dimension checks, row-by-column inner product trace, step animator, and 2D transformation.'
      }
    ]
  }
];

type CurriculumDirectoryProps = Readonly<{
  locale: Locale;
}>;

export function CurriculumDirectory({locale}: CurriculumDirectoryProps) {
  const isTr = locale === 'tr';

  return (
    <section id="curriculum" className="curriculum-section shell" aria-labelledby="curriculum-heading">
      <div className="section-heading">
        <p className="section-index">{isTr ? 'MÜFREDAT' : 'CURRICULUM'}</p>
        <h2 id="curriculum-heading">
          {isTr ? 'İnteraktif Laboratuvarlar Kataloğu' : 'Interactive Labs Catalog'}
        </h2>
      </div>

      <p className="curriculum-lead">
        {isTr
          ? 'Thomas’ Calculus 13e sırasına bağlı, matematik motoru görselleştirmeden ayrılmış 88 tam işlevli laboratuvar. İlgilendiğiniz konuyu seçerek doğrudan çalışmaya başlayabilirsiniz.'
          : '88 fully functioning laboratories aligned with Thomas’ Calculus 13e, decoupled into pure mathematics and presentations. Choose any topic below to open its laboratory.'}
      </p>

      <div className="chapters-container">
        {CHAPTERS.map((chapter) => (
          <div key={chapter.chapterId} className="chapter-group">
            <div className="chapter-header">
              <span className="chapter-badge">{isTr ? chapter.numberTr : chapter.numberEn}</span>
              <h3 className="chapter-title">{isTr ? chapter.titleTr : chapter.titleEn}</h3>
            </div>

            <div className="topics-grid">
              {chapter.topics.map((item) => (
                <article key={item.id} className="topic-card">
                  <div className="topic-card-top">
                    <span className="topic-code">{item.code}</span>
                    <div className="topic-badges">
                      <span className="source-tag-mini">{item.sourceBadge}</span>
                      {item.bridgeBadge && (
                        <span className="bridge-tag-mini">{item.bridgeBadge}</span>
                      )}
                    </div>
                  </div>

                  <h4 className="topic-card-title">
                    {isTr ? item.titleTr : item.titleEn}
                  </h4>

                  <p className="topic-card-desc">
                    {isTr ? item.descTr : item.descEn}
                  </p>

                  <div className="topic-card-action">
                    <Link
                      href={topicPath(item.id, locale)}
                      className="topic-card-link"
                      aria-label={`${item.code} ${isTr ? item.titleTr : item.titleEn} ${isTr ? 'atölyesini aç' : 'open lab'}`}
                    >
                      <span>{isTr ? 'Atölyeyi Aç' : 'Open Lab'}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
