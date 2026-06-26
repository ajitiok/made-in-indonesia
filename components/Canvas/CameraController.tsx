"use client";

import { useCallback, useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useViewerStore } from "@/store/viewerStore";
import {
  applyCameraAnimation,
  createCameraAnimation,
  type CameraAnimation,
} from "@/utils/cameraAnimation";
import {
  cameraStateToVectors,
  getCameraViewState,
  vectorsToCameraState,
} from "@/utils/cameraViews";
import { easeInOutCubic } from "@/utils/easing";
import { fitCameraToScene } from "@/utils/fitCamera";

const MAX_CAMERA_DISTANCE = 5000;

export function CameraController() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const animationRef = useRef<CameraAnimation | null>(null);
  const pendingFitRef = useRef(false);

  const { camera } = useThree();

  const pendingCameraView = useViewerStore((s) => s.pendingCameraView);
  const pendingCameraState = useViewerStore((s) => s.pendingCameraState);
  const shouldFitView = useViewerStore((s) => s.shouldFitView);
  const models = useViewerStore((s) => s.models);
  const modelSceneObjects = useViewerStore((s) => s.modelSceneObjects);

  const clearPendingCameraView = useViewerStore((s) => s.clearPendingCameraView);
  const clearPendingCameraState = useViewerStore(
    (s) => s.clearPendingCameraState,
  );
  const clearFitViewRequest = useViewerStore((s) => s.clearFitViewRequest);
  const setCamera = useViewerStore((s) => s.setCamera);

  const startAnimation = useCallback(
    (goal: ReturnType<typeof getCameraViewState>) => {
      const controls = controlsRef.current;
      if (!controls) return false;

      animationRef.current = createCameraAnimation(
        camera,
        controls.target,
        goal,
      );
      controls.enabled = false;
      return true;
    },
    [camera],
  );

  const runFitToView = useCallback(() => {
    const controls = controlsRef.current;
    if (!controls) return false;

    const fitState = fitCameraToScene(
      camera,
      models,
      modelSceneObjects,
      controls.target,
    );

    if (!fitState) return false;

    const distance = fitState.position.distanceTo(fitState.target);
    controls.maxDistance = Math.max(MAX_CAMERA_DISTANCE, distance * 3);

    return startAnimation(fitState);
  }, [camera, models, modelSceneObjects, startAnimation]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || !pendingCameraView) return;

    const distance = camera.position.distanceTo(controls.target);
    const safeDistance = distance > 0.01 ? distance : 5;
    const viewState = getCameraViewState(
      pendingCameraView,
      controls.target,
      safeDistance,
    );

    startAnimation(viewState);
    clearPendingCameraView();
  }, [pendingCameraView, camera, clearPendingCameraView, startAnimation]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || !pendingCameraState) return;

    startAnimation(cameraStateToVectors(pendingCameraState));
    clearPendingCameraState();
  }, [pendingCameraState, camera, clearPendingCameraState, startAnimation]);

  useEffect(() => {
    if (!shouldFitView) return;

    pendingFitRef.current = true;

    if (runFitToView()) {
      pendingFitRef.current = false;
      clearFitViewRequest();
    }
  }, [shouldFitView, runFitToView, clearFitViewRequest]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (pendingFitRef.current) {
      if (runFitToView()) {
        pendingFitRef.current = false;
        clearFitViewRequest();
      }
    }

    const animation = animationRef.current;
    if (!animation) return;

    animation.elapsed += delta;
    const progress = Math.min(animation.elapsed / animation.duration, 1);
    const eased = easeInOutCubic(progress);

    applyCameraAnimation(camera, controls.target, animation, eased);
    controls.update();

    if (progress >= 1) {
      animationRef.current = null;
      controls.enabled = true;
      setCamera(
        vectorsToCameraState({
          position: camera.position,
          target: controls.target,
          zoom: (camera as THREE.PerspectiveCamera).zoom,
        }),
      );
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableRotate
      enablePan
      enableZoom
      minDistance={0.5}
      maxDistance={MAX_CAMERA_DISTANCE}
    />
  );
}
