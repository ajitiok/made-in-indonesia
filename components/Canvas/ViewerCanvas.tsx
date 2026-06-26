"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Scene } from "./Scene";

export const CANVAS_BG = "#1a1a2e";

export function ViewerCanvas() {
  return (
    <div className="absolute inset-0 bg-[#1a1a2e]">
      <Canvas
        className="h-full w-full"
        camera={{ position: [5, 5, 5], fov: 50, near: 0.01, far: 1000 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
        dpr={[1, 2]}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(CANVAS_BG, 1);
          scene.background = new THREE.Color(CANVAS_BG);
        }}
      >
        <color attach="background" args={[CANVAS_BG]} />
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
