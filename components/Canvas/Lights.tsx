"use client";

const AMBIENT_INTENSITY = 0.4;
const DIRECTIONAL_INTENSITY = 1.2;

export function Lights() {
  return (
    <>
      <ambientLight intensity={AMBIENT_INTENSITY} />
      <directionalLight
        position={[10, 10, 5]}
        intensity={DIRECTIONAL_INTENSITY}
        castShadow
      />
    </>
  );
}
