import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parseGlbBuffer } from './glb-parser';

const SCENES_DIR = path.resolve(__dirname, '../../../public/scenes');

const SCENE_FILES = [
  'scene-parametric-torus.glb',
  'scene-stokes.glb',
  'scene-vector-field.glb',
  'scene-quadric-saddle.glb',
  'scene-revolution.glb',
  'scene-tangent-surface.glb',
  'scene-optimization.glb',
  'scene-lagrange-constraint.glb',
  'scene-spherical-shell.glb',
  'scene-flux-tube.glb'
] as const;

describe('WGL-001 · glTF 2.0 (.glb) 3D math scenes', () => {
  for (const filename of SCENE_FILES) {
    it(`parses ${filename} cleanly under 100 KB budget with valid unit normals`, () => {
      const fullPath = path.join(SCENES_DIR, filename);
      const raw = fs.readFileSync(fullPath);
      expect(raw.byteLength).toBeGreaterThan(256);
      expect(raw.byteLength).toBeLessThan(100_000);

      const ab = raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
      const mesh = parseGlbBuffer(ab);

      expect(mesh.vertexCount).toBeGreaterThanOrEqual(24);
      expect(mesh.triangleCount).toBeGreaterThanOrEqual(12);
      expect(mesh.positions.length).toBe(mesh.vertexCount * 3);
      expect(mesh.normals.length).toBe(mesh.vertexCount * 3);

      // Verify first normal is unit length
      const nLen = Math.hypot(mesh.normals[0]!, mesh.normals[1]!, mesh.normals[2]!);
      expect(nLen).toBeCloseTo(1, 3);
    });
  }
});
