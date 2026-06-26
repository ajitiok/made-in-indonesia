import { create } from "zustand";
import type * as THREE from "three";
import type { CameraState, CameraView, ModelItem, ToastMessage } from "@/types";

const DEFAULT_CAMERA: CameraState = {
  position: [5, 5, 5],
  target: [0, 0, 0],
  zoom: 1,
};

interface ViewerState {
  models: ModelItem[];
  modelSceneObjects: Record<string, THREE.Object3D>;
  selectedModelId: string | null;
  camera: CameraState;
  defaultCamera: CameraState;
  isLoading: boolean;
  pendingCameraView: CameraView | null;
  pendingCameraState: CameraState | null;
  shouldFitView: boolean;
  toasts: ToastMessage[];
}

interface ViewerActions {
  addModel: (model: ModelItem) => void;
  removeModel: (id: string) => void;
  toggleVisibility: (id: string) => void;
  registerModelSceneObject: (id: string, object: THREE.Object3D) => void;
  unregisterModelSceneObject: (id: string) => void;
  setSelectedModel: (id: string | null) => void;
  setLoading: (loading: boolean) => void;
  requestCameraView: (view: CameraView) => void;
  clearPendingCameraView: () => void;
  animateToCamera: (state: CameraState) => void;
  clearPendingCameraState: () => void;
  requestFitView: () => void;
  clearFitViewRequest: () => void;
  resetCamera: () => void;
  setCamera: (camera: Partial<CameraState>) => void;
  addToast: (toast: Omit<ToastMessage, "id">) => void;
  removeToast: (id: string) => void;
}

export type ViewerStore = ViewerState & ViewerActions;

export const useViewerStore = create<ViewerStore>((set) => ({
  models: [],
  modelSceneObjects: {},
  selectedModelId: null,
  camera: DEFAULT_CAMERA,
  defaultCamera: DEFAULT_CAMERA,
  isLoading: false,
  pendingCameraView: null,
  pendingCameraState: null,
  shouldFitView: false,
  toasts: [],

  addModel: (model) =>
    set((state) => ({
      models: [...state.models, model],
    })),

  removeModel: (id) => {
    set((state) => {
      const { [id]: removed, ...rest } = state.modelSceneObjects;
      void removed;

      return {
        models: state.models.filter((m) => m.id !== id),
        modelSceneObjects: rest,
        selectedModelId:
          state.selectedModelId === id ? null : state.selectedModelId,
      };
    });
  },

  toggleVisibility: (id) =>
    set((state) => {
      const model = state.models.find((m) => m.id === id);
      if (!model) return state;

      const visible = !model.visible;
      const object = state.modelSceneObjects[id];
      if (object) {
        object.visible = visible;
      }

      return {
        models: state.models.map((m) =>
          m.id === id ? { ...m, visible } : m,
        ),
      };
    }),

  registerModelSceneObject: (id, object) =>
    set((state) => ({
      modelSceneObjects: { ...state.modelSceneObjects, [id]: object },
      shouldFitView: true,
    })),

  unregisterModelSceneObject: (id) =>
    set((state) => {
      const next = { ...state.modelSceneObjects };
      delete next[id];
      return { modelSceneObjects: next };
    }),

  setSelectedModel: (id) => set({ selectedModelId: id }),

  setLoading: (loading) => set({ isLoading: loading }),

  requestCameraView: (view) => set({ pendingCameraView: view }),

  clearPendingCameraView: () => set({ pendingCameraView: null }),

  animateToCamera: (state) => set({ pendingCameraState: state }),

  clearPendingCameraState: () => set({ pendingCameraState: null }),

  requestFitView: () => set({ shouldFitView: true }),

  clearFitViewRequest: () => set({ shouldFitView: false }),

  resetCamera: () =>
    set((state) => ({
      pendingCameraState: { ...state.defaultCamera },
    })),

  setCamera: (camera) =>
    set((state) => ({
      camera: { ...state.camera, ...camera },
    })),

  addToast: (toast) =>
    set((state) => ({
      toasts: [
        ...state.toasts,
        { ...toast, id: crypto.randomUUID() },
      ],
    })),

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
