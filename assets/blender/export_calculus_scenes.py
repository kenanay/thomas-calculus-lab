"""Blender (bpy) companion source script for Thomas' Calculus Lab 3D scenes.

Run inside Blender:
    blender --background --python assets/blender/export_calculus_scenes.py

Developer: Kenan AY
Coordinate convention: Right-handed (X, Y, Z) with +Z up in Blender; glTF exporter maps +Z up to +Y up.
"""

import math
import pathlib

try:
    import bpy  # type: ignore
except ImportError as exc:  # pragma: no cover
    raise SystemExit(
        "This script must be executed inside Blender's Python environment (bpy). "
        "For standalone deterministic .glb generation without Blender, run: "
        "python3 scripts/generate_glb_scenes.py"
    ) from exc


OUT_DIR = pathlib.Path(__file__).resolve().parents[2] / "apps/web/public/scenes"


def clear_scene() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)


def export_glb(filename: str) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(OUT_DIR / filename),
        export_format="GLB",
        export_yup=True,
        export_normals=True,
    )


def build_torus() -> None:
    clear_scene()
    bpy.ops.mesh.primitive_torus_add(
        major_radius=1.0,
        minor_radius=0.375,
        major_segments=32,
        minor_segments=24,
    )
    export_glb("scene-parametric-torus.glb")


def build_control_cube() -> None:
    clear_scene()
    bpy.ops.mesh.primitive_cube_add(size=1.7)
    export_glb("scene-vector-field.glb")


def build_spherical_shell() -> None:
    clear_scene()
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1.05, segments=30, ring_count=20)
    export_glb("scene-spherical-shell.glb")


if __name__ == "__main__":
    build_torus()
    build_control_cube()
    build_spherical_shell()
