"use client";

import { useViewerStore } from "@/store/viewerStore";
import { LoadedModel } from "./LoadedModel";

export function Models() {
  const models = useViewerStore((s) => s.models);

  return (
    <group name="loaded-models">
      {models.map((item) => (
        <LoadedModel key={item.id} item={item} />
      ))}
    </group>
  );
}
