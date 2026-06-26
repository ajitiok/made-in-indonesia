"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getAssetUrl, SAMPLE_ASSETS } from "@/constants/sampleAssets";
import { useModelLoader } from "@/hooks/useModelLoader";
import { useViewerStore } from "@/store/viewerStore";

function formatAssetLabel(filename: string): string {
  return filename.replace(/\.stl$/i, "");
}

export function AssetLibrary() {
  const { loadMultipleFromUrls } = useModelLoader();
  const isLoading = useViewerStore((s) => s.isLoading);
  const models = useViewerStore((s) => s.models);

  const [checked, setChecked] = useState<Set<string>>(() => new Set());
  const selectAllRef = useRef<HTMLInputElement>(null);

  const loadedSet = useMemo(
    () => new Set(models.map((m) => m.name)),
    [models],
  );

  const allSelected =
    checked.size === SAMPLE_ASSETS.length && SAMPLE_ASSETS.length > 0;
  const someSelected = checked.size > 0 && !allSelected;

  const selectableAssets = useMemo(
    () => SAMPLE_ASSETS.filter((filename) => !loadedSet.has(filename)),
    [loadedSet],
  );

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  const toggleOne = useCallback((filename: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(filename)) {
        next.delete(filename);
      } else {
        next.add(filename);
      }
      return next;
    });
  }, []);

  const toggleAll = useCallback(() => {
    setChecked((prev) => {
      if (prev.size === SAMPLE_ASSETS.length) {
        return new Set();
      }
      return new Set(SAMPLE_ASSETS);
    });
  }, []);

  const handleLoadSelected = useCallback(() => {
    const items = Array.from(checked)
      .filter((filename) => !loadedSet.has(filename))
      .map((filename) => ({
        url: getAssetUrl(filename),
        filename,
      }));

    if (!items.length) return;

    void loadMultipleFromUrls(items).then(() => {
      setChecked(new Set());
    });
  }, [checked, loadedSet, loadMultipleFromUrls]);

  const pendingCount = Array.from(checked).filter(
    (f) => !loadedSet.has(f),
  ).length;

  return (
    <div className="flex flex-col gap-2 rounded-lg border border-zinc-800 bg-zinc-800/30 p-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Asset Library
        </h2>
        <span className="text-xs text-zinc-600">{SAMPLE_ASSETS.length} files</span>
      </div>

      <label className="flex cursor-pointer items-center gap-2 rounded-md px-1 py-1 hover:bg-zinc-800/60">
        <input
          ref={selectAllRef}
          type="checkbox"
          checked={allSelected}
          disabled={isLoading}
          onChange={toggleAll}
          className="h-3.5 w-3.5 rounded border-zinc-600 bg-zinc-900 text-blue-600 focus:ring-blue-500 focus:ring-offset-0"
        />
        <span className="text-xs font-medium text-zinc-300">Select all</span>
      </label>

      <ul className="max-h-36 space-y-0.5 overflow-y-auto rounded-md border border-zinc-800 bg-zinc-900/50 p-1 sm:max-h-48">
        {SAMPLE_ASSETS.map((filename) => {
          const isLoaded = loadedSet.has(filename);
          const isChecked = checked.has(filename);

          return (
            <li key={filename}>
              <label
                className={`flex cursor-pointer items-center gap-2 rounded px-2 py-1 text-xs transition-colors ${
                  isLoaded
                    ? "cursor-default text-zinc-600"
                    : "text-zinc-300 hover:bg-zinc-800"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  disabled={isLoading || isLoaded}
                  onChange={() => toggleOne(filename)}
                  className="h-3.5 w-3.5 shrink-0 rounded border-zinc-600 bg-zinc-900 text-blue-600 focus:ring-blue-500 focus:ring-offset-0 disabled:opacity-40"
                />
                <span className="min-w-0 flex-1 truncate" title={filename}>
                  {formatAssetLabel(filename)}
                </span>
                {isLoaded && (
                  <span className="shrink-0 text-[10px] uppercase text-zinc-600">
                    loaded
                  </span>
                )}
              </label>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        disabled={pendingCount === 0 || isLoading}
        onClick={handleLoadSelected}
        className="w-full rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading
          ? "Loading…"
          : `Load selected${pendingCount > 0 ? ` (${pendingCount})` : ""}`}
      </button>

      {selectableAssets.length === 0 && loadedSet.size > 0 && (
        <p className="text-center text-[10px] text-zinc-600">
          All assets are already in the scene
        </p>
      )}
    </div>
  );
}
