import { Text } from "@react-three/drei";

export default function Room({ position, color, title, children }) {
  const size = 6;
  const height = 4;

  return (
    <group position={position}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.8} />
      </mesh>

      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, height, 0]}>
        <planeGeometry args={[size, size]} />
        <meshStandardMaterial color="#050505" />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, height / 2, -size / 2]}>
        <planeGeometry args={[size, height]} />
        <meshStandardMaterial color={color} opacity={0.3} transparent />
      </mesh>

      {/* Left Wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-size / 2, height / 2, 0]}>
        <planeGeometry args={[size, height]} />
        <meshStandardMaterial color={color} opacity={0.3} transparent />
      </mesh>

      {/* Right Wall */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[size / 2, height / 2, 0]}>
        <planeGeometry args={[size, height]} />
        <meshStandardMaterial color={color} opacity={0.3} transparent />
      </mesh>

      {/* Front Wall (with door opening) */}
      <group position={[0, height / 2, size / 2]}>
        <mesh position={[-size / 4 - 0.5, 0, 0]}>
          <planeGeometry args={[size / 2 - 1, height]} />
          <meshStandardMaterial color={color} opacity={0.3} transparent />
        </mesh>
        <mesh position={[size / 4 + 0.5, 0, 0]}>
          <planeGeometry args={[size / 2 - 1, height]} />
          <meshStandardMaterial color={color} opacity={0.3} transparent />
        </mesh>
        <mesh position={[0, height / 4 + 1, 0]}>
          <planeGeometry args={[2, height / 2]} />
          <meshStandardMaterial color={color} opacity={0.3} transparent />
        </mesh>
      </group>

      {/* Room Title */}
      <Text
        position={[0, height - 1, -size / 2 + 0.1]}
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>

      {/* Objects inside the room */}
      {children}
    </group>
  );
}
