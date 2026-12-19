#!/usr/bin/env python3
"""Generate optimized binary glTF 2.0 (.glb) 3D math scenes for Thomas' Calculus Lab.

Developer: Kenan AY
Coordinate mapping: Math (x, y, z) -> glTF right-handed (X=x, Y=z, Z=-y) so +z is up.
Zero external dependencies (stdlib struct + json + math only).
"""

from __future__ import annotations

import json
import math
import pathlib
import struct

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "apps/web/public/scenes"


def to_gltf_xyz(x: float, y: float, z: float) -> tuple[float, float, float]:
    """Map math (x, y, z) with +z up to glTF right-handed (x, z, -y) with +Y up."""
    return (x, z, -y)


def normalize(nx: float, ny: float, nz: float) -> tuple[float, float, float]:
    m = math.sqrt(nx * nx + ny * ny + nz * nz)
    if m < 1e-12:
        return (0.0, 1.0, 0.0)
    return (nx / m, ny / m, nz / m)


def build_parametric_mesh(
    eval_fn,
    u_min: float,
    u_max: float,
    v_min: float,
    v_max: float,
    nu: int,
    nv: int,
) -> tuple[list[tuple[float, float, float]], list[tuple[float, float, float]], list[int]]:
    positions: list[tuple[float, float, float]] = []
    normals: list[tuple[float, float, float]] = []
    indices: list[int] = []

    for i in range(nu + 1):
        u = u_min + (i / nu) * (u_max - u_min)
        for j in range(nv + 1):
            v = v_min + (j / nv) * (v_max - v_min)
            p, n = eval_fn(u, v)
            positions.append(to_gltf_xyz(*p))
            normals.append(normalize(*to_gltf_xyz(*n)))

    stride = nv + 1
    for i in range(nu):
        for j in range(nv):
            a = i * stride + j
            b = (i + 1) * stride + j
            c = (i + 1) * stride + (j + 1)
            d = i * stride + (j + 1)
            indices.extend([a, b, c, a, c, d])

    return positions, normals, indices


def build_box_mesh(half: float = 0.85) -> tuple[list[tuple[float, float, float]], list[tuple[float, float, float]], list[int]]:
    faces = [
        ((1, 0, 0), [(half, -half, -half), (half, half, -half), (half, half, half), (half, -half, half)]),
        ((-1, 0, 0), [(-half, half, -half), (-half, -half, -half), (-half, -half, half), (-half, half, half)]),
        ((0, 1, 0), [(half, half, -half), (-half, half, -half), (-half, half, half), (half, half, half)]),
        ((0, -1, 0), [(-half, -half, -half), (half, -half, -half), (half, -half, half), (-half, -half, half)]),
        ((0, 0, 1), [(-half, -half, half), (half, -half, half), (half, half, half), (-half, half, half)]),
        ((0, 0, -1), [(-half, half, -half), (half, half, -half), (half, -half, -half), (-half, -half, -half)]),
    ]
    positions: list[tuple[float, float, float]] = []
    normals: list[tuple[float, float, float]] = []
    indices: list[int] = []
    for n, verts in faces:
        base = len(positions)
        gn = normalize(*to_gltf_xyz(*n))
        for v in verts:
            positions.append(to_gltf_xyz(*v))
            normals.append(gn)
        indices.extend([base, base + 1, base + 2, base, base + 2, base + 3])
    return positions, normals, indices


def write_glb(
    path: pathlib.Path,
    scene_name: str,
    positions: list[tuple[float, float, float]],
    normals: list[tuple[float, float, float]],
    indices: list[int],
    rgba: tuple[float, float, float, float],
) -> int:
    pos_bytes = bytearray()
    min_p = [float("inf"), float("inf"), float("inf")]
    max_p = [float("-inf"), float("-inf"), float("-inf")]
    for x, y, z in positions:
        pos_bytes.extend(struct.pack("<fff", x, y, z))
        min_p[0] = min(min_p[0], x)
        min_p[1] = min(min_p[1], y)
        min_p[2] = min(min_p[2], z)
        max_p[0] = max(max_p[0], x)
        max_p[1] = max(max_p[1], y)
        max_p[2] = max(max_p[2], z)

    norm_bytes = bytearray()
    for nx, ny, nz in normals:
        norm_bytes.extend(struct.pack("<fff", nx, ny, nz))

    idx_bytes = bytearray()
    for idx in indices:
        idx_bytes.extend(struct.pack("<H", idx))
    while len(idx_bytes) % 4 != 0:
        idx_bytes.append(0)

    pos_offset = 0
    norm_offset = len(pos_bytes)
    idx_offset = norm_offset + len(norm_bytes)
    bin_blob = bytes(pos_bytes) + bytes(norm_bytes) + bytes(idx_bytes)

    gltf = {
        "asset": {
            "version": "2.0",
            "generator": "Thomas Calculus Lab GLB Generator (Kenan AY)",
        },
        "scene": 0,
        "scenes": [{"name": scene_name, "nodes": [0]}],
        "nodes": [{"name": scene_name, "mesh": 0}],
        "materials": [
            {
                "name": f"{scene_name}_mat",
                "doubleSided": True,
                "pbrMetallicRoughness": {
                    "baseColorFactor": list(rgba),
                    "metallicFactor": 0.12,
                    "roughnessFactor": 0.45,
                },
            }
        ],
        "meshes": [
            {
                "name": f"{scene_name}_mesh",
                "primitives": [
                    {
                        "attributes": {"POSITION": 0, "NORMAL": 1},
                        "indices": 2,
                        "material": 0,
                    }
                ],
            }
        ],
        "buffers": [{"byteLength": len(bin_blob)}],
        "bufferViews": [
            {"buffer": 0, "byteOffset": pos_offset, "byteLength": len(pos_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": norm_offset, "byteLength": len(norm_bytes), "target": 34962},
            {"buffer": 0, "byteOffset": idx_offset, "byteLength": len(indices) * 2, "target": 34963},
        ],
        "accessors": [
            {
                "bufferView": 0,
                "componentType": 5126,
                "count": len(positions),
                "type": "VEC3",
                "min": min_p,
                "max": max_p,
            },
            {
                "bufferView": 1,
                "componentType": 5126,
                "count": len(normals),
                "type": "VEC3",
            },
            {
                "bufferView": 2,
                "componentType": 5123,
                "count": len(indices),
                "type": "SCALAR",
            },
        ],
    }

    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    while len(json_bytes) % 4 != 0:
        json_bytes += b" "

    total_length = 12 + 8 + len(json_bytes) + 8 + len(bin_blob)
    header = struct.pack("<4sII", b"glTF", 2, total_length)
    json_chunk = struct.pack("<II", len(json_bytes), 0x4E4F534A) + json_bytes
    bin_chunk = struct.pack("<II", len(bin_blob), 0x004E4942) + bin_blob

    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(header + json_chunk + bin_chunk)
    return total_length


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    # 1. §16.5 Parametric Torus Mesh (R=1.0, r=0.375 scaled to unit view)
    def eval_torus(u: float, v: float):
        R, r = 1.0, 0.375
        cu, su, cv, sv = math.cos(u), math.sin(u), math.cos(v), math.sin(v)
        ring = R + r * cu
        p = (ring * cv, ring * sv, r * su)
        n = (cu * cv, cu * sv, su)
        return p, n

    pos, norm, idx = build_parametric_mesh(eval_torus, 0, 2 * math.pi, 0, 2 * math.pi, 24, 32)
    s1 = write_glb(OUT_DIR / "scene-parametric-torus.glb", "scene-parametric-torus", pos, norm, idx, (0.12, 0.72, 0.68, 1.0))

    # 2. §16.7 Stokes Hemisphere Cap (radius 1.15, z >= 0)
    def eval_hemi(phi: float, theta: float):
        a = 1.15
        sp, cp, ct, st = math.sin(phi), math.cos(phi), math.cos(theta), math.sin(theta)
        p = (a * sp * ct, a * sp * st, a * cp - 0.35)
        n = (sp * ct, sp * st, cp)
        return p, n

    pos, norm, idx = build_parametric_mesh(eval_hemi, 0.02, math.pi / 2, 0, 2 * math.pi, 18, 32)
    s2 = write_glb(OUT_DIR / "scene-stokes.glb", "scene-stokes", pos, norm, idx, (0.56, 0.38, 0.96, 1.0))

    # 3. §16.8 Divergence Control Volume Cube
    pos, norm, idx = build_box_mesh(0.85)
    s3 = write_glb(OUT_DIR / "scene-vector-field.glb", "scene-vector-field", pos, norm, idx, (0.16, 0.78, 0.52, 1.0))

    # 4. §12.6 Quadric Hyperbolic Paraboloid Saddle (z = 0.5*(x^2 - y^2))
    def eval_saddle(x: float, y: float):
        z = 0.5 * (x * x - y * y)
        p = (x, y, z)
        n = (-x, y, 1.0)
        return p, n

    pos, norm, idx = build_parametric_mesh(eval_saddle, -1.0, 1.0, -1.0, 1.0, 22, 22)
    s4 = write_glb(OUT_DIR / "scene-quadric-saddle.glb", "scene-quadric-saddle", pos, norm, idx, (0.22, 0.68, 0.96, 1.0))

    print(f"Generated 4 glTF 2.0 .glb assets in {OUT_DIR}:")
    print(f" - scene-parametric-torus.glb ({s1} bytes)")
    print(f" - scene-stokes.glb ({s2} bytes)")
    print(f" - scene-vector-field.glb ({s3} bytes)")
    print(f" - scene-quadric-saddle.glb ({s4} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
