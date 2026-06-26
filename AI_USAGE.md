# AI Usage Disclosure

This document describes how AI tools were used during the development of this 3D Viewer technical test project.

## AI Tools Used

| Tool | Role |
|------|------|
| **Cursor** | Primary IDE agent — scaffolding, implementation, debugging, documentation |
| **ChatGPT** | Referenced for R3F / Drei / Three.js API patterns and Next.js + Canvas integration best practices |

## Prompts Used

### Initial project specification

A detailed technical test brief was provided to Cursor, including:

- Stack: Next.js (App Router), TypeScript, React Three Fiber, Drei, Three.js, Zustand, TailwindCSS
- Features: multi-model loading, scene composition, camera transitions, fit-to-view, orientation gizmo, UI layout, folder structure, code quality standards
- Development style: feature-by-feature incremental delivery with architecture explanations

### Follow-up prompts during development

1. **THREE.Clock deprecation warning** — terminal output showing `THREE.Clock: This module has been deprecated`
2. **Yarn EPERM install error** — `operation not permitted, unlink` when mixing Yarn with npm on Windows
3. **R3F hooks error** — `Hooks can only be used within the Canvas component!` on Drei Grid
4. **Asset integration** — user added STL dental models to `public/assets`
5. **Continue features** — sequential "lanjutkan" / "yes" to proceed with model loading, camera, and documentation

## AI-Assisted Parts

| Area | AI contribution |
|------|-----------------|
| Project scaffolding | `create-next-app`, dependency installation, folder structure |
| Scene setup | Lights, grid, environment, OrbitControls, dynamic Canvas import |
| Model loading | STL/GLTF loaders, upload UI, Zustand store, asset library |
| Camera system | View presets, eased animation, fit-to-view math, gizmo, toolbar |
| Bug fixes | three.js version pin, npm vs yarn guidance, R3F bundling fix |
| Documentation | README.md, AI_USAGE.md |

## Manual Improvements & Decisions

These were reviewed and adjusted beyond raw AI output:

1. **Pinned `three@0.182.0`** — suppresses `THREE.Clock` deprecation noise from `@react-three/fiber` v9 until R3F v10 ships
2. **`packageManager: npm@11.12.1`** — prevents accidental Yarn usage that caused EPERM on Windows native binaries
3. **`next dev --webpack`** + `transpilePackages` — fixes duplicate `@react-three/fiber` context with Turbopack
4. **Native `<gridHelper>`** instead of Drei infinite Grid — avoids `useFrame` hook context issues in dev bundler
5. **`center: false` for asset library loads** — dental STL models keep original jaw alignment; uploads use `center: true`
6. **Separate `pendingCameraState` for reset** — reset restores exact default `[5,5,5]` → `[0,0,0]`, not just isometric direction from current target
7. **Asset library manifest** — explicit list of 58 STL files in `constants/sampleAssets.ts` matching user's `public/assets`

## Challenges

| Challenge | Resolution |
|-----------|------------|
| R3F hooks outside Canvas | Turbopack duplicated `@react-three/fiber`; fixed with `transpilePackages` and webpack dev mode |
| Yarn + npm conflict on Windows | Documented npm-only workflow; clean reinstall when `node_modules` corrupted |
| THREE.Clock deprecation | Upstream issue (R3F v9 + three r183+); pinned three to 0.182 |
| Large dental STL dataset | Asset library with quick-load buttons + dropdown; fit-to-view handles varying bounding sizes |
| Storing `THREE.Object3D` in Zustand | Kept as spec requires; visibility/delete sync `object.visible` and call `disposeObject()` on remove |
| Camera animation vs OrbitControls | Disable controls during animation; re-enable and sync store on completion |

## Honest Assessment

The majority of the codebase was generated and iterated with **Cursor Agent** in a pair-programming style. The user provided the specification, sample assets, and directed feature-by-feature progression. Architecture, naming, and incremental commits of quality were explicitly requested in the prompt.

All generated code was validated with `npm run build` after each feature phase.

