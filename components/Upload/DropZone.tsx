"use client";

import { useCallback, useState } from "react";
import { isSupportedModelFile } from "@/utils/getModelType";

interface DropZoneProps {
  onFilesDropped: (files: File[]) => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function DropZone({ onFilesDropped, disabled, children }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      if (!disabled) setIsDragging(true);
    },
    [disabled],
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;

      const files = Array.from(e.dataTransfer.files).filter((f) =>
        isSupportedModelFile(f.name),
      );

      if (files.length > 0) {
        onFilesDropped(files);
      }
    },
    [disabled, onFilesDropped],
  );

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`rounded-lg border-2 border-dashed p-4 transition-colors ${
        isDragging
          ? "border-blue-500 bg-blue-500/10"
          : "border-zinc-700 bg-zinc-800/50"
      } ${disabled ? "pointer-events-none opacity-50" : ""}`}
    >
      {children ?? (
        <p className="text-center text-xs text-zinc-500">
          Drag &amp; drop .glb, .gltf, or .stl files here
        </p>
      )}
    </div>
  );
}
