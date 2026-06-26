import * as THREE from "three";
import type { CameraView } from "@/types";

const VIEW_DIRECTIONS: Record<CameraView, THREE.Vector3> = {
  front: new THREE.Vector3(0, 0, 1),
  back: new THREE.Vector3(0, 0, -1),
  left: new THREE.Vector3(-1, 0, 0),
  right: new THREE.Vector3(1, 0, 0),
  top: new THREE.Vector3(0, 1, 0),
  bottom: new THREE.Vector3(0, -1, 0),
  isometric: new THREE.Vector3(1, 1, 1).normalize(),
};

export interface CameraViewState {
  position: THREE.Vector3;
  target: THREE.Vector3;
  zoom: number;
}

export function getCameraViewState(
  view: CameraView,
  target: THREE.Vector3,
  distance: number,
): CameraViewState {
  const direction = VIEW_DIRECTIONS[view].clone();
  const position = target.clone().add(direction.multiplyScalar(distance));

  return {
    position,
    target: target.clone(),
    zoom: 1,
  };
}

export function cameraStateToVectors(state: {
  position: [number, number, number];
  target: [number, number, number];
  zoom: number;
}): CameraViewState {
  return {
    position: new THREE.Vector3(...state.position),
    target: new THREE.Vector3(...state.target),
    zoom: state.zoom,
  };
}

export function vectorsToCameraState(vectors: CameraViewState): {
  position: [number, number, number];
  target: [number, number, number];
  zoom: number;
} {
  return {
    position: [
      vectors.position.x,
      vectors.position.y,
      vectors.position.z,
    ],
    target: [vectors.target.x, vectors.target.y, vectors.target.z],
    zoom: vectors.zoom,
  };
}
