---
tags: [ltgpeak, 3d, threejs, pattern]
source: built for Dream Bros Automotive, 2026-12-11
---
# 3D tint configurator

A real 3D car (Three.js) that visitors rotate, zoom and tint. Built for [[dream-bros-automotive]]; source in `dream-bros-automotive/tools/3d/`.

- Model: Khronos "Car Concept" (CC BY 4.0, credit must stay visible). It ships with separate meshes for windshield, front sides, rear sides and rear window, which is what makes glass-only tint possible.
- Glass is two layers per pane: a dark film layer whose opacity follows the VLT slider, and an additive reflection layer on top so the shine stays at every shade.
- Side-by-side compare renders the scene twice with a scissor split: factory glass left, chosen tint right.
- Compress body panels lightly. Mesh simplification dents them and ruins reflections; thin only interior and hidden parts.
- Artifact previews cannot serve `.glb`. Wrap the file as base64 in a `.json` for the preview build and parse it in the loader.
- Only offer body styles that have a real model. Mark the rest "Soon".
