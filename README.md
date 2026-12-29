# Infinity Video Studio (Template)

Reusable **Remotion-Studio-style remote video viewer** hosted via GitHub Pages (`github.io`).

This repository stays intentionally clean as an **empty template shell** (`ACTIVE_PROJECT = null`):
- `src/studio/` — Studio IDE UI (compositions tree, playhead scrubber, multi-track timeline, safe guides, inspector, fullscreen hover controls, static read-only notice).
- `src/projects/registry.ts` — Single plug-in point for mounting an active video project (`StudioProjectConfig`).
- `.github/workflows/deploy-pages.yml` — Static Vite + `@remotion/player` build & GitHub Pages deployment.

Use your own **personal workspace repository** (or clone this clean template into your account) for active video builds, and archive finished exports + code to Google Drive (`Infinity Video`).
