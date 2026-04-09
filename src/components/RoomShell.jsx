import { useState } from "react";
import { Text, Box } from "@react-three/drei";
import { useMuseum, SCENES } from "../context/MuseumContext";

/* ── Exit door — curtain-wall glass, 3×2 panes ── */
function ExitDoor() {
  const [hovered, setHovered] = useState(false);
  const { changeScene } = useMuseum();

  const glassColor = "#8aaabb";
  const frameColor = "#1a1a1a";

  return (
    <group
      position={[0, 0, 10.95]}
      onClick={() => changeScene(SCENES.HALL_INTERIOR)}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      {/* ── Main Frame ── */}
      {/* Vertical Mullions (4) */}
      {[-3, -1, 1, 3].map((x, i) => (
        <Box key={`v-${i}`} args={[0.08, 4.4, 0.1]} position={[x, 2.2, 0]}>
          <meshStandardMaterial color={frameColor} roughness={0.1} metalness={0.8} />
        </Box>
      ))}

      {/* Horizontal Rails (3) */}
      {[0, 2.8, 4.4].map((y, i) => (
        <Box key={`h-${i}`} args={[6, 0.08, 0.1]} position={[0, y, 0]}>
          <meshStandardMaterial color={frameColor} roughness={0.1} metalness={0.8} />
        </Box>
      ))}

      {/* ── Glass Panes (3 columns × 2 rows) ── */}
      {/* Bottom Row (Large) */}
      {[-2, 0, 2].map((x, i) => (
        <Box key={`bg-${i}`} args={[1.92, 2.72, 0.02]} position={[x, 1.4, 0]}>
          <meshStandardMaterial
            color={glassColor}
            transparent
            opacity={0.4}
            roughness={0}
            metalness={0.8}
            envMapIntensity={1}
          />
        </Box>
      ))}

      {/* Top Row (Smaller) */}
      {[-2, 0, 2].map((x, i) => (
        <Box key={`tg-${i}`} args={[1.92, 1.52, 0.02]} position={[x, 3.6, 0]}>
          <meshStandardMaterial
            color={glassColor}
            transparent
            opacity={0.4}
            roughness={0}
            metalness={0.8}
          />
        </Box>
      ))}

      {/* Central Double Door Line */}
      <Box args={[0.02, 2.7, 0.03]} position={[0, 1.35, 0.01]}>
        <meshStandardMaterial color="#000" />
      </Box>

      {/* Interactive Hover Feedback */}
      {hovered && (
        <pointLight position={[0, 2.2, 0.8]} color="#0099cc" intensity={2.5} distance={6} />
      )}
    </group>
  );
}

/**
 * RoomShell — realistic museum room with exit door
 */
export default function RoomShell({ children, size = [22, 6, 22], floorDark = false, ceilDark = false }) {
  const [W, H, D] = size;
  const hw = W / 2, hh = H / 2, hd = D / 2;

  const floorColor = floorDark ? "#0d0d0d" : "#d8d8d8";
  const wallColor = floorDark ? "#0a0a0a" : "#f0f0f0";
  const ceilColor = ceilDark ? "#050505" : "#f5f5f5";
  const baseColor = floorDark ? "#1a1a1a" : "#cccccc";

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color={floorColor} roughness={floorDark ? 0.2 : 0.35} metalness={floorDark ? 0.3 : 0.05} />
      </mesh>
      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H, 0]}>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color={ceilColor} roughness={1} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, hh, -hd]} receiveShadow>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>
      {/* Front wall — left panel */}
      <mesh rotation={[0, Math.PI, 0]} position={[-(W / 2 + 3) / 2, hh, hd]}>
        <planeGeometry args={[W / 2 - 3, H]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>
      {/* Front wall — right panel */}
      <mesh rotation={[0, Math.PI, 0]} position={[(W / 2 + 3) / 2, hh, hd]}>
        <planeGeometry args={[W / 2 - 3, H]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>
      {/* Front wall — top panel above door */}
      <mesh rotation={[0, Math.PI, 0]} position={[0, (H + 4.4) / 2, hd]}>
        <planeGeometry args={[6, H - 4.4]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>
      {/* Left wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-hw, hh, 0]} receiveShadow>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>
      {/* Right wall */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[hw, hh, 0]} receiveShadow>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>
      {/* Baseboard */}
      {[
        [0, -hd + 0.01, [0, 0, 0]],
        [0, hd - 0.01, [0, Math.PI, 0]],
        [-hw + 0.01, 0, [0, Math.PI / 2, 0]],
        [hw - 0.01, 0, [0, -Math.PI / 2, 0]],
      ].map(([x, z, rot], i) => (
        <mesh key={i} position={[x ?? 0, 0.05, z ?? 0]} rotation={rot}>
          <planeGeometry args={[i < 2 ? W : D, 0.1]} />
          <meshStandardMaterial color={baseColor} roughness={0.5} />
        </mesh>
      ))}

      {/* ── EXIT DOOR ── */}
      <ExitDoor />

      {children}
    </group>
  );
}
