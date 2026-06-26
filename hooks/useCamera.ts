"use client";

import { useCallback } from "react";
import { useViewerStore } from "@/store/viewerStore";
import type { CameraView } from "@/types";

export function useCamera() {
  const requestCameraView = useViewerStore((s) => s.requestCameraView);
  const requestFitView = useViewerStore((s) => s.requestFitView);
  const resetCamera = useViewerStore((s) => s.resetCamera);

  const moveCamera = useCallback(
    (view: CameraView) => {
      requestCameraView(view);
    },
    [requestCameraView],
  );

  const fitCameraToScene = useCallback(() => {
    requestFitView();
  }, [requestFitView]);

  return {
    moveCamera,
    fitCameraToScene,
    resetCamera,
  };
}
