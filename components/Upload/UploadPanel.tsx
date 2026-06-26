"use client";

import { useCallback } from "react";
import { useModelLoader } from "@/hooks/useModelLoader";
import { useViewerStore } from "@/store/viewerStore";
import { DropZone } from "./DropZone";
import { UploadControls } from "./UploadButton";

export function UploadPanel() {
  const { loadFiles } = useModelLoader();
  const isLoading = useViewerStore((s) => s.isLoading);

  const handleDrop = useCallback(
    (files: File[]) => {
      void loadFiles(files);
    },
    [loadFiles],
  );

  return (
    <div className="flex flex-col gap-3">
      <UploadControls />
      <DropZone onFilesDropped={handleDrop} disabled={isLoading}>
        <p className="text-center text-xs text-zinc-500">
          Drag &amp; drop .glb, .gltf, or .stl files here
        </p>
      </DropZone>
    </div>
  );
}
