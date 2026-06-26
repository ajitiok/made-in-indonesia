"use client";

import { Suspense } from "react";
import { Environment } from "@react-three/drei";
import { CameraController } from "./CameraController";
import { Grid } from "./Grid";
import { Lights } from "./Lights";
import { Models } from "./Models";
import { OrientationGizmo } from "./OrientationGizmo";

const IS_DEV = process.env.NODE_ENV === "development";

export function Scene() {
  return (
    <>
      <Lights />
      <Grid />
      <Models />
      {IS_DEV && <axesHelper args={[5]} />}
      <Suspense fallback={null}>
        <Environment preset="city" background={false} />
      </Suspense>
      <CameraController />
      <OrientationGizmo />
    </>
  );
}
