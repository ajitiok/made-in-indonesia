import type { ModelType } from "@/types";

const EXTENSION_MAP: Record<string, ModelType> = {
  glb: "gltf",
  gltf: "gltf",
  stl: "stl",
};

export function getModelType(filename: string): ModelType | null {
  const ext = filename.split(".").pop()?.toLowerCase();
  if (!ext) return null;
  return EXTENSION_MAP[ext] ?? null;
}

export function isSupportedModelFile(filename: string): boolean {
  return getModelType(filename) !== null;
}
