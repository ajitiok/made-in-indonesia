export type ModelType = "gltf" | "stl";

export type ModelSource =
  | { kind: "url"; url: string; center: boolean }
  | { kind: "buffer"; data: ArrayBuffer; center: boolean };

export interface ModelItem {
  id: string;
  name: string;
  type: ModelType;
  source: ModelSource;
  visible: boolean;
}

export type CameraView =
  | "front"
  | "back"
  | "left"
  | "right"
  | "top"
  | "bottom"
  | "isometric";

export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  zoom: number;
}

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}
