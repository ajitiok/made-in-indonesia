import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { centerObject } from "./centerObject";

export interface LoadGLTFOptions {
  center?: boolean;
}

export async function loadGLTF(
  url: string,
  options: LoadGLTFOptions = {},
): Promise<THREE.Group> {
  const { center = false } = options;
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(url);

  const group = new THREE.Group();
  group.add(gltf.scene);

  if (center) {
    centerObject(group);
  }

  return group;
}
