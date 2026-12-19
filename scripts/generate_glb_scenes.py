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

    # 5. §6.4 Surface of Revolution (rotated profile around z-axis)
    def eval_revolution(u: float, theta: float):
        # u in [-1, 1], r(u) = 0.55 + 0.25*cos(2.2*u)
        r = 0.55 + 0.25 * math.cos(2.2 * u)
        dr_du = -0.25 * 2.2 * math.sin(2.2 * u)
        ct, st = math.cos(theta), math.sin(theta)
        p = (r * ct, r * st, u)
        n = (ct, st, -dr_du)
        return p, n

    pos, norm, idx = build_parametric_mesh(eval_revolution, -1.0, 1.0, 0, 2 * math.pi, 22, 32)
    s5 = write_glb(OUT_DIR / "scene-revolution.glb", "scene-revolution", pos, norm, idx, (0.95, 0.55, 0.22, 1.0))

    # 6. §14.6 Tangent Surface (Elliptic Paraboloid Dome z = 0.7 - 0.5*(x^2 + 0.7*y^2))
    def eval_tangent_dome(x: float, y: float):
        z = 0.7 - 0.5 * (x * x + 0.7 * y * y)
        p = (x, y, z)
        n = (x, 0.7 * y, 1.0)
        return p, n

    pos, norm, idx = build_parametric_mesh(eval_tangent_dome, -1.0, 1.0, -1.0, 1.0, 22, 22)
    s6 = write_glb(OUT_DIR / "scene-tangent-surface.glb", "scene-tangent-surface", pos, norm, idx, (0.24, 0.82, 0.62, 1.0))

    # 7. §14.7 Optimization Landscape (Double-well + Saddle z = 0.45*(x^4 - 1.4*x^2 + y^2))
    def eval_opt_landscape(x: float, y: float):
        z = 0.45 * (x**4 - 1.4 * x * x + y * y) + 0.15
        dz_dx = 0.45 * (4 * x**3 - 2.8 * x)
        dz_dy = 0.9 * y
        p = (x, y, z)
        n = (-dz_dx, -dz_dy, 1.0)
        return p, n

    pos, norm, idx = build_parametric_mesh(eval_opt_landscape, -1.1, 1.1, -1.0, 1.0, 24, 22)
    s7 = write_glb(OUT_DIR / "scene-optimization.glb", "scene-optimization", pos, norm, idx, (0.92, 0.36, 0.58, 1.0))

    # 8. §14.8 Lagrange Constraint Cylinder trimmed by linear objective f(x, y) = 0.55x + 0.45y
    def eval_lagrange_constraint(u: float, theta: float):
        a, b = 0.95, 0.72
        ct, st = math.cos(theta), math.sin(theta)
        x, y = a * ct, b * st
        z_bottom = -0.55
        z_top = 0.55 * x + 0.45 * y + 0.35
        z = z_bottom + u * (z_top - z_bottom)
        p = (x, y, z)
        n = (b * ct, a * st, 0.0)
        return p, n

    pos, norm, idx = build_parametric_mesh(eval_lagrange_constraint, 0.0, 1.0, 0.0, 2 * math.pi, 14, 36)
    s8 = write_glb(OUT_DIR / "scene-lagrange-constraint.glb", "scene-lagrange-constraint", pos, norm, idx, (0.14, 0.76, 0.54, 1.0))

    # 9. §15.7 Spherical Coordinates Cutaway Shell (rho=1.05, phi in [0.02, 2pi/3], theta in [0, 3pi/2])
    def eval_spherical_shell(phi: float, theta: float):
        rho = 1.05
        sp, cp, ct, st = math.sin(phi), math.cos(phi), math.cos(theta), math.sin(theta)
        p = (rho * sp * ct, rho * sp * st, rho * cp - 0.1)
        n = (sp * ct, sp * st, cp)
        return p, n

    pos, norm, idx = build_parametric_mesh(eval_spherical_shell, 0.02, 2 * math.pi / 3, 0.0, 1.5 * math.pi, 20, 30)
    s9 = write_glb(OUT_DIR / "scene-spherical-shell.glb", "scene-spherical-shell", pos, norm, idx, (0.96, 0.68, 0.18, 1.0))

    # 10. §16.2 Vector Field Circulation & Flux Tube (warped closed streamline loop)
    def eval_flux_tube(u: float, v: float):
        # Centerline c(v) = (0.82 cos v, 0.82 sin v, 0.24 sin(2v))
        R, r0 = 0.82, 0.23
        cv, sv = math.cos(v), math.sin(v)
        cx, cy, cz = R * cv, R * sv, 0.24 * math.sin(2 * v)
        # Tangent T = c'(v) normalized
        tx, ty, tz = -R * sv, R * cv, 0.48 * math.cos(2 * v)
        tx, ty, tz = normalize(tx, ty, tz)
        # Radial-like normal N in xy-plane orthogonalized against T
        rx, ry, rz = cv, sv, 0.0
        dot = rx * tx + ry * ty + rz * tz
        nx0, ny0, nz0 = normalize(rx - dot * tx, ry - dot * ty, rz - dot * tz)
        # Binormal B = T x N
        bx = ty * nz0 - tz * ny0
        by = tz * nx0 - tx * nz0
        bz = tx * ny0 - ty * nx0
        cu, su = math.cos(u), math.sin(u)
        onx = cu * nx0 + su * bx
        ony = cu * ny0 + su * by
        onz = cu * nz0 + su * bz
        p = (cx + r0 * onx, cy + r0 * ony, cz + r0 * onz)
        return p, (onx, ony, onz)

    pos, norm, idx = build_parametric_mesh(eval_flux_tube, 0.0, 2 * math.pi, 0.0, 2 * math.pi, 18, 36)
    s10 = write_glb(OUT_DIR / "scene-flux-tube.glb", "scene-flux-tube", pos, norm, idx, (0.36, 0.56, 0.98, 1.0))

    print(f"Generated 10 glTF 2.0 .glb assets in {OUT_DIR}:")
    print(f" - scene-parametric-torus.glb ({s1} bytes)")
    print(f" - scene-stokes.glb ({s2} bytes)")
    print(f" - scene-vector-field.glb ({s3} bytes)")
    print(f" - scene-quadric-saddle.glb ({s4} bytes)")
    print(f" - scene-revolution.glb ({s5} bytes)")
    print(f" - scene-tangent-surface.glb ({s6} bytes)")
    print(f" - scene-optimization.glb ({s7} bytes)")
    print(f" - scene-lagrange-constraint.glb ({s8} bytes)")
    print(f" - scene-spherical-shell.glb ({s9} bytes)")
    print(f" - scene-flux-tube.glb ({s10} bytes)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
