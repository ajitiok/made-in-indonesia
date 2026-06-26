"use client";

import { useViewerStore } from "@/store/viewerStore";

interface ModelListItemProps {
  id: string;
  name: string;
  visible: boolean;
}

function ModelListItem({ id, name, visible }: ModelListItemProps) {
  const toggleVisibility = useViewerStore((s) => s.toggleVisibility);
  const removeModel = useViewerStore((s) => s.removeModel);
  const setSelectedModel = useViewerStore((s) => s.setSelectedModel);
  const selectedModelId = useViewerStore((s) => s.selectedModelId);

  const isSelected = selectedModelId === id;

  return (
    <li
      className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors ${
        isSelected ? "bg-zinc-700" : "hover:bg-zinc-800"
      }`}
    >
      <button
        type="button"
        onClick={() => setSelectedModel(isSelected ? null : id)}
        className="min-w-0 flex-1 truncate text-left text-zinc-200"
        title={name}
      >
        {name}
      </button>
      <button
        type="button"
        onClick={() => toggleVisibility(id)}
        className="shrink-0 rounded p-1 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-100"
        title={visible ? "Hide model" : "Show model"}
        aria-label={visible ? "Hide model" : "Show model"}
      >
        {visible ? (
          <EyeIcon />
        ) : (
          <EyeOffIcon />
        )}
      </button>
      <button
        type="button"
        onClick={() => removeModel(id)}
        className="shrink-0 rounded p-1 text-zinc-400 hover:bg-red-900/50 hover:text-red-400"
        title="Delete model"
        aria-label="Delete model"
      >
        <TrashIcon />
      </button>
    </li>
  );
}

function EyeIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
      />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
      />
    </svg>
  );
}

export function ModelList() {
  const models = useViewerStore((s) => s.models);

  if (models.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-zinc-800 bg-zinc-800/30 p-4 text-center sm:flex-1 sm:p-6">
        <p className="text-sm text-zinc-500">No models loaded</p>
        <p className="mt-1 text-xs text-zinc-600">
          Upload files or load from the asset library
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-lg border border-zinc-800 bg-zinc-800/30">
      <div className="border-b border-zinc-800 px-3 py-2">
        <h2 className="text-xs font-medium uppercase tracking-wider text-zinc-500">
          Loaded Models ({models.length})
        </h2>
      </div>
      <ul className="flex-1 overflow-y-auto p-2">
        {models.map((model) => (
          <ModelListItem
            key={model.id}
            id={model.id}
            name={model.name}
            visible={model.visible}
          />
        ))}
      </ul>
    </div>
  );
}
