/**
 * curvature-snippets.test.ts
 * Golden output verification for polyglot curvature examples
 * Developer: Kenan AY
 */

import { describe, it, expect } from 'vitest';
import {
  curvatureSnippetsPython,
  curvatureSnippetsTypeScript,
  curvatureSnippetsCpp,
  curvatureSnippetsRust
} from './curvature-snippets';

describe('curvature code snippets', () => {
  it('exports Python snippet', () => {
    expect(curvatureSnippetsPython).toContain('compute_curvature_helix345');
    expect(curvatureSnippetsPython).toContain('3/25');
    expect(curvatureSnippetsPython).toContain('Kenan AY');
  });

  it('exports TypeScript snippet', () => {
    expect(curvatureSnippetsTypeScript).toContain('computeCurvatureHelix345');
    expect(curvatureSnippetsTypeScript).toContain('3/25');
    expect(curvatureSnippetsTypeScript).toContain('Kenan AY');
  });

  it('exports C++ snippet', () => {
    expect(curvatureSnippetsCpp).toContain('compute_curvature_helix345');
    expect(curvatureSnippetsCpp).toContain('3.0/25.0');
    expect(curvatureSnippetsCpp).toContain('Kenan AY');
  });

  it('exports Rust snippet', () => {
    expect(curvatureSnippetsRust).toContain('compute_curvature_helix345');
    expect(curvatureSnippetsRust).toContain('3.0/25.0');
    expect(curvatureSnippetsRust).toContain('Kenan AY');
  });

  it('all snippets reference Thomas §13.4', () => {
    expect(curvatureSnippetsPython).toContain('13.4');
    expect(curvatureSnippetsTypeScript).toContain('13.4');
    expect(curvatureSnippetsCpp).toContain('13.4');
    expect(curvatureSnippetsRust).toContain('13.4');
  });
});
