import type { ModelItem } from "@/types";
import type * as THREE from "three";
import { loadGLTF } from "./loadGLTF";
import { loadSTL } from "./loadSTL";

export async function loadModelFromSource(
  item: ModelItem,
): Promise<THREE.Group> {
  const { center } = item.source;

  if (item.source.kind === "url") {
    if (item.type === "stl") {
      return loadSTL(item.source.url, { center });
    }
    return loadGLTF(item.source.url, { center });
  }

  if (item.type === "stl") {
    return loadSTL(item.source.data, { center });
  }

  const blob = new Blob([item.source.data]);
  const url = URL.createObjectURL(blob);
  try {
    return await loadGLTF(url, { center });
  } finally {
    URL.revokeObjectURL(url);
  }
}
