"use client";

import { memo, useEffect, useState } from "react";
import type * as THREE from "three";
import { useViewerStore } from "@/store/viewerStore";
import type { ModelItem } from "@/types";
import { disposeObject } from "@/utils/disposeObject";
import { loadModelFromSource } from "@/utils/loadModelFromSource";

interface LoadedModelProps {
  item: ModelItem;
}

export const LoadedModel = memo(function LoadedModel({
  item,
}: LoadedModelProps) {
  const [object, setObject] = useState<THREE.Group | null>(null);
  const registerModelSceneObject = useViewerStore(
    (s) => s.registerModelSceneObject,
  );
  const unregisterModelSceneObject = useViewerStore(
    (s) => s.unregisterModelSceneObject,
  );
  const addToast = useViewerStore((s) => s.addToast);

  useEffect(() => {
    let active = true;
    let loaded: THREE.Group | null = null;

    void loadModelFromSource(item)
      .then((group) => {
        if (!active) {
          disposeObject(group);
          return;
        }
        loaded = group;
        group.visible = item.visible;
        setObject(group);
        registerModelSceneObject(item.id, group);
      })
      .catch(() => {
        if (active) {
          addToast({
            type: "error",
            message: `Failed to render ${item.name}`,
          });
        }
      });

    return () => {
      active = false;
      unregisterModelSceneObject(item.id);
      if (loaded) {
        loaded.removeFromParent();
        disposeObject(loaded);
      }
    };
    // Load once per model id — source is stable after add
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id, registerModelSceneObject, unregisterModelSceneObject, addToast]);

  useEffect(() => {
    if (object) {
      object.visible = item.visible;
    }
  }, [object, item.visible]);

  if (!object || !item.visible) return null;

  return <primitive object={object} />;
});
