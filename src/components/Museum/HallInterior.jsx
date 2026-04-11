import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box, Html, Torus, Cylinder } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";

/*
  PALETTE — Musée Professionnel Prestige
  walls:    #f2ede6  (blanc ivoire chaud)
  floor:    #e5e0d8  (marbre crème)
  dark:     #0f1c2e  (bleu nuit profond)
  accent1:  #1a6b8a  (bleu musée)
  accent2:  #2e7d52  (vert nature)
  gold:     #c9993a  (or chaud)
  light:    #fff8ef  (lumière dorée)
*/

/* ══════════════════════════════════════════════
   FLOOR — Carrelage marbre en damier
══════════════════════════════════════════════ */
function MarbleFloor({ W, D }) {
  const tiles = [];
  const ts = 2;
  for (let x = -Math.floor(W / ts / 2); x < Math.ceil(W / ts / 2); x++) {
    for (let z = -Math.floor(D / ts / 2); z < Math.ceil(D / ts / 2); z++) {
      const light = (x + z) % 2 === 0;
      tiles.push(
        <mesh
          key={`${x}-${z}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[x * ts + ts / 2, 0.01, z * ts + ts / 2]}
          receiveShadow
        >
          <planeGeometry args={[ts - 0.05, ts - 0.05]} />
          <meshStandardMaterial
            color={light ? "#eee9e0" : "#d8d2c8"}
            roughness={0.08}
            metalness={0.08}
          />
        </mesh>
      );
    }
  }
  return <>{tiles}</>;
}

/* ══════════════════════════════════════════════
   CEILING LIGHT PANEL
══════════════════════════════════════════════ */
function CeilingLight({ position }) {
  return (
    <group position={position}>
      <Box args={[3.0, 0.05, 1.6]}>
        <meshStandardMaterial
          color="#fffef8"
          emissive="#fff5d8"
          emissiveIntensity={1.2}
          roughness={1}
        />
      </Box>
      <pointLight
        color="#fff5e0"
        intensity={3.0}
        distance={13}
        position={[0, -0.5, 0]}
        castShadow
      />
    </group>
  );
}

/* ══════════════════════════════════════════════
   COLONNE CLASSIQUE avec bague or
══════════════════════════════════════════════ */
function Column({ position }) {
  return (
    <group position={position}>
      {/* Base */}
      <Box args={[0.65, 0.22, 0.65]} position={[0, 0.11, 0]}>
        <meshStandardMaterial color="#d8d2c6" roughness={0.3} metalness={0.1} />
      </Box>
      {/* Fût */}
      <mesh position={[0, 2.0, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 3.7, 16]} />
        <meshStandardMaterial color="#ece8df" roughness={0.25} metalness={0.05} />
      </mesh>
      {/* Bague basse */}
      <Torus
        args={[0.23, 0.022, 8, 32]}
        position={[0, 0.35, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.5}
          roughness={0.25}
          metalness={0.7}
        />
      </Torus>
      {/* Bague milieu */}
      <Torus
        args={[0.21, 0.018, 8, 32]}
        position={[0, 2.0, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.4}
          roughness={0.3}
          metalness={0.7}
        />
      </Torus>
      {/* Chapiteau */}
      <Box args={[0.58, 0.22, 0.58]} position={[0, 4.0, 0]}>
        <meshStandardMaterial color="#ddd8cc" roughness={0.3} metalness={0.1} />
      </Box>
      {/* Demi-sphère décorative chapiteau */}
      <mesh position={[0, 3.9, 0]}>
        <sphereGeometry args={[0.26, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#d8d2c6" roughness={0.3} />
      </mesh>
    </group>
  );
}

/* ══════════════════════════════════════════════
   BANDEROLE SUSPENDUE (bannière verticale du plafond)
══════════════════════════════════════════════ */
function HangingBanner({ position, color, label, icon }) {
  return (
    <group position={position}>
      {/* Tringle */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1.4, 8]} />
        <meshStandardMaterial color="#c9993a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Boules aux extrémités */}
      {[-0.7, 0.7].map((x, i) => (
        <mesh key={i} position={[x, 0, 0]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#c9993a" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      {/* Tissu bannière */}
      <Box args={[1.2, 2.8, 0.04]} position={[0, -1.5, 0]}>
        <meshStandardMaterial
          color={color}
          roughness={0.9}
          side={THREE.DoubleSide}
        />
      </Box>
      {/* Bande dorée haute */}
      <Box args={[1.2, 0.1, 0.045]} position={[0, -0.15, 0]}>
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.4}
          metalness={0.6}
          roughness={0.3}
        />
      </Box>
      {/* Bande dorée basse */}
      <Box args={[1.2, 0.1, 0.045]} position={[0, -2.85, 0]}>
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.4}
          metalness={0.6}
          roughness={0.3}
        />
      </Box>
      {/* Icône (sphère décorative) */}
      <mesh position={[0, -0.9, 0.06]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial
          color="#ffffff"
          emissive="#ffffff"
          emissiveIntensity={0.15}
          roughness={0.8}
        />
      </mesh>
      {/* Texte ODD */}
      <Text
        position={[0, -1.7, 0.06]}
        fontSize={0.17}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.0}
        textAlign="center"
      >
        {label}
      </Text>
      {/* Lumière douce */}
      <pointLight color={color} intensity={0.5} distance={3} position={[0, -1.5, 0.5]} />
    </group>
  );
}

/* ══════════════════════════════════════════════
   PANNEAU ODD (mural sur pied ou mural)
══════════════════════════════════════════════ */
function OddPanel({ position, rotation, title, subtitle, color, oddNum }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Encadrement or */}
      <Box args={[2.4, 3.2, 0.08]}>
        <meshStandardMaterial
          color="#c9993a"
          roughness={0.3}
          metalness={0.6}
        />
      </Box>
      {/* Fond du panneau */}
      <Box args={[2.15, 2.95, 0.1]} position={[0, 0, 0.02]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.08}
          roughness={0.85}
        />
      </Box>
      {/* Bande colorée haute */}
      <Box args={[2.15, 0.55, 0.11]} position={[0, 1.18, 0.02]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          roughness={0.6}
        />
      </Box>
      {/* Numéro ODD */}
      <Text
        position={[0, 1.18, 0.12]}
        fontSize={0.28}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        {oddNum}
      </Text>
      {/* Séparateur or */}
      <Box args={[1.9, 0.03, 0.11]} position={[0, 0.88, 0.02]}>
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.5}
          metalness={0.6}
          roughness={0.3}
        />
      </Box>
      {/* Titre */}
      <Text
        position={[0, 0.45, 0.12]}
        fontSize={0.19}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.9}
        textAlign="center"
        fontWeight="bold"
      >
        {title}
      </Text>
      {/* Sous-titre */}
      <Text
        position={[0, -0.05, 0.12]}
        fontSize={0.12}
        color="#d8eef8"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.85}
        textAlign="center"
      >
        {subtitle}
      </Text>
      {/* Ligne décorative */}
      <Box args={[1.5, 0.025, 0.11]} position={[0, -0.45, 0.02]}>
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.4}
          metalness={0.5}
        />
      </Box>
      {/* Logo Musée bas */}
      <Text
        position={[0, -0.9, 0.12]}
        fontSize={0.1}
        color="#c9d8e0"
        anchorX="center"
        maxWidth={1.85}
        textAlign="center"
      >
        {"Musée Écotechnologique\ndu Futur"}
      </Text>
      {/* Eclairage panneau */}
      <pointLight color={color} intensity={0.7} distance={4} position={[0, 0, 1.0]} />
    </group>
  );
}

/* ══════════════════════════════════════════════
   SOCLE D'EXPOSITION (présentoir central)
══════════════════════════════════════════════ */
function ExhibitPedestal({ position, color, label }) {
  const sphereRef = useRef();
  useFrame((_, delta) => {
    if (sphereRef.current) sphereRef.current.rotation.y += delta * 0.6;
  });
  return (
    <group position={position}>
      {/* Base large */}
      <mesh>
        <cylinderGeometry args={[0.55, 0.65, 0.12, 16]} />
        <meshStandardMaterial color="#c9993a" roughness={0.3} metalness={0.6} />
      </mesh>
      {/* Fût */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 0.9, 16]} />
        <meshStandardMaterial color="#ddd8cc" roughness={0.2} metalness={0.1} />
      </mesh>
      {/* Plateau */}
      <mesh position={[0, 1.06, 0]}>
        <cylinderGeometry args={[0.38, 0.22, 0.1, 16]} />
        <meshStandardMaterial color="#c9993a" roughness={0.3} metalness={0.6} />
      </mesh>
      {/* Objet exposé - sphère animée */}
      <mesh ref={sphereRef} position={[0, 1.45, 0]}>
        <sphereGeometry args={[0.28, 18, 18]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
          roughness={0.3}
          metalness={0.3}
          wireframe={false}
        />
      </mesh>
      {/* Halo lumineux */}
      <pointLight color={color} intensity={1.2} distance={3} position={[0, 1.5, 0]} />
      {/* Étiquette */}
      <Text
        position={[0, 0.55, 0.35]}
        fontSize={0.1}
        color="#1a2a3a"
        anchorX="center"
        anchorY="middle"
        maxWidth={0.8}
        textAlign="center"
      >
        {label}
      </Text>
    </group>
  );
}

/* ══════════════════════════════════════════════
   BANC DE MUSÉE
══════════════════════════════════════════════ */
function Bench({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Assise */}
      <Box args={[2.4, 0.1, 0.6]} position={[0, 0.48, 0]} castShadow>
        <meshStandardMaterial color="#7a5c18" roughness={0.6} metalness={0.1} />
      </Box>
      {/* Dossier */}
      <Box args={[2.4, 0.55, 0.07]} position={[0, 0.85, -0.26]} castShadow>
        <meshStandardMaterial color="#7a5c18" roughness={0.6} metalness={0.1} />
      </Box>
      {/* Pieds */}
      {[-0.9, 0.9].map((x, i) => (
        <Box key={i} args={[0.1, 0.48, 0.6]} position={[x, 0.24, 0]} castShadow>
          <meshStandardMaterial color="#5a4010" roughness={0.7} />
        </Box>
      ))}
      {/* Traverse métal */}
      <Box args={[2.2, 0.06, 0.06]} position={[0, 0.14, 0]}>
        <meshStandardMaterial color="#c9993a" roughness={0.3} metalness={0.7} />
      </Box>
    </group>
  );
}

/* ══════════════════════════════════════════════
   ÉCRAN D'ACCUEIL
══════════════════════════════════════════════ */
function WelcomeScreen({ position }) {
  const ringRef = useRef();
  const glowRef = useRef();

  useFrame((_, delta) => {
    if (ringRef.current) ringRef.current.rotation.z += delta * 0.4;
    if (glowRef.current) {
      glowRef.current.material.emissiveIntensity =
        0.5 + Math.sin(Date.now() * 0.002) * 0.25;
    }
  });

  const pulse = 0.92 + Math.sin(Date.now() * 0.0015) * 0.08;

  return (
    <group position={position}>
      {/* Encadrement or épais */}
      <Box args={[7.6, 4.2, 0.08]} position={[0, 0, -0.05]}>
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.25}
          roughness={0.35}
          metalness={0.65}
        />
      </Box>
      {/* Cadre sombre */}
      <Box args={[7.3, 3.9, 0.12]}>
        <meshStandardMaterial color="#0f1c2e" roughness={0.3} metalness={0.6} />
      </Box>
      {/* Surface écran */}
      <Box args={[6.9, 3.5, 0.07]} position={[0, 0, 0.04]} ref={glowRef}>
        <meshStandardMaterial
          color="#081420"
          emissive="#122840"
          emissiveIntensity={0.5}
          roughness={0.9}
        />
      </Box>

      {/* Anneau animé */}
      <Torus
        ref={ringRef}
        args={[0.92, 0.04, 8, 48]}
        position={[0, 0.3, 0.1]}
      >
        <meshStandardMaterial
          color="#1a6b8a"
          emissive="#1a6b8a"
          emissiveIntensity={0.9}
        />
      </Torus>
      <Torus
        args={[0.72, 0.025, 8, 48]}
        position={[0, 0.3, 0.1]}
        rotation={[Math.PI / 3, 0, 0]}
      >
        <meshStandardMaterial
          color="#2e7d52"
          emissive="#2e7d52"
          emissiveIntensity={0.7}
        />
      </Torus>

      {/* Globe terrestre */}
      <mesh position={[0, 0.3, 0.15]} scale={[pulse, pulse, pulse]}>
        <sphereGeometry args={[0.58, 24, 24]} />
        <meshStandardMaterial
          color="#1a5a78"
          emissive="#0d3040"
          emissiveIntensity={0.5}
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>
      {/* Continents */}
      {[
        [0.22, 0.12, 0.52],
        [-0.22, 0.2, 0.5],
        [0.1, -0.22, 0.52],
        [-0.1, -0.05, 0.54],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y + 0.3, z + 0.1]}>
          <sphereGeometry args={[0.11, 8, 8]} />
          <meshStandardMaterial
            color="#2e7d52"
            emissive="#1a5c38"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}

      {/* Titre principal */}
      <Text
        position={[0, -0.85, 0.12]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={6.2}
        textAlign="center"
      >
        {"Bienvenue dans le musée"}
      </Text>
      <Text
        position={[0, -1.28, 0.12]}
        fontSize={0.22}
        color="#9dd0e8"
        anchorX="center"
        anchorY="middle"
        maxWidth={6.2}
        textAlign="center"
      >
        {"écotechnologique du futur"}
      </Text>

      {/* Séparateur */}
      <Box args={[4.0, 0.025, 0.08]} position={[0, -1.52, 0.1]}>
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.6}
          metalness={0.6}
        />
      </Box>

      {/* Éclairage */}
      <pointLight color="#1a6b8a" intensity={1.4} distance={9} position={[0, 0, 1.2]} />
    </group>
  );
}

/* ══════════════════════════════════════════════
   PORTE DE SALLE (fonctionnement inchangé)
══════════════════════════════════════════════ */
function RoomDoor({ position, rotation = [0, 0, 0], label, scene, color = "#1a6b8a" }) {
  const { changeScene } = useMuseum();
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={() => changeScene(scene)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Encadrement or */}
      <Box args={[2.3, 3.5, 0.15]}>
        <meshStandardMaterial color="#c9993a" roughness={0.35} metalness={0.55} />
      </Box>
      {/* Panneau porte */}
      <Box args={[2.0, 3.2, 0.18]} position={[0, 0, 0.02]}>
        <meshStandardMaterial
          color={hovered ? color : "#0f1c2e"}
          emissive={color}
          emissiveIntensity={hovered ? 0.55 : 0.12}
          roughness={0.3}
          metalness={0.4}
        />
      </Box>
      {/* Moulure haute */}
      <Box args={[1.9, 0.08, 0.19]} position={[0, 1.3, 0.02]}>
        <meshStandardMaterial color="#c9993a" roughness={0.3} metalness={0.6} />
      </Box>
      {/* Moulure basse */}
      <Box args={[1.9, 0.08, 0.19]} position={[0, -1.3, 0.02]}>
        <meshStandardMaterial color="#c9993a" roughness={0.3} metalness={0.6} />
      </Box>
      {/* Poignée */}
      <mesh position={[0.62, 0, 0.14]}>
        <sphereGeometry args={[0.085, 10, 10]} />
        <meshStandardMaterial color="#c9993a" roughness={0.25} metalness={0.85} />
      </mesh>
      <mesh position={[0.62, 0, 0.08]}>
        <cylinderGeometry args={[0.015, 0.015, 0.18, 8]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#c9993a" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* Étiquette */}
      <Text
        position={[0, 1.78, 0.22]}
        fontSize={0.19}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.85}
        textAlign="center"
      >
        {label}
      </Text>
      {hovered && (
        <pointLight color={color} intensity={1.6} distance={5} position={[0, 0, 1.2]} />
      )}
    </group>
  );
}

/* ══════════════════════════════════════════════
   PORTE DE SORTIE (fonctionnement inchangé)
══════════════════════════════════════════════ */
function HallExitDoor({ position }) {
  const { changeScene } = useMuseum();
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      onClick={() => changeScene(SCENES.HALL)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <Box args={[2.5, 3.7, 0.18]}>
        <meshStandardMaterial color="#8b6914" roughness={0.4} metalness={0.4} />
      </Box>
      <Box args={[2.2, 3.4, 0.2]} position={[0, 0, 0.02]}>
        <meshStandardMaterial
          color={hovered ? "#5a3a0a" : "#1e1005"}
          emissive="#8b6914"
          emissiveIntensity={hovered ? 0.45 : 0.12}
          roughness={0.5}
        />
      </Box>
      <mesh position={[0.68, 0, 0.15]}>
        <sphereGeometry args={[0.092, 10, 10]} />
        <meshStandardMaterial color="#c9993a" roughness={0.25} metalness={0.85} />
      </mesh>
      <Text
        position={[0, 1.95, 0.24]}
        fontSize={0.21}
        color="#f0d080"
        anchorX="center"
      >
        {"← Sortie"}
      </Text>
      {hovered && (
        <pointLight color="#c9993a" intensity={1.3} distance={5} position={[0, 0, 1]} />
      )}
    </group>
  );
}

/* ══════════════════════════════════════════════
   CORNICHE DÉCORATIVE (mur)
══════════════════════════════════════════════ */
function WallCornice({ start, end, y, axis = "x" }) {
  const len = Math.abs(end - start);
  const mid = (start + end) / 2;
  return (
    <mesh
      position={axis === "x" ? [mid, y, 0] : [0, y, mid]}
      rotation={axis === "x" ? [0, 0, 0] : [0, Math.PI / 2, 0]}
    >
      <boxGeometry args={[len, 0.12, 0.18]} />
      <meshStandardMaterial color="#ddd8cc" roughness={0.4} metalness={0.06} />
    </mesh>
  );
}

/* ══════════════════════════════════════════════
   MAIN COMPONENT — HallInterior
══════════════════════════════════════════════ */
export default function HallInterior() {
  const W = 28, H = 5.5, D = 22;

  return (
    <group>

      {/* ══ ÉCLAIRAGE ══════════════════════════ */}
      <ambientLight intensity={1.5} color="#fff8f0" />
      <directionalLight
        position={[0, 14, 6]}
        intensity={2.2}
        color="#fff5e8"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={65}
        shadow-camera-left={-22}
        shadow-camera-right={22}
        shadow-camera-top={22}
        shadow-camera-bottom={-22}
      />
      <directionalLight position={[-10, 9, -8]} intensity={0.9} color="#d8eeff" />
      <directionalLight position={[10, 9, -8]} intensity={0.9} color="#e8f4e8" />
      {/* Lumières d'ambiance colorées */}
      <pointLight color="#1a6b8a" intensity={0.8} distance={20} position={[-8, 3, -8]} />
      <pointLight color="#2e7d52" intensity={0.8} distance={20} position={[8, 3, -8]} />
      <pointLight color="#c9993a" intensity={0.5} distance={15} position={[0, 3, 6]} />

      {/* ══ PANNEAUX PLAFOND ══════════════════ */}
      {[
        [-8, -7], [0, -7], [8, -7],
        [-8, -1], [0, -1], [8, -1],
        [-8,  5], [0,  5], [8,  5],
      ].map(([x, z], i) => (
        <CeilingLight key={i} position={[x, H - 0.08, z]} />
      ))}

      {/* ══ SOL ══════════════════════════════ */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color="#ddd8d0" roughness={0.18} metalness={0.06} />
      </mesh>
      <MarbleFloor W={W} D={D} />
      {/* Bande centrale incrustée */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]}>
        <planeGeometry args={[0.18, D - 2]} />
        <meshStandardMaterial
          color="#1a6b8a"
          emissive="#1a6b8a"
          emissiveIntensity={0.35}
          roughness={0.5}
        />
      </mesh>
      {/* Rosace centrale au sol */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[2.5, 32]} />
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.4}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 0]}>
        <circleGeometry args={[2.1, 32]} />
        <meshStandardMaterial color="#e8e2d8" roughness={0.15} metalness={0.05} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[0.6, 16]} />
        <meshStandardMaterial
          color="#1a6b8a"
          emissive="#1a6b8a"
          emissiveIntensity={0.3}
          roughness={0.3}
        />
      </mesh>

      {/* ══ PLAFOND ══════════════════════════ */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H, 0]}>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.95} />
      </mesh>
      {/* Caisson central plafond */}
      <Box args={[10, 0.08, 10]} position={[0, H - 0.04, -2]}>
        <meshStandardMaterial color="#ece8e0" roughness={0.8} />
      </Box>
      <Box args={[9.6, 0.06, 9.6]} position={[0, H - 0.02, -2]}>
        <meshStandardMaterial
          color="#c9993a"
          emissive="#c9993a"
          emissiveIntensity={0.3}
          metalness={0.5}
          roughness={0.3}
        />
      </Box>

      {/* ══ MURS ══════════════════════════════ */}
      {/* Mur du fond */}
      <mesh position={[0, H / 2, -D / 2]}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color="#f0ece4" roughness={0.85} />
      </mesh>
      {/* Mur avant */}
      <mesh position={[0, H / 2, D / 2]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color="#f0ece4" roughness={0.85} />
      </mesh>
      {/* Mur gauche */}
      <mesh position={[-W / 2, H / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial color="#ede9e1" roughness={0.85} />
      </mesh>
      {/* Mur droit */}
      <mesh position={[W / 2, H / 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial color="#ede9e1" roughness={0.85} />
      </mesh>

      {/* ══ CORNICHES ═══════════════════════ */}
      {/* Corniche haute mur du fond */}
      <Box args={[W, 0.14, 0.22]} position={[0, H - 0.12, -D / 2 + 0.12]}>
        <meshStandardMaterial color="#ddd8cc" roughness={0.4} />
      </Box>
      {/* Corniche soubassement mur fond */}
      <Box args={[W, 0.22, 0.2]} position={[0, 0.11, -D / 2 + 0.11]}>
        <meshStandardMaterial color="#c9c4ba" roughness={0.4} />
      </Box>
      {/* Corniche mur gauche */}
      <Box args={[0.22, 0.14, D]} position={[-W / 2 + 0.12, H - 0.12, 0]}>
        <meshStandardMaterial color="#ddd8cc" roughness={0.4} />
      </Box>
      <Box args={[0.2, 0.22, D]} position={[-W / 2 + 0.11, 0.11, 0]}>
        <meshStandardMaterial color="#c9c4ba" roughness={0.4} />
      </Box>
      {/* Corniche mur droit */}
      <Box args={[0.22, 0.14, D]} position={[W / 2 - 0.12, H - 0.12, 0]}>
        <meshStandardMaterial color="#ddd8cc" roughness={0.4} />
      </Box>
      <Box args={[0.2, 0.22, D]} position={[W / 2 - 0.11, 0.11, 0]}>
        <meshStandardMaterial color="#c9c4ba" roughness={0.4} />
      </Box>

      {/* ══ COLONNES ═════════════════════════ */}
      {[
        [-8, -7], [8, -7],
        [-8,  0], [8,  0],
        [-8,  6], [8,  6],
      ].map(([x, z], i) => (
        <Column key={i} position={[x, 0, z]} />
      ))}

      {/* ══ BANDEROLES SUSPENDUES ════════════
          Entre les colonnes, 4 bannières ODD
      ══════════════════════════════════════ */}
      <HangingBanner
        position={[-5, H - 0.05, -3.5]}
        color="#1a6b8a"
        label={"ODD 11\nVilles\nDurables"}
      />
      <HangingBanner
        position={[5, H - 0.05, -3.5]}
        color="#2e7d52"
        label={"ODD 6\nEau\nPropre"}
      />

      <HangingBanner
        position={[5, H - 0.05, 3.5]}
        color="#1a6b8a"
        label={"ODD 13\nAction\nClimat"}
      />

      {/* ══ PANNEAUX ODD — chaque panneau est placé
          directement à côté de la porte correspondante
      ══════════════════════════════════════════════

        Porte fond gauche  → Salle 1 Ville Durable  → ODD 11
        Porte fond droite  → Salle 2 Climat          → ODD 13
        Porte mur gauche   → Salle 3 Eau             → ODD 6
        Porte mur droit    → Salle 4 Quiz/Énergie    → ODD 7
      ══════════════════════════════════════════════ */}

      {/* — ODD 11 : à gauche de la porte Salle 1 (mur du fond) — */}
      <OddPanel
        position={[-12.8, 2.5, -D / 2 + 0.12]}
        rotation={[0, 0, 0]}
        title={"Villes Durables"}
        subtitle={"Rendre les villes inclusives,\nsûres et durables d'ici 2030"}
        color="#1a4a6a"
        oddNum={"ODD 11"}
      />

      {/* — ODD 13 : à droite de la porte Salle 2 (mur du fond) — */}
      <OddPanel
        position={[12.8, 2.5, -D / 2 + 0.12]}
        rotation={[0, 0, 0]}
        title={"Action Climat"}
        subtitle={"Mesures urgentes contre\nles changements climatiques"}
        color="#1a4a6a"
        oddNum={"ODD 13"}
      />

      {/* — ODD 6 : à côté de la porte Salle 3 (mur gauche) — */}
      <OddPanel
        position={[-W / 2 + 0.12, 2.5, -4]}
        rotation={[0, Math.PI / 2, 0]}
        title={"Eau Propre"}
        subtitle={"Accès à l'eau potable\npour tous d'ici 2030"}
        color="#1a5a38"
        oddNum={"ODD 6"}
      />



      {/* ══ ÉTIQUETTES AU-DESSUS DES PORTES (mur du fond) ══ */}
      {/* Au-dessus porte Salle 1 */}
      <Box args={[2.1, 0.7, 0.08]} position={[-9, 4.2, -D / 2 + 0.1]}>
        <meshStandardMaterial color="#0f1c2e" roughness={0.3} metalness={0.3} />
      </Box>
      <Text
        position={[-9, 4.22, -D / 2 + 0.18]}
        fontSize={0.2}
        color="#9dd0e8"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.9}
        textAlign="center"
      >
        {"↓  Salle 1  ·  ODD 11"}
      </Text>
      {/* Au-dessus porte Salle 2 */}
      <Box args={[2.1, 0.7, 0.08]} position={[9, 4.2, -D / 2 + 0.1]}>
        <meshStandardMaterial color="#0f1c2e" roughness={0.3} metalness={0.3} />
      </Box>
      <Text
        position={[9, 4.22, -D / 2 + 0.18]}
        fontSize={0.2}
        color="#a8d8b8"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.9}
        textAlign="center"
      >
        {"↓  Salle 2  ·  ODD 13"}
      </Text>
      {/* Au-dessus porte Salle 3 (mur gauche) */}
      <Box args={[0.08, 0.7, 2.1]} position={[-W / 2 + 0.1, 4.2, -8]}>
        <meshStandardMaterial color="#0f1c2e" roughness={0.3} metalness={0.3} />
      </Box>
      <Text
        position={[-W / 2 + 0.2, 4.22, -8]}
        fontSize={0.2}
        color="#9dd0e8"
        anchorX="center"
        anchorY="middle"
        maxWidth={1.9}
        textAlign="center"
        rotation={[0, Math.PI / 2, 0]}
      >
        {"↓  Salle 3  ·  ODD 6"}
      </Text>


      {/* ══ ÉCRAN D'ACCUEIL (mur du fond centre) */}
      <WelcomeScreen position={[0, 2.8, -D / 2 + 0.15]} />

      {/* ══ PORTES SALLES (fonctionnement identique) */}
      <RoomDoor
        position={[-9, 1.7, -D / 2 + 0.1]}
        label={"Salle 1\nVille Durable"}
        scene={SCENES.ROOM_CITY}
        color="#1a6b8a"
      />
      <RoomDoor
        position={[9, 1.7, -D / 2 + 0.1]}
        label={"Salle 2\nClimat"}
        scene={SCENES.ROOM_CLIMATE}
        color="#2e7d52"
      />
      <RoomDoor
        position={[-W / 2 + 0.1, 1.7, -8]}
        rotation={[0, Math.PI / 2, 0]}
        label={"Salle 3\nEau"}
        scene={SCENES.ROOM_WATER}
        color="#1a6b8a"
      />
      <RoomDoor
        position={[W / 2 - 0.1, 1.7, -8]}
        rotation={[0, -Math.PI / 2, 0]}
        label={"Salle 4\nQuiz"}
        scene={SCENES.ROOM_QUIZ}
        color="#c9993a"
      />

      {/* ══ PORTE DE SORTIE (fonctionnement identique) */}
      <HallExitDoor position={[0, 1.85, D / 2 - 0.1]} />

      {/* ══ SOCLES D'EXPOSITION (zone centrale) */}
      <ExhibitPedestal
        position={[-4, 0, 1]}
        color="#1a6b8a"
        label={"Eau"}
      />
      <ExhibitPedestal
        position={[4, 0, 1]}
        color="#2e7d52"
        label={"Nature"}
      />
      <ExhibitPedestal
        position={[0, 0, 4]}
        color="#c9993a"
        label={"Énergie"}
      />

      {/* ══ BANCS ══════════════════════════ */}
      <Bench position={[-5.5, 0, 6]} rotation={[0, 0, 0]} />
      <Bench position={[5.5, 0, 6]} rotation={[0, 0, 0]} />
      <Bench position={[-5.5, 0, -3]} rotation={[0, 0, 0]} />
      <Bench position={[5.5, 0, -3]} rotation={[0, 0, 0]} />

    </group>
  );
}