---
name: blender-webgl
description: Create or integrate Blender-to-GLB and Three.js/R3F math scenes with documented coordinates, optimized assets, real-time parameters, and 2D fallbacks.
---

# Blender WebGL

Read `docs/MASTER_PLAN.md` §13 and §24.3.

- Document units, axes, handedness, orientation, and mathematical sign conventions.
- Keep `.blend`/`bpy` sources separate from optimized `.glb` runtime assets.
- Drive mathematical transforms from the shared browser math result, not baked video alone.
- Lazy-load heavy scenes, enforce asset budgets, respect reduced motion, and provide mobile/2D/text fallbacks.
- Validate geometry numerically and visually; a 3D scene is not a proof.
