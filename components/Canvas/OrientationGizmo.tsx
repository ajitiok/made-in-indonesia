"use client";

import { GizmoHelper, GizmoViewport } from "@react-three/drei";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export function OrientationGizmo() {
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const margin: [number, number] = isMobile ? [52, 52] : [72, 72];

  return (
    <GizmoHelper alignment="bottom-right" margin={margin}>
      <GizmoViewport
        axisColors={["#ef4444", "#22c55e", "#3b82f6"]}
        labelColor="white"
      />
    </GizmoHelper>
  );
}
