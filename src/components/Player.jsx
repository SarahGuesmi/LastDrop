import { useThree, useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";
import AvatarBody from "./AvatarBody";

const DEFAULT_BOUNDS = { minX: -10, maxX: 10, minZ: -10, maxZ: 10 };
const SPEED = 0.1;

export default function Player({
  startPos = [0, 1.7, 8],
  bounds = DEFAULT_BOUNDS,
}) {
  const { camera } = useThree();
  const keys = useRef({});

  useEffect(() => {
    camera.position.set(...startPos);
    const down = (e) => { keys.current[e.code] = true; };
    const up   = (e) => { keys.current[e.code] = false; };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup",   up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup",   up);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camera, startPos.join(',')]);

  useFrame(() => {
    const k = keys.current;
    const fwd = new THREE.Vector3(0, 0,
      (k['KeyS'] || k['ArrowDown']  ? 1 : 0) -
      (k['KeyW'] || k['ArrowUp']    ? 1 : 0)
    );
    const side = new THREE.Vector3(
      (k['KeyA'] || k['ArrowLeft']  ? 1 : 0) -
      (k['KeyD'] || k['ArrowRight'] ? 1 : 0),
      0, 0
    );

    const dir = new THREE.Vector3()
      .addVectors(fwd, side)
      .normalize()
      .multiplyScalar(SPEED)
      .applyQuaternion(camera.quaternion);

    dir.y = 0;

    camera.position.x = Math.max(bounds.minX, Math.min(bounds.maxX, camera.position.x + dir.x));
    camera.position.z = Math.max(bounds.minZ, Math.min(bounds.maxZ, camera.position.z + dir.z));
    camera.position.y = startPos[1] ?? 2.2;
  });

  return (
    <>
      <PointerLockControls />
      <AvatarBody />
    </>
  );
}
