import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";

/* ── Clickable glass entrance door ── */
function EntranceDoor() {
  const [hovered, setHovered] = useState(false);
  const { changeScene } = useMuseum();
  return (
    <group
      onClick={() => changeScene(SCENES.HALL_INTERIOR)}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      {/* Outer dark frame */}
      <Box args={[4.4, 3.8, 0.12]} position={[0, 2.0, 2.27]}>
        <meshStandardMaterial color="#2a2a2a" roughness={0.3} metalness={0.8} />
      </Box>
      {/* Glass panels — 3 vertical panes */}
      {[-1.35, 0, 1.35].map((x, i) => (
        <Box key={i} args={[1.2, 3.5, 0.06]} position={[x, 2.0, 2.3]}>
          <meshStandardMaterial color={hovered ? "#aaddff" : "#88bbdd"} transparent opacity={hovered ? 0.5 : 0.35} roughness={0} metalness={0.5} />
        </Box>
      ))}
      {/* Vertical mullions */}
      {[-0.72, 0.72].map((x, i) => (
        <Box key={i} args={[0.06, 3.8, 0.1]} position={[x, 2.0, 2.28]}>
          <meshStandardMaterial color="#2a2a2a" roughness={0.3} metalness={0.8} />
        </Box>
      ))}
      {/* Horizontal rail */}
      <Box args={[4.4, 0.07, 0.1]} position={[0, 1.1, 2.28]}>
        <meshStandardMaterial color="#2a2a2a" roughness={0.3} metalness={0.8} />
      </Box>
      {/* "welcome" text on glass */}
      <Text position={[0, 2.2, 2.35]} fontSize={0.38} color={hovered ? "rgba(0,80,160,0.7)" : "rgba(40,40,40,0.55)"} anchorX="center" letterSpacing={0.08}>
        welcome
      </Text>
      {hovered && (
        <Text position={[0, 0.6, 2.4]} fontSize={0.18} color="#003366" anchorX="center">
          → Entrer dans le musée
        </Text>
      )}
      {hovered && <pointLight position={[0, 2, 2.5]} color="#88ccff" intensity={1.5} distance={4} />}
    </group>
  );
}

/* ── Potted plant (like the reference photo) ── */
function PottedPlant({ position }) {
  return (
    <group position={position}>
      {/* Pot */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[0.18, 0.14, 0.44, 12]} />
        <meshStandardMaterial color="#c0785a" roughness={0.8} />
      </mesh>
      {/* Soil */}
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.04, 12]} />
        <meshStandardMaterial color="#5a3a1a" roughness={1} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, 0.7, 0]}>
        <cylinderGeometry args={[0.025, 0.03, 0.5, 6]} />
        <meshStandardMaterial color="#3a6a1a" roughness={0.9} />
      </mesh>
      {/* Leaves */}
      {[0, 72, 144, 216, 288].map((deg, i) => {
        const a = (deg * Math.PI) / 180;
        return (
          <mesh key={i} position={[Math.sin(a) * 0.22, 0.85 + i * 0.06, Math.cos(a) * 0.22]}
            rotation={[0.4, a, 0.3]}>
            <boxGeometry args={[0.28, 0.06, 0.14]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#3a8a2a" : "#4a9a3a"} roughness={0.9} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ── Outdoor tree ── */
function Tree({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 1, 8]} />
        <meshStandardMaterial color="#5a3a1a" roughness={1} />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.9, 10, 10]} />
        <meshStandardMaterial color="#2d6a2d" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.4, 0]}>
        <sphereGeometry args={[0.65, 10, 10]} />
        <meshStandardMaterial color="#3a7a3a" roughness={0.9} />
      </mesh>
    </group>
  );
}

/* ── Room wing card — each goes to its own scene ── */
function RoomWing({ position, color, label, odd, scene, visited, description }) {
  const [hovered, setHovered] = useState(false);
  const { changeScene } = useMuseum();
  const glowRef = useRef();

  useFrame(() => {
    if (glowRef.current) {
      glowRef.current.intensity = hovered
        ? 1.8 + Math.sin(Date.now() * 0.005) * 0.4
        : 0.5;
    }
  });

  return (
    <group
      position={position}
      onClick={() => changeScene(scene)}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      {/* Wing body */}
      <Box args={[7, 3.8, 5.5]} position={[0, 1.9, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={hovered ? "#ffffff" : "#f4f4f4"} roughness={0.55} metalness={0.05} />
      </Box>
      {/* Roof slab */}
      <Box args={[7.8, 0.2, 6.2]} position={[0, 3.9, 0]} castShadow>
        <meshStandardMaterial color="#e0e0e0" roughness={0.4} metalness={0.1} />
      </Box>
      {/* Colored accent top strip */}
      <Box args={[7, 0.14, 0.14]} position={[0, 3.8, 2.8]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={hovered ? 2 : 0.7} />
      </Box>
      {/* Large glass window front */}
      <Box args={[5, 2.6, 0.08]} position={[0, 1.6, 2.78]}>
        <meshStandardMaterial color="#aaddff" transparent opacity={0.25} roughness={0} metalness={0.6} />
      </Box>
      {/* Window frame verticals */}
      {[-2.5, -0.83, 0.83, 2.5].map((x, i) => (
        <Box key={i} args={[0.06, 2.6, 0.1]} position={[x, 1.6, 2.79]}>
          <meshStandardMaterial color="#888" roughness={0.3} metalness={0.7} />
        </Box>
      ))}
      {/* Window frame horizontals */}
      {[0.3, 1.6, 2.9].map((y, i) => (
        <Box key={i} args={[5, 0.06, 0.1]} position={[0, y, 2.79]}>
          <meshStandardMaterial color="#888" roughness={0.3} metalness={0.7} />
        </Box>
      ))}
      {/* Floor */}
      <Box args={[7, 0.1, 5.5]} position={[0, 0.05, 0]}>
        <meshStandardMaterial color="#d8d8d8" roughness={0.3} />
      </Box>
      {/* Interior glow */}
      <pointLight ref={glowRef} position={[0, 1.8, 0]} color={color} intensity={0.5} distance={7} />

      {/* ODD badge */}
      <Text position={[0, 4.5, 2.9]} fontSize={0.2} color={color} anchorX="center" letterSpacing={0.1}>
        {odd}
      </Text>
      {/* Room label */}
      <Text position={[0, 4.1, 2.9]} fontSize={0.3} color="#111" anchorX="center" fontWeight={700} maxWidth={6.5} textAlign="center">
        {label}
      </Text>
      {/* Description */}
      <Text position={[0, 3.65, 2.9]} fontSize={0.16} color="#555" anchorX="center" maxWidth={6} textAlign="center">
        {description}
      </Text>

      {visited && (
        <Text position={[0, 0.3, 2.9]} fontSize={0.18} color={color} anchorX="center">✓ Visitée</Text>
      )}
      {hovered && (
        <Text position={[0, -0.25, 2.9]} fontSize={0.17} color="#333" anchorX="center">
          → Entrer dans la salle
        </Text>
      )}
    </group>
  );
}

export default function MuseumBuilding() {
  const { visited } = useMuseum();

  const WINGS = [
    {
      scene: SCENES.ROOM_WATER,
      label: "L'EAU INVISIBLE",
      odd: "ODD 6",
      color: "#0099cc",
      description: "Cycle de l'eau · Filtration · Quiz",
      position: [-10, 0, -4],
    },
    {
      scene: SCENES.ROOM_CLIMATE,
      label: "SÉCHERESSE & CLIMAT",
      odd: "ODD 13",
      color: "#cc4400",
      description: "Planète polluée vs écologique",
      position: [0, 0, -9],
    },
    {
      scene: SCENES.ROOM_CITY,
      label: "VILLE DURABLE",
      odd: "ODD 11",
      color: "#007744",
      description: "Smart city · Mobilité verte",
      position: [10, 0, -4],
    },
  ];

  return (
    <group>
      {/* ── BRIGHT GREEN LAWN ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#5a8a3a" roughness={0.85} />
      </mesh>

      {/* ── PAVED PLAZA ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 7]} receiveShadow>
        <planeGeometry args={[34, 16]} />
        <meshStandardMaterial color="#d0c8b8" roughness={0.65} />
      </mesh>
      {/* Path between wings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, -1]} receiveShadow>
        <planeGeometry args={[7, 14]} />
        <meshStandardMaterial color="#d0c8b8" roughness={0.65} />
      </mesh>

      {/* ── CENTRAL ENTRANCE — inspired by reference photo ── */}
      {/* Main white wall */}
      <Box args={[10, 5, 1.5]} position={[0, 2.5, 1.5]} castShadow receiveShadow>
        <meshStandardMaterial color="#f8f8f8" roughness={0.45} metalness={0.05} />
      </Box>
      {/* Roof slab */}
      <Box args={[11, 0.22, 3]} position={[0, 5.11, 0.5]} castShadow>
        <meshStandardMaterial color="#e8e8e8" roughness={0.4} metalness={0.1} />
      </Box>

      {/* ── BIG GLASS DOOR (like the photo) — click to enter ── */}
      <EntranceDoor />

      {/* LAST DROP sign above door */}
      <Text position={[0, 4.5, 2.3]} fontSize={0.42} color="#003366" anchorX="center" letterSpacing={0.18} fontWeight={900}>
        LAST DROP
      </Text>
      <Text position={[0, 3.95, 2.3]} fontSize={0.15} color="#666" anchorX="center" letterSpacing={0.22}>
        MUSÉE ÉCOTECHNOLOGIQUE
      </Text>

      {/* ── POTTED PLANTS flanking door (like the photo) ── */}
      <PottedPlant position={[-2.8, 0, 2.5]} />
      <PottedPlant position={[ 2.8, 0, 2.5]} />

      {/* ── CONNECTING CORRIDORS ── */}
      <Box args={[5, 3.8, 2.5]} position={[-6, 1.9, -2]} castShadow receiveShadow>
        <meshStandardMaterial color="#f0f0f0" roughness={0.6} />
      </Box>
      <Box args={[5, 3.8, 2.5]} position={[6, 1.9, -2]} castShadow receiveShadow>
        <meshStandardMaterial color="#f0f0f0" roughness={0.6} />
      </Box>

      {/* ── ROOM WINGS ── */}
      {WINGS.map(w => (
        <RoomWing key={w.scene} {...w} visited={visited.has(w.scene)} />
      ))}

      {/* ── INTRO ROOM WING (center back) — clickable ── */}
      <IntroWing visited={visited.has(SCENES.ROOM_INTRO)} />

      {/* ── TREES ── */}
      {[
        [-20, 0, -8], [-20, 0, 6], [-20, 0, 16],
        [ 20, 0, -8], [ 20, 0, 6], [ 20, 0, 16],
        [-13, 0, 13], [ 13, 0, 13],
        [ -7, 0, 15], [  7, 0, 15],
        [-14, 0, -2], [ 14, 0, -2],
      ].map((pos, i) => (
        <Tree key={i} position={pos} />
      ))}

      {/* ── FOUNTAIN ── */}
      <group position={[0, 0, 7]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.4, 32]} />
          <meshStandardMaterial color="#1a6a9a" roughness={0} metalness={0.2} transparent opacity={0.85} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[1.4, 1.5, 0.18, 32]} />
          <meshStandardMaterial color="#bbbbbb" roughness={0.4} metalness={0.5} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.65, 8]} />
          <meshStandardMaterial color="#88ddff" transparent opacity={0.7} roughness={0} />
        </mesh>
        <pointLight position={[0, 0.3, 0]} color="#00aaff" intensity={2} distance={5} />
      </group>

      {/* ── CITY SKYLINE ── */}
      {[
        { pos: [-38, 0, -28], size: [6, 20, 5], color: "#d4b896" },
        { pos: [-30, 0, -30], size: [5, 14, 4], color: "#c8c8c8" },
        { pos: [-22, 0, -32], size: [7, 10, 5], color: "#ddd0c0" },
        { pos: [ 32, 0, -28], size: [7, 22, 5], color: "#d4b896" },
        { pos: [ 40, 0, -24], size: [4, 16, 4], color: "#bbbbbb" },
        { pos: [ 24, 0, -32], size: [5, 12, 4], color: "#ddd0c0" },
      ].map((b, i) => (
        <Box key={i} args={b.size} position={[b.pos[0], b.size[1] / 2, b.pos[2]]} castShadow>
          <meshStandardMaterial color={b.color} roughness={0.7} />
        </Box>
      ))}

      {/* ── ROAD ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 24]} receiveShadow>
        <planeGeometry args={[70, 9]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.9} />
      </mesh>
      {[-18, -6, 6, 18].map((x, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.003, 24]}>
          <planeGeometry args={[2.5, 0.22]} />
          <meshStandardMaterial color="#ffee00" roughness={0.8} />
        </mesh>
      ))}

      {/* ── HALL LABEL ── */}
      <Text position={[0, 6.2, 2.4]} fontSize={0.18} color="#888" anchorX="center" letterSpacing={0.15}>
        ENTREZ POUR CHOISIR UNE SALLE
      </Text>
    </group>
  );
}

/* ── Intro wing (center, behind entrance) ── */
function IntroWing({ visited }) {
  const [hovered, setHovered] = useState(false);
  const { changeScene } = useMuseum();
  return (
    <group
      position={[0, 0, -14]}
      onClick={() => changeScene(SCENES.ROOM_INTRO)}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      <Box args={[7, 3.8, 5]} position={[0, 1.9, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={hovered ? "#1a0a0a" : "#111111"} roughness={0.4} metalness={0.2} />
      </Box>
      <Box args={[7.6, 0.2, 5.6]} position={[0, 3.9, 0]} castShadow>
        <meshStandardMaterial color="#222" roughness={0.4} />
      </Box>
      <Box args={[7, 0.12, 0.12]} position={[0, 3.8, 2.5]}>
        <meshStandardMaterial color="#cc2200" emissive="#cc2200" emissiveIntensity={hovered ? 2 : 0.8} />
      </Box>
      {/* Glowing screen inside */}
      <Box args={[4, 2.2, 0.1]} position={[0, 1.8, -2.3]}>
        <meshStandardMaterial color="#cc2200" emissive="#cc2200" emissiveIntensity={0.4} roughness={0.5} />
      </Box>
      <pointLight position={[0, 1.8, 0]} color="#cc2200" intensity={hovered ? 2 : 0.8} distance={6} />
      <Text position={[0, 4.5, 2.6]} fontSize={0.18} color="#cc2200" anchorX="center" letterSpacing={0.1}>PROLOGUE</Text>
      <Text position={[0, 4.1, 2.6]} fontSize={0.28} color="#ffffff" anchorX="center" fontWeight={700}>MONDE DÉGRADÉ 2050</Text>
      <Text position={[0, 3.65, 2.6]} fontSize={0.16} color="#aaa" anchorX="center">Commencer la visite ici</Text>
      {visited && <Text position={[0, 0.3, 2.6]} fontSize={0.18} color="#cc2200" anchorX="center">✓ Visitée</Text>}
      {hovered && <Text position={[0, -0.25, 2.6]} fontSize={0.17} color="#fff" anchorX="center">→ Entrer</Text>}
    </group>
  );
}
