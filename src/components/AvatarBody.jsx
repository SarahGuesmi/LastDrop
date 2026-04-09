import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMuseum } from "../context/MuseumContext";

// Third-person camera: avatar is 3.5 units ahead, slightly right, camera looks over shoulder
const AVATAR_FORWARD  = 3.5;   // how far in front of camera
const AVATAR_SIDE     = 0.4;   // slight right offset for over-shoulder feel
const AVATAR_SCALE    = 0.55;  // smaller so it doesn't fill the screen
const LERP_SPEED      = 0.18;  // smooth follow

export default function AvatarBody() {
  const { avatar } = useMuseum();
  const { camera } = useThree();
  const groupRef = useRef();
  const walkRef  = useRef(0);
  const prevPos  = useRef(new THREE.Vector3());

  const { skinColor, shirtColor, pantsColor, hairColor, gender } = avatar;

  useFrame((_, dt) => {
    if (!groupRef.current) return;

    const cur = camera.position.clone();
    const moved = cur.distanceTo(prevPos.current);
    prevPos.current.copy(cur);

    // Walk animation
    if (moved > 0.001) walkRef.current += dt * 9;
    const swing = Math.sin(walkRef.current) * 0.35;

    // Forward direction (ignore vertical tilt)
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    forward.y = 0;
    forward.normalize();

    // Right direction
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    right.y = 0;
    right.normalize();

    // Target position: ahead + slight right offset
    const targetPos = cur.clone()
      .add(forward.clone().multiplyScalar(AVATAR_FORWARD))
      .add(right.clone().multiplyScalar(AVATAR_SIDE));
    targetPos.y = 0;

    groupRef.current.position.lerp(targetPos, LERP_SPEED);

    // Face forward direction
    if (moved > 0.002) {
      const targetAngle = Math.atan2(forward.x, forward.z);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetAngle,
        0.12
      );
    }

    // Animate limbs
    const leftLeg  = groupRef.current.getObjectByName('leftLeg');
    const rightLeg = groupRef.current.getObjectByName('rightLeg');
    const leftArm  = groupRef.current.getObjectByName('leftArm');
    const rightArm = groupRef.current.getObjectByName('rightArm');

    if (leftLeg)  leftLeg.rotation.x  =  swing;
    if (rightLeg) rightLeg.rotation.x = -swing;
    if (leftArm)  leftArm.rotation.x  = -swing * 0.5;
    if (rightArm) rightArm.rotation.x =  swing * 0.5;
  });

  return (
    <group ref={groupRef} scale={[AVATAR_SCALE, AVATAR_SCALE, AVATAR_SCALE]}>
      {/* Ground shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[0.5, 16]} />
        <meshStandardMaterial color="#000000" transparent opacity={0.12} />
      </mesh>

      {/* ── LEGS ── */}
      <group name="leftLeg" position={[-0.13, 0.45, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.22, 0.85, 0.22]} />
          <meshStandardMaterial color={pantsColor} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.48, 0.06]} castShadow>
          <boxGeometry args={[0.24, 0.1, 0.32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
      </group>

      <group name="rightLeg" position={[0.13, 0.45, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.22, 0.85, 0.22]} />
          <meshStandardMaterial color={pantsColor} roughness={0.8} />
        </mesh>
        <mesh position={[0, -0.48, 0.06]} castShadow>
          <boxGeometry args={[0.24, 0.1, 0.32]} />
          <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
        </mesh>
      </group>

      {/* ── TORSO ── */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[0.6, 0.75, 0.32]} />
        <meshStandardMaterial color={shirtColor} roughness={0.7} />
      </mesh>

      {/* ── ARMS ── */}
      <group name="leftArm" position={[-0.42, 1.08, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.2, 0.65, 0.2]} />
          <meshStandardMaterial color={shirtColor} roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.38, 0]} castShadow>
          <sphereGeometry args={[0.11, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>
      </group>

      <group name="rightArm" position={[0.42, 1.08, 0]}>
        <mesh castShadow>
          <boxGeometry args={[0.2, 0.65, 0.2]} />
          <meshStandardMaterial color={shirtColor} roughness={0.7} />
        </mesh>
        <mesh position={[0, -0.38, 0]} castShadow>
          <sphereGeometry args={[0.11, 8, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>
      </group>

      {/* ── NECK ── */}
      <mesh position={[0, 1.55, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.18, 8]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>

      {/* ── HEAD ── */}
      <mesh position={[0, 1.85, 0]} castShadow>
        <boxGeometry args={[0.42, 0.42, 0.38]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.1, 1.88, 0.2]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[0.1, 1.88, 0.2]}>
        <sphereGeometry args={[0.045, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[-0.1, 1.88, 0.23]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#111" />
      </mesh>
      <mesh position={[0.1, 1.88, 0.23]}>
        <sphereGeometry args={[0.025, 8, 8]} />
        <meshStandardMaterial color="#111" />
      </mesh>

      {/* ── HAIR ── */}
      <mesh position={[0, 2.1, 0]}>
        <boxGeometry args={[0.44, 0.16, 0.4]} />
        <meshStandardMaterial color={hairColor} roughness={0.9} />
      </mesh>
      {gender === 'F' && (
        <>
          <mesh position={[-0.22, 1.85, -0.05]}>
            <boxGeometry args={[0.07, 0.42, 0.1]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
          <mesh position={[0.22, 1.85, -0.05]}>
            <boxGeometry args={[0.07, 0.42, 0.1]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
        </>
      )}
    </group>
  );
}
