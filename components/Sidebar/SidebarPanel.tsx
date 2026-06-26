"use client";

import { AssetLibrary } from "./AssetLibrary";
import { ModelList } from "./ModelList";
import { UploadPanel } from "@/components/Upload/UploadPanel";

export function SidebarPanel() {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-3 sm:gap-4 sm:p-4">
      <UploadPanel />
      <AssetLibrary />
      <ModelList />
    </div>
  );
}
