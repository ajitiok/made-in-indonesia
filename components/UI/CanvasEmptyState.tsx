"use client";

import { useViewerStore } from "@/store/viewerStore";

export function CanvasEmptyState() {
  const models = useViewerStore((s) => s.models);
  const isLoading = useViewerStore((s) => s.isLoading);

  if (models.length > 0 || isLoading) return null;

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <div className="mx-3 max-w-xs rounded-lg border border-zinc-700/50 bg-zinc-900/80 px-4 py-3 text-center backdrop-blur-sm sm:mx-0 sm:max-w-none sm:px-6 sm:py-4">
        <p className="text-xs font-medium text-zinc-300 sm:text-sm">
          No models in scene
        </p>
        <p className="mt-1 text-[11px] text-zinc-500 sm:text-xs">
          Tap <span className="font-medium text-zinc-400">☰</span> to open panels
        </p>
      </div>
    </div>
  );
}
