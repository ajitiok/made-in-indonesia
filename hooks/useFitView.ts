"use client";

import { useCallback } from "react";
import { useViewerStore } from "@/store/viewerStore";

export function useFitView() {
  const requestFitView = useViewerStore((s) => s.requestFitView);
  const shouldFitView = useViewerStore((s) => s.shouldFitView);

  const fitScene = useCallback(() => {
    requestFitView();
  }, [requestFitView]);

  return { fitScene, shouldFitView };
}
