import * as THREE from "three";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { centerObject } from "./centerObject";

export interface LoadSTLOptions {
  center?: boolean;
  color?: number;
}

export async function loadSTL(
  source: string | ArrayBuffer,
  options: LoadSTLOptions = {},
): Promise<THREE.Group> {
  const { center = false, color = 0xd4d4d8 } = options;
  const loader = new STLLoader();

  const geometry =
    typeof source === "string"
      ? await loader.loadAsync(source)
      : loader.parse(source);

  geometry.computeVertexNormals();
  geometry.computeBoundingBox();

  const material = new THREE.MeshStandardMaterial({
    color,
    metalness: 0.15,
    roughness: 0.55,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geometry, material);
  const group = new THREE.Group();
  group.add(mesh);

  if (center) {
    centerObject(group);
  }

  return group;
}
