# 3D Viewer

A production-quality web-based 3D model viewer built for a senior frontend technical test. Upload and inspect multiple models simultaneously in a shared scene with smooth camera controls, fit-to-view, and an orientation gizmo.

## Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other commands

```bash
npm run build   # production build
npm run start   # serve production build
npm run lint    # ESLint
```

> **Note:** This project uses **npm** (`package-lock.json`). Do not mix with Yarn to avoid dependency conflicts on Windows.

## Libraries

| Library | Purpose |
|---------|---------|
| [Next.js 16](https://nextjs.org/) | App Router, SSR-safe dynamic imports |
| [React 19](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Static typing |
| [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) | React renderer for Three.js |
| [@react-three/drei](https://github.com/pmndrs/drei) | OrbitControls, Environment, GizmoViewport |
| [Three.js](https://threejs.org/) | WebGL 3D engine |
| [Zustand](https://github.com/pmndrs/zustand) | Lightweight state management |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |

## Features

- **Multi-model loading** — `.glb`, `.gltf`, `.stl` with unique IDs, per-model visibility, and delete with proper GPU disposal
- **Upload** — file picker + drag & drop (multiple files)
- **Asset library** — load bundled STL files from `public/assets`
- **Scene** — ambient + directional lights, grid, Drei environment map, dev-only axes helper
- **Orbit controls** — rotate, pan, zoom
- **Camera views** — Front, Back, Left, Right, Top, Bottom, Isometric with smooth eased transitions
- **Fit to view** — merges bounding boxes of visible models, computes bounding sphere, frames camera automatically after load
- **Reset camera** — restores default position, target, and zoom
- **Orientation gizmo** — `GizmoHelper` + `GizmoViewport` in the bottom-right corner
- **UI** — responsive sidebar + toolbar, loading overlay, toast notifications, empty states

## Architecture

```
app/
  layout.tsx              # Root layout, fonts, metadata
  page.tsx                # Entry → ViewerLayout

components/
  ViewerLayout.tsx        # Shell: sidebar, toolbar, canvas, toasts
  Canvas/
    index.tsx             # Dynamic import entry (SSR disabled)
    ViewerCanvas.tsx      # R3F <Canvas> wrapper
    Scene.tsx             # Composed scene root
    Lights.tsx            # Ambient + directional
    Grid.tsx              # Floor grid helper
    Models.tsx / Model.tsx  # Render loaded models via <primitive>
    CameraController.tsx  # OrbitControls + smooth camera animation
    OrientationGizmo.tsx  # Viewport orientation cube
  Upload/
    UploadPanel.tsx       # Upload button + drop zone
    UploadButton.tsx
    DropZone.tsx
  Sidebar/
    ModelList.tsx         # Model list with visibility + delete
    AssetLibrary.tsx      # Load from public/assets
  Toolbar/
    CameraToolbar.tsx     # Camera view buttons
  UI/
    ToastContainer.tsx
    LoadingOverlay.tsx
    CanvasEmptyState.tsx

hooks/
  useCamera.ts            # moveCamera, fitCameraToScene, resetCamera
  useFitView.ts           # fitScene trigger
  useModelLoader.ts       # loadFiles, loadFromUrl

store/
  viewerStore.ts          # Zustand store (models, camera, UI state)

utils/
  loadSTL.ts / loadGLTF.ts    # Reusable loaders → Promise<Group>
  parseModelFile.ts           # File + URL parsing
  fitCamera.ts                # Bounding box merge + sphere fit
  cameraViews.ts              # Predefined view positions
  cameraAnimation.ts          # Animation state + lerp helpers
  easing.ts                   # easeInOutCubic
  centerObject.ts / disposeObject.ts

types/
  index.ts                # ModelItem, CameraView, CameraState, etc.

constants/
  sampleAssets.ts         # Manifest of public/assets STL files
```

### Data flow

```
Upload / Asset Library
        ↓
  useModelLoader → parseModelFile → loadSTL / loadGLTF
        ↓
  viewerStore.addModel() → shouldFitView: true
        ↓
  Models (R3F) renders <primitive object={...} />
        ↓
  CameraController reacts → fitCameraToScene() with eased animation
```

### Key design decisions

1. **Canvas is client-only** — `next/dynamic` with `ssr: false` avoids WebGL SSR issues.
2. **Store holds `THREE.Object3D` references** — models are external mutable objects; React re-renders only on add/remove/visibility changes.
3. **Camera animation in `useFrame`** — interpolates position, target, and zoom with `easeInOutCubic`; OrbitControls disabled during animation.
4. **Dental STL assets skip centering** — preserves original coordinate alignment when composing a jaw arch.
5. **Uploaded files are centered** — single models are easier to inspect.
6. **`transpilePackages`** — ensures a single `@react-three/fiber` instance (avoids hook context errors with Turbopack).

## Sample assets

Place STL/GLTF/GLB files in `public/assets/`. The project ships with dental STL models (teeth, alveolar bases, upper/lower jaw). Load them from the **Asset Library** panel or upload your own files.

## Project structure conventions

- **Composition over monoliths** — small focused components (`Lights`, `Grid`, `Model`)
- **Custom hooks** — bridge UI to store (`useCamera`, `useModelLoader`)
- **Pure utilities** — loaders, fit-camera math, easing (testable, no React deps)
- **Zustand actions** — camera requests via flags (`pendingCameraView`, `shouldFitView`) consumed inside the Canvas

## License

Private — technical test project.
