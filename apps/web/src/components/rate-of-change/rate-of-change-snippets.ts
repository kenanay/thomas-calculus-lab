/**
 * Code snippets for Rate of Change - Thomas 3.4
 * Python, TypeScript, C++, Rust examples.
 * All examples evaluate cubic motion s(t) = t³ - 6t² + 9t at t = 2.0.
 */

export type CodeLanguage = 'python' | 'typescript' | 'cpp' | 'rust';

export type CodeSnippet = Readonly<{
  language: CodeLanguage;
  title: { readonly tr: string; readonly en: string };
  code: string;
  explanation: { readonly tr: string; readonly en: string };
}>;

const pythonSnippet: CodeSnippet = {
  language: 'python',
  title: {
    tr: 'Python: Konum, Hız ve İvme Analizi',
    en: 'Python: Position, Velocity, and Acceleration Analysis',
  },
  code: `def analyze_motion(t: float):
    # s(t) = t³ - 6t² + 9t
    s = t**3 - 6*t**2 + 9*t
    # v(t) = s'(t) = 3t² - 12t + 9
    v = 3*t**2 - 12*t + 9
    speed = abs(v)
    # a(t) = v'(t) = 6t - 12
    a = 6*t - 12
    
    # Hareket durumu analizi
    if speed < 1e-6:
        state = "Durgun (Anlık Duraklama)"
    elif v * a > 1e-6:
        state = "Hızlanıyor (v ve a aynı işaretli)"
    elif v * a < -1e-6:
        state = "Yavaşlıyor (v ve a zıt işaretli)"
    else:
        state = "Sabit Hız (İvme = 0)"
        
    direction = "İleri" if v > 1e-6 else ("Geri" if v < -1e-6 else "Duraklama")
    return {"t": t, "s": s, "v": v, "speed": speed, "a": a, "direction": direction, "state": state}

# t = 2.0 anındaki kinematik durum
result = analyze_motion(2.0)
print(f"t={result['t']}: s={result['s']}m, v={result['v']}m/s, a={result['a']}m/s², durum={result['state']}")
# Çıktı: t=2.0: s=2.0m, v=-3.0m/s, a=0.0m/s², durum=Sabit Hız (İvme = 0)`,
  explanation: {
    tr: 'Python ile türev hiyerarşisi (s -> v -> a) hesaplanır ve v * a çarpımının işaretiyle hızlanma/yavaşlama sınıflandırılır. t=2 anında ivme sıfır olduğundan hareket anlık sabit hızdadır.',
    en: 'Computes derivative hierarchy (s -> v -> a) in Python and classifies speeding up vs slowing down using the sign of v * a. At t=2, a=0 representing an instantaneous constant-speed inflection point.',
  },
};

const typescriptSnippet: CodeSnippet = {
  language: 'typescript',
  title: {
    tr: 'TypeScript: Tip Güvenli Kinematik Durum',
    en: 'TypeScript: Type-Safe Kinematic State',
  },
  code: `interface KinematicState {
  t: number;
  s: number;
  v: number;
  speed: number;
  a: number;
  direction: 'forward' | 'backward' | 'stationary';
  motionState: 'speeding-up' | 'slowing-down' | 'constant-speed' | 'rest';
}

function computeKinematics(t: number): KinematicState {
  const s = t * t * t - 6 * t * t + 9 * t;
  const v = 3 * t * t - 12 * t + 9;
  const speed = Math.abs(v);
  const a = 6 * t - 12;

  const EPS = 1e-5;
  const direction = v > EPS ? 'forward' : v < -EPS ? 'backward' : 'stationary';
  
  let motionState: KinematicState['motionState'] = 'constant-speed';
  if (speed < EPS) {
    motionState = 'rest';
  } else if (v * a > EPS) {
    motionState = 'speeding-up';
  } else if (v * a < -EPS) {
    motionState = 'slowing-down';
  }

  return { t, s, v, speed, a, direction, motionState };
}

// Örnek: t = 2.0
const state = computeKinematics(2.0);
console.log(\`t=\${state.t}: s=\${state.s}m, v=\${state.v}m/s, a=\${state.a}m/s², state=\${state.motionState}\`);
// Çıktı: t=2: s=2m, v=-3m/s, a=0m/s², state=constant-speed`,
  explanation: {
    tr: 'TypeScript ile sıkı tipli kinematik veri yapısı ve sayısal kararlılık toleransı ile anlık yön ve hızlanma tespiti.',
    en: 'Strictly-typed kinematic data structures in TypeScript with numerical epsilon bounds for unambiguous direction and acceleration state.',
  },
};

const cppSnippet: CodeSnippet = {
  language: 'cpp',
  title: {
    tr: 'C++: Performanslı Kinematik Hesaplama',
    en: 'C++: High-Performance Kinematics',
  },
  code: `#include <iostream>
#include <cmath>
#include <string>

struct MotionAnalysis {
    double s;
    double v;
    double speed;
    double a;
    std::string state;
};

MotionAnalysis evaluateCubicMotion(double t) {
    double s = t * t * t - 6.0 * t * t + 9.0 * t;
    double v = 3.0 * t * t - 12.0 * t + 9.0;
    double speed = std::abs(v);
    double a = 6.0 * t - 12.0;

    std::string state;
    if (speed < 1e-5) {
        state = "Rest";
    } else if (v * a > 1e-5) {
        state = "Speeding Up";
    } else if (v * a < -1e-5) {
        state = "Slowing Down";
    } else {
        state = "Constant Speed";
    }

    return {s, v, speed, a, state};
}

int main() {
    double t = 2.0;
    auto res = evaluateCubicMotion(t);
    std::cout << "t=" << t << ": s=" << res.s << "m, v=" << res.v 
              << "m/s, a=" << res.a << "m/s², state=" << res.state << std::endl;
    // Çıktı: t=2: s=2m, v=-3m/s, a=0m/s², state=Constant Speed
    return 0;
}`,
  explanation: {
    tr: 'Modern C++ ile hafıza tahsisatsız, doğrudan yığın üzerinde (stack) anlık hız ve ivme hesaplaması.',
    en: 'Stack-allocated zero-heap modern C++ evaluating instantaneous velocity and acceleration with precision.',
  },
};

const rustSnippet: CodeSnippet = {
  language: 'rust',
  title: {
    tr: 'Rust: Sıfır Maliyetli Kinematik Analiz',
    en: 'Rust: Zero-Cost Kinematic Analysis',
  },
  code: `#[derive(Debug, PartialEq)]
pub enum MotionState {
    Rest,
    SpeedingUp,
    SlowingDown,
    ConstantSpeed,
}

#[derive(Debug)]
pub struct Kinematics {
    pub s: f64,
    pub v: f64,
    pub a: f64,
    pub state: MotionState,
}

pub fn evaluate_motion(t: f64) -> Kinematics {
    let s = t * t * t - 6.0 * t * t + 9.0 * t;
    let v = 3.0 * t * t - 12.0 * t + 9.0;
    let a = 6.0 * t - 12.0;
    let speed = v.abs();

    let state = if speed < 1e-5 {
        MotionState::Rest
    } else if v * a > 1e-5 {
        MotionState::SpeedingUp
    } else if v * a < -1e-5 {
        MotionState::SlowingDown
    } else {
        MotionState::ConstantSpeed
    };

    Kinematics { s, v, a, state }
}

fn main() {
    let k = evaluate_motion(2.0);
    println!("t=2.0: s={}m, v={}m/s, a={}m/s², state={:?}", k.s, k.v, k.a, k.state);
    // Çıktı: t=2.0: s=2m, v=-3m/s, a=0m/s², state=ConstantSpeed
}`,
  explanation: {
    tr: 'Rust dilinde cebirsel veri tipi (enum) ile desen eşleme (pattern matching) ve derleme zamanı güvenliği sağlayan kinematik çözümleme.',
    en: 'Algebraic data types and exhaustive pattern matching in Rust for zero-cost, memory-safe kinematic evaluation.',
  },
};

export const rateOfChangeSnippets: readonly CodeSnippet[] = [
  pythonSnippet,
  typescriptSnippet,
  cppSnippet,
  rustSnippet,
];
