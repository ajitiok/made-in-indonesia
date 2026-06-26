import * as THREE from "three";
import type { ModelItem } from "@/types";
import type { CameraViewState } from "./cameraViews";

const FIT_PADDING = 1.35;

export function getVisibleModelsBounds(
  models: ModelItem[],
  sceneObjects: Record<string, THREE.Object3D>,
): THREE.Box3 | null {
  const box = new THREE.Box3();
  let hasVisible = false;

  for (const model of models) {
    if (!model.visible) continue;

    const object = sceneObjects[model.id];
    if (!object) continue;

    object.updateMatrixWorld(true);
    box.expandByObject(object);
    hasVisible = true;
  }

  return hasVisible ? box : null;
}

export function computeFitCameraState(
  camera: THREE.Camera,
  box: THREE.Box3,
  currentTarget: THREE.Vector3,
  padding = FIT_PADDING,
): CameraViewState {
  const sphere = box.getBoundingSphere(new THREE.Sphere());
  const center = sphere.center.clone();
  const radius = Math.max(sphere.radius, 0.001);

  const perspective = camera as THREE.PerspectiveCamera;
  const fovRad = (perspective.fov * Math.PI) / 180;
  const distance = (radius * padding) / Math.sin(fovRad / 2);

  const direction = camera.position.clone().sub(currentTarget);
  if (direction.lengthSq() < 1e-6) {
    direction.set(1, 1, 1);
  }
  direction.normalize();

  const position = center.clone().add(direction.multiplyScalar(distance));

  return {
    position,
    target: center,
    zoom: perspective.zoom,
  };
}

export function fitCameraToScene(
  camera: THREE.Camera,
  models: ModelItem[],
  sceneObjects: Record<string, THREE.Object3D>,
  currentTarget: THREE.Vector3,
): CameraViewState | null {
  const box = getVisibleModelsBounds(models, sceneObjects);
  if (!box) return null;

  return computeFitCameraState(camera, box, currentTarget);
}
