"use client";

interface CanvasErrorFallbackProps {
  error: Error;
  reset: () => void;
}

export function CanvasErrorFallback({ error, reset }: CanvasErrorFallbackProps) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#1a1a2e] p-6 text-center">
      <p className="text-sm font-medium text-red-400">3D viewer failed to load</p>
      <p className="max-w-sm text-xs text-zinc-500">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="rounded-md bg-zinc-800 px-4 py-2 text-xs text-zinc-200 hover:bg-zinc-700"
      >
        Retry
      </button>
    </div>
  );
}
