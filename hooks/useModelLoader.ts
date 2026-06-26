"use client";

import { useCallback } from "react";
import { useViewerStore } from "@/store/viewerStore";
import { getModelType, isSupportedModelFile } from "@/utils/getModelType";

export function useModelLoader() {
  const addModel = useViewerStore((s) => s.addModel);
  const setLoading = useViewerStore((s) => s.setLoading);
  const addToast = useViewerStore((s) => s.addToast);

  const loadFiles = useCallback(
    async (files: FileList | File[]) => {
      const fileArray = Array.from(files).filter((f) =>
        isSupportedModelFile(f.name),
      );

      if (!fileArray.length) {
        addToast({
          type: "error",
          message: "No supported files (.glb, .gltf, .stl)",
        });
        return;
      }

      setLoading(true);
      let successCount = 0;

      for (const file of fileArray) {
        const type = getModelType(file.name);
        if (!type) continue;

        try {
          const data = await file.arrayBuffer();
          addModel({
            id: crypto.randomUUID(),
            name: file.name,
            type,
            source: { kind: "buffer", data, center: true },
            visible: true,
          });
          successCount++;
        } catch {
          addToast({
            type: "error",
            message: `Failed to load ${file.name}`,
          });
        }
      }

      setLoading(false);

      if (successCount > 0) {
        addToast({
          type: "success",
          message: `Loaded ${successCount} model${successCount > 1 ? "s" : ""}`,
        });
      }
    },
    [addModel, addToast, setLoading],
  );

  const loadFromUrl = useCallback(
    async (url: string, filename: string) => {
      const type = getModelType(filename);
      if (!type) {
        addToast({ type: "error", message: `Unsupported format: ${filename}` });
        return;
      }

      setLoading(true);

      try {
        addModel({
          id: crypto.randomUUID(),
          name: filename,
          type,
          source: { kind: "url", url, center: false },
          visible: true,
        });
        addToast({ type: "success", message: `Loaded ${filename}` });
      } catch {
        addToast({ type: "error", message: `Failed to load ${filename}` });
      } finally {
        setLoading(false);
      }
    },
    [addModel, addToast, setLoading],
  );

  const loadMultipleFromUrls = useCallback(
    async (items: { url: string; filename: string }[]) => {
      if (!items.length) return;

      setLoading(true);
      let successCount = 0;

      for (const { url, filename } of items) {
        const type = getModelType(filename);
        if (!type) continue;

        try {
          addModel({
            id: crypto.randomUUID(),
            name: filename,
            type,
            source: { kind: "url", url, center: false },
            visible: true,
          });
          successCount++;
        } catch {
          addToast({
            type: "error",
            message: `Failed to load ${filename}`,
          });
        }
      }

      setLoading(false);

      if (successCount > 0) {
        addToast({
          type: "success",
          message: `Loaded ${successCount} asset${successCount > 1 ? "s" : ""}`,
        });
      }
    },
    [addModel, addToast, setLoading],
  );

  return { loadFiles, loadFromUrl, loadMultipleFromUrls };
}
