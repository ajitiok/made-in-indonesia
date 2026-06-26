"use client";

import { useViewerStore } from "@/store/viewerStore";

export function LoadingOverlay() {
  const isLoading = useViewerStore((s) => s.isLoading);

  if (!isLoading) return null;

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-600 border-t-blue-500" />
        <p className="text-sm text-zinc-300">Loading models…</p>
      </div>
    </div>
  );
}
