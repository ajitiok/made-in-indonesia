import type { ModelType } from "@/types";
import type * as THREE from "three";
import { loadGLTF } from "./loadGLTF";
import { loadSTL } from "./loadSTL";

export interface ParseModelOptions {
  center?: boolean;
}

export async function parseModelFile(
  file: File,
  type: ModelType,
  options: ParseModelOptions = {},
): Promise<THREE.Group> {
  if (type === "stl") {
    const buffer = await file.arrayBuffer();
    return loadSTL(buffer, options);
  }

  const url = URL.createObjectURL(file);
  try {
    return await loadGLTF(url, options);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function parseModelUrl(
  url: string,
  type: ModelType,
  options: ParseModelOptions = {},
): Promise<THREE.Group> {
  if (type === "stl") {
    return loadSTL(url, options);
  }
  return loadGLTF(url, options);
}
