import * as THREE from "three";
import type { CameraViewState } from "./cameraViews";

export interface CameraAnimation {
  fromPosition: THREE.Vector3;
  toPosition: THREE.Vector3;
  fromTarget: THREE.Vector3;
  toTarget: THREE.Vector3;
  fromZoom: number;
  toZoom: number;
  elapsed: number;
  duration: number;
}

export const CAMERA_ANIMATION_DURATION = 0.85;

export function createCameraAnimation(
  camera: THREE.Camera,
  currentTarget: THREE.Vector3,
  goal: CameraViewState,
  duration = CAMERA_ANIMATION_DURATION,
): CameraAnimation {
  const perspective = camera as THREE.PerspectiveCamera;

  return {
    fromPosition: camera.position.clone(),
    toPosition: goal.position.clone(),
    fromTarget: currentTarget.clone(),
    toTarget: goal.target.clone(),
    fromZoom: perspective.zoom,
    toZoom: goal.zoom,
    elapsed: 0,
    duration,
  };
}

export function applyCameraAnimation(
  camera: THREE.Camera,
  controlsTarget: THREE.Vector3,
  animation: CameraAnimation,
  easedProgress: number,
): void {
  camera.position.lerpVectors(
    animation.fromPosition,
    animation.toPosition,
    easedProgress,
  );
  controlsTarget.lerpVectors(
    animation.fromTarget,
    animation.toTarget,
    easedProgress,
  );

  const perspective = camera as THREE.PerspectiveCamera;
  perspective.zoom = THREE.MathUtils.lerp(
    animation.fromZoom,
    animation.toZoom,
    easedProgress,
  );
  perspective.updateProjectionMatrix();
}
