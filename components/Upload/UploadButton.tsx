"use client";

import { useCallback, useRef } from "react";
import { useModelLoader } from "@/hooks/useModelLoader";
import { useViewerStore } from "@/store/viewerStore";

const ACCEPTED_EXTENSIONS = ".glb,.gltf,.stl";

interface UploadButtonProps {
  onFilesSelected: (files: FileList) => void;
  disabled?: boolean;
}

export function UploadButton({ onFilesSelected, disabled }: UploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files?.length) {
        onFilesSelected(e.target.files);
        e.target.value = "";
      }
    },
    [onFilesSelected],
  );

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_EXTENSIONS}
        multiple
        className="hidden"
        onChange={handleChange}
        disabled={disabled}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={disabled}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Upload Models
      </button>
    </>
  );
}

export function UploadControls() {
  const { loadFiles } = useModelLoader();
  const isLoading = useViewerStore((s) => s.isLoading);

  const handleFiles = useCallback(
    (files: FileList) => {
      void loadFiles(files);
    },
    [loadFiles],
  );

  return <UploadButton onFilesSelected={handleFiles} disabled={isLoading} />;
}
