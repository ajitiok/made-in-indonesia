"use client";

import { useCamera } from "@/hooks/useCamera";
import type { CameraView } from "@/types";

const CAMERA_VIEWS: {
  view: CameraView;
  label: string;
  shortLabel: string;
}[] = [
  { view: "front", label: "Front", shortLabel: "F" },
  { view: "back", label: "Back", shortLabel: "B" },
  { view: "left", label: "Left", shortLabel: "L" },
  { view: "right", label: "Right", shortLabel: "R" },
  { view: "top", label: "Top", shortLabel: "T" },
  { view: "bottom", label: "Bottom", shortLabel: "Bt" },
  { view: "isometric", label: "Iso", shortLabel: "Iso" },
];

export function CameraToolbar() {
  const { moveCamera, fitCameraToScene, resetCamera } = useCamera();

  return (
    <div className="flex min-w-max flex-nowrap items-center gap-1 sm:gap-1.5">
      <span className="mr-0.5 hidden text-xs font-medium uppercase tracking-wider text-zinc-500 sm:inline">
        Camera
      </span>

      {CAMERA_VIEWS.map(({ view, label, shortLabel }) => (
        <ToolbarButton key={view} onClick={() => moveCamera(view)}>
          <span className="sm:hidden">{shortLabel}</span>
          <span className="hidden sm:inline">{label}</span>
        </ToolbarButton>
      ))}

      <div className="mx-0.5 h-4 w-px shrink-0 bg-zinc-700 sm:mx-1" />

      <ToolbarButton onClick={fitCameraToScene} variant="accent">
        <span className="sm:hidden">Fit</span>
        <span className="hidden sm:inline">Fit View</span>
      </ToolbarButton>
      <ToolbarButton onClick={resetCamera}>Reset</ToolbarButton>
    </div>
  );
}

interface ToolbarButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "accent";
}

function ToolbarButton({
  children,
  onClick,
  variant = "default",
}: ToolbarButtonProps) {
  const base =
    "shrink-0 rounded-md px-2 py-1 text-[11px] font-medium transition-colors disabled:opacity-50 sm:px-2.5 sm:text-xs";
  const styles =
    variant === "accent"
      ? "bg-blue-600 text-white hover:bg-blue-500"
      : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-zinc-100";

  return (
    <button type="button" onClick={onClick} className={`${base} ${styles}`}>
      {children}
    </button>
  );
}
