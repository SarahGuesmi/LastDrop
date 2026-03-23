import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box, Html } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";

/* ── Marble tile floor ── */
function MarbleFloor({ W, D }) {
  const tiles = [];
  const tileSize = 2;
  for (let x = -Math.floor(W / tileSize / 2); x < Math.ceil(W / tileSize / 2); x++) {
    for (let z = -Math.floor(D / tileSize / 2); z < Math.ceil(D / tileSize / 2); z++) {
      const isLight = (x + z) % 2 === 0;
      tiles.push(
        <mesh key={`${x}-${z}`} rotation={[-Math.PI / 2, 0, 0]}
          position={[x * tileSize + tileSize / 2, 0.01, z * tileSize + tileSize / 2]} receiveShadow>
          <planeGeometry args={[tileSize - 0.04, tileSize - 0.04]} />
          <meshStandardMaterial color={isLight ? "#f0ece4" : "#ddd8ce"} roughness={0.15} metalness={0.05} />
        </mesh>
      );
    }
  }
  return <>{tiles}</>;
}

/* ── Ceiling light panel ── */
function CeilingLight({ position }) {
  return (
    <group position={position}>
      <Box args={[2.5, 0.06, 1.2]}>
        <meshStandardMaterial color="#fffde8" emissive="#fffde8" emissiveIntensity={1.2} roughness={1} />
      </Box>
      <pointLight color="#fff8e8" intensity={2.5} distance={10} position={[0, -0.5, 0]} castShadow />
    </group>
  );
}

/* ── Decorative column ── */
function Column({ position }) {
  return (
    <group position={position}>
      {/* Base */}
      <Box args={[0.55, 0.18, 0.55]} position={[0, 0.09, 0]}>
        <meshStandardMaterial color="#e0dbd0" roughness={0.4} metalness={0.1} />
      </Box>
      {/* Shaft */}
      <mesh position={[0, 1.8, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.2, 3.4, 12]} />
        <meshStandardMaterial color="#ece8e0" roughness={0.35} metalness={0.05} />
      </mesh>
      {/* Capital */}
      <Box args={[0.5, 0.18, 0.5]} position={[0, 3.59, 0]}>
        <meshStandardMaterial color="#e0dbd0" roughness={0.4} metalness={0.1} />
      </Box>
    </group>
  );
}

/* ── Room door portal ── */
function RoomDoor({ position, rotation = [0, 0, 0], color, label, odd, scene, description, icon }) {
  const [hovered, setHovered] = useState(false);
  const { changeScene, visited } = useMuseum();
  const glowRef = useRef();

  useFrame(() => {
    if (glowRef.current) {
      glowRef.current.intensity = hovered
        ? 2.5 + Math.sin(Date.now() * 0.006) * 0.5
        : 0.6;
    }
  });

  const isVisited = visited.has(scene);

  return (
    <group position={position} rotation={rotation}
      onClick={() => changeScene(scene)}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}>

      {/* Door frame */}
      <Box args={[3.2, 4.2, 0.18]} position={[0, 2.1, 0]}>
        <meshStandardMaterial color="#d8d0c4" roughness={0.4} metalness={0.1} />
      </Box>
      {/* Door opening — dark interior glimpse */}
      <Box args={[2.6, 3.6, 0.1]} position={[0, 2.0, 0.05]}>
        <meshStandardMaterial color={hovered ? `${color}44` : "#1a1a2a"} roughness={0.5} />
      </Box>
      {/* Colored accent arch above door */}
      <Box args={[3.2, 0.22, 0.2]} position={[0, 4.31, 0]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={hovered ? 1.8 : 0.7} />
      </Box>
      {/* Door handle */}
      <mesh position={[0.9, 1.9, 0.12]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#c8a84a" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Glow inside */}
      <pointLight ref={glowRef} position={[0, 2, -0.5]} color={color} intensity={0.6} distance={5} />

      {/* ODD label above */}
      <Text position={[0, 5.0, 0.12]} fontSize={0.2} color={color} anchorX="center" letterSpacing={0.1}>
        {odd}
      </Text>
      <Text position={[0, 4.65, 0.12]} fontSize={0.26} color="#222" anchorX="center" fontWeight={700} maxWidth={3.5} textAlign="center">
        {label}
      </Text>

      {/* Icon */}
      <Text position={[0, 2.0, 0.12]} fontSize={0.9} anchorX="center">{icon}</Text>

      {/* Description */}
      <Text position={[0, 0.9, 0.12]} fontSize={0.15} color="#555" anchorX="center" maxWidth={3} textAlign="center">
        {description}
      </Text>

      {isVisited && (
        <Text position={[0, 0.3, 0.12]} fontSize={0.16} color={color} anchorX="center">✓ Visitée</Text>
      )}
      {hovered && (
        <Text position={[0, -0.2, 0.12]} fontSize={0.16} color="#333" anchorX="center">Entrer →</Text>
      )}
    </group>
  );
}

/* ── Situation Actuelle wall card ── */
function SituationCard({ position }) {
  return (
    <group position={position}>
      {/* Card backing panel */}
      <Box args={[7.5, 4.5, 0.12]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#0a1628" roughness={0.5} metalness={0.2} />
      </Box>
      {/* Accent border */}
      <Box args={[7.7, 4.7, 0.08]} position={[0, 0, -0.03]}>
        <meshStandardMaterial color="#0099cc" emissive="#0099cc" emissiveIntensity={0.3} roughness={0.4} />
      </Box>
      {/* Glow light */}
      <pointLight position={[0, 0, 1]} color="#0099cc" intensity={1.5} distance={6} />

      {/* HTML content */}
      <Html position={[0, 0, 0.1]} center transform occlude distanceFactor={5}>
        <div style={{
          width: 380, fontFamily: 'Inter, sans-serif',
          color: 'white', padding: '1.4rem',
        }}>
          <div style={{ fontSize: '0.6rem', color: '#0099cc', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: 12, fontWeight: 700 }}>
            ⚠ Situation Actuelle
          </div>
          <div style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', marginBottom: 14, lineHeight: 1.4 }}>
            La crise de l'eau en chiffres
          </div>
          {[
            { val: "2,2 Mrd", label: "de personnes sans eau potable aujourd'hui", color: "#ff4444" },
            { val: "+55%", label: "d'augmentation de la demande en eau d'ici 2050", color: "#ff8844" },
            { val: "40%", label: "de la population mondiale en stress hydrique", color: "#ffaa44" },
            { val: "1 enfant", label: "meurt toutes les 2 minutes par manque d'eau", color: "#ff4444" },
            { val: "70%", label: "de l'eau douce utilisée par l'agriculture", color: "#44aaff" },
          ].map(s => (
            <div key={s.label} style={{
              display: 'flex', gap: 12, padding: '8px 0',
              borderBottom: '1px solid rgba(255,255,255,0.08)', alignItems: 'center',
            }}>
              <span style={{ fontWeight: 800, color: s.color, minWidth: 70, fontSize: '1rem' }}>{s.val}</span>
              <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.4 }}>{s.label}</span>
            </div>
          ))}
          <div style={{ marginTop: 14, padding: '10px 12px', background: 'rgba(0,153,204,0.15)', borderRadius: 8, fontSize: '0.78rem', color: '#88ddff', lineHeight: 1.5, borderLeft: '3px solid #0099cc' }}>
            💡 Chaque salle du musée propose des solutions concrètes à cette crise.
          </div>
        </div>
      </Html>
    </group>
  );
}

/* ── Decorative wall art panel ── */
function WallArt({ position, rotation, color, text, icon }) {
  return (
    <group position={position} rotation={rotation}>
      <Box args={[2.2, 3.0, 0.08]}>
        <meshStandardMaterial color="#f5f0e8" roughness={0.6} />
      </Box>
      <Box args={[2.2, 0.1, 0.1]} position={[0, 1.55, 0]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </Box>
      <Text position={[0, 0.5, 0.05]} fontSize={0.9} anchorX="center">{icon}</Text>
      <Text position={[0, -0.6, 0.05]} fontSize={0.18} color={color} anchorX="center" fontWeight={700} maxWidth={2} textAlign="center">
        {text}
      </Text>
    </group>
  );
}

/* ── Bench ── */
function Bench({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <Box args={[2.2, 0.1, 0.55]} position={[0, 0.45, 0]} castShadow>
        <meshStandardMaterial color="#8b6914" roughness={0.6} metalness={0.1} />
      </Box>
      {[-0.8, 0.8].map((x, i) => (
        <Box key={i} args={[0.1, 0.45, 0.55]} position={[x, 0.22, 0]} castShadow>
          <meshStandardMaterial color="#6a5010" roughness={0.7} />
        </Box>
      ))}
    </group>
  );
}

/* ── Hall exit door — curtain-wall glass, 3×2 panes, leads back outside ── */
function HallExitDoor({ position }) {
  const [hovered, setHovered] = useState(false);
  const { changeScene } = useMuseum();

  const glassColor = hovered ? "#b8ccd8" : "#8aaabb";
  const frameColor = "#1a1a1a";

  return (
    <group
      position={position}
      onClick={() => changeScene(SCENES.HALL)}
      onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      {/* Outer frame border */}
      <Box args={[5.4, 4.4, 0.1]} position={[0, 2.2, 0]}>
        <meshStandardMaterial color={frameColor} roughness={0.2} metalness={0.9} />
      </Box>

      {/* 3 columns × 2 rows = 6 glass panes */}
      {[-1.7, 0, 1.7].map((x, col) =>
        [3.3, 1.1].map((y, row) => (
          <Box key={`${col}-${row}`} args={[1.55, 1.9, 0.07]} position={[x, y, -0.02]}>
            <meshStandardMaterial
              color={glassColor}
              transparent
              opacity={0.55}
              roughness={0.05}
              metalness={0.6}
            />
          </Box>
        ))
      )}

      {/* Vertical mullions (2 inner) */}
      {[-0.875, 0.875].map((x, i) => (
        <Box key={i} args={[0.07, 4.4, 0.12]} position={[x, 2.2, -0.01]}>
          <meshStandardMaterial color={frameColor} roughness={0.2} metalness={0.9} />
        </Box>
      ))}

      {/* Horizontal mid-rail */}
      <Box args={[5.4, 0.07, 0.12]} position={[0, 2.2, -0.01]}>
        <meshStandardMaterial color={frameColor} roughness={0.2} metalness={0.9} />
      </Box>

      {/* Floor threshold */}
      <Box args={[5.4, 0.06, 0.2]} position={[0, 0.03, -0.05]}>
        <meshStandardMaterial color="#555" roughness={0.3} metalness={0.8} />
      </Box>

      {hovered && (
        <>
          <Text position={[0, 0.5, -0.12]} fontSize={0.18} color="#003366" anchorX="center">
            ← Sortir du musée
          </Text>
          <pointLight position={[0, 2.2, -0.8]} color="#88ccff" intensity={2} distance={5} />
        </>
      )}
    </group>
  );
}

export default function HallInterior() {
  const { changeScene } = useMuseum();
  const W = 30, H = 6, D = 28;

  const DOORS = [
    {
      scene: SCENES.ROOM_CITY,
      label: "VILLE DURABLE",
      odd: "ODD 11",
      color: "#007744",
      icon: "🏙️",
      description: "Smart city & mobilité",
      position: [-10, 0, -13],
      rotation: [0, 0, 0],
    },
    {
      scene: SCENES.ROOM_CLIMATE,
      label: "SÉCHERESSE",
      odd: "ODD 13",
      color: "#cc4400",
      icon: "🌡️",
      description: "Lutte climatique",
      position: [0, 0, -13],
      rotation: [0, 0, 0],
    },
    {
      scene: SCENES.ROOM_WATER,
      label: "L'EAU INVISIBLE",
      odd: "ODD 6",
      color: "#0099cc",
      icon: "💧",
      description: "Cycle & filtration",
      position: [10, 0, -13],
      rotation: [0, 0, 0],
    },
    {
      scene: SCENES.ROOM_QUIZ,
      label: "QUE FERIEZ-VOUS ?",
      odd: "QUIZ",
      color: "#8844cc",
      icon: "❓",
      description: "Vos choix comptent",
      position: [14.8, 0, -4],
      rotation: [0, -Math.PI / 2, 0],
    },
  ];

  return (
    <group>
      <color attach="background" args={["#e8e4dc"]} />

      {/* ── LIGHTING ── */}
      <ambientLight intensity={1.2} color="#fff8f0" />
      <directionalLight position={[0, 8, 5]} intensity={1.5} castShadow color="#fff5e8"
        shadow-mapSize={[2048, 2048]} shadow-camera-left={-20} shadow-camera-right={20}
        shadow-camera-top={20} shadow-camera-bottom={-20} />

      {/* Ceiling lights */}
      {[[-8, H - 0.03, -4], [0, H - 0.03, -4], [8, H - 0.03, -4],
        [-8, H - 0.03, -10], [0, H - 0.03, -10], [8, H - 0.03, -10]].map((p, i) => (
        <CeilingLight key={i} position={p} />
      ))}

      {/* ── FLOOR — marble tiles ── */}
      <MarbleFloor W={W} D={D} />
      {/* Base floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color="#e8e4dc" roughness={0.3} />
      </mesh>

      {/* ── CEILING ── */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, H, 0]}>
        <planeGeometry args={[W, D]} />
        <meshStandardMaterial color="#f8f6f2" roughness={0.9} />
      </mesh>
      {/* Ceiling coving */}
      <Box args={[W, 0.3, 0.3]} position={[0, H - 0.15, -D / 2 + 0.15]}>
        <meshStandardMaterial color="#ece8e0" roughness={0.5} />
      </Box>
      <Box args={[W, 0.3, 0.3]} position={[0, H - 0.15, D / 2 - 0.15]}>
        <meshStandardMaterial color="#ece8e0" roughness={0.5} />
      </Box>

      {/* ── WALLS ── */}
      {/* Back wall */}
      <mesh position={[0, H / 2, -D / 2]} receiveShadow>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color="#f0ece4" roughness={0.7} />
      </mesh>
      {/* Front wall (with entrance opening) */}
      <mesh rotation={[0, Math.PI, 0]} position={[0, H / 2, D / 2]}>
        <planeGeometry args={[W, H]} />
        <meshStandardMaterial color="#f0ece4" roughness={0.7} />
      </mesh>
      {/* Left wall */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-W / 2, H / 2, 0]} receiveShadow>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial color="#ece8e0" roughness={0.7} />
      </mesh>
      {/* Right wall */}
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[W / 2, H / 2, 0]} receiveShadow>
        <planeGeometry args={[D, H]} />
        <meshStandardMaterial color="#ece8e0" roughness={0.7} />
      </mesh>

      {/* ── WAINSCOTING (dado rail) ── */}
      {[
        { pos: [0, 1.1, -D / 2 + 0.02], rot: [0, 0, 0],           size: [W, 0.08, 0.06] },
        { pos: [0, 1.1,  D / 2 - 0.02], rot: [0, Math.PI, 0],     size: [W, 0.08, 0.06] },
        { pos: [-W / 2 + 0.02, 1.1, 0], rot: [0, Math.PI / 2, 0], size: [D, 0.08, 0.06] },
        { pos: [ W / 2 - 0.02, 1.1, 0], rot: [0, -Math.PI / 2, 0],size: [D, 0.08, 0.06] },
      ].map((r, i) => (
        <Box key={i} args={r.size} position={r.pos} rotation={r.rot}>
          <meshStandardMaterial color="#c8c0b0" roughness={0.3} metalness={0.1} />
        </Box>
      ))}

      {/* ── COLUMNS ── */}
      {[
        [-8, 0, -2], [8, 0, -2],
        [-8, 0, -10], [8, 0, -10],
      ].map((pos, i) => (
        <Column key={i} position={pos} />
      ))}

      {/* ── SITUATION ACTUELLE CARD — center back wall ── */}
      <SituationCard position={[0, 3.2, -D / 2 + 0.15]} />

      {/* ── WALL ART PANELS ── */}
      <WallArt position={[-13.8, 3.2, -8]} rotation={[0, Math.PI / 2, 0]} color="#0099cc" icon="💧" text="EAU PROPRE" />
      <WallArt position={[ 13.8, 3.2, -8]} rotation={[0, -Math.PI / 2, 0]} color="#007744" icon="🌱" text="DURABILITÉ" />
      <WallArt position={[-13.8, 3.2, 0]} rotation={[0, Math.PI / 2, 0]} color="#cc4400" icon="🌡️" text="CLIMAT" />
      <WallArt position={[ 13.8, 3.2, 0]} rotation={[0, -Math.PI / 2, 0]} color="#8844cc" icon="🏙️" text="VILLE" />

      {/* ── BENCHES ── */}
      <Bench position={[-5, 0, 2]} />
      <Bench position={[ 5, 0, 2]} />
      <Bench position={[0, 0, -6]} rotation={[0, Math.PI / 2, 0]} />

      {/* ── ROOM DOORS ── */}
      {DOORS.map(d => (
        <RoomDoor key={d.scene} {...d} />
      ))}

      {/* ── MUSEUM NAME BANNER ── */}
      <Text position={[0, 5.5, -D / 2 + 0.2]} fontSize={0.55} color="#003366" anchorX="center"
        letterSpacing={0.2} fontWeight={900}>
        LAST DROP
      </Text>
      <Text position={[0, 4.85, -D / 2 + 0.2]} fontSize={0.16} color="#888" anchorX="center" letterSpacing={0.2}>
        MUSÉE ÉCOTECHNOLOGIQUE
      </Text>

      {/* ── ENTRANCE ARCH (front) ── */}
      {/* Left pillar */}
      <Box args={[1.5, H, 0.5]} position={[-3.5, H / 2, D / 2 - 0.25]} castShadow>
        <meshStandardMaterial color="#e8e4dc" roughness={0.5} />
      </Box>
      {/* Right pillar */}
      <Box args={[1.5, H, 0.5]} position={[3.5, H / 2, D / 2 - 0.25]} castShadow>
        <meshStandardMaterial color="#e8e4dc" roughness={0.5} />
      </Box>
      {/* Arch top */}
      <Box args={[9, 1.2, 0.5]} position={[0, H - 0.6, D / 2 - 0.25]} castShadow>
        <meshStandardMaterial color="#e8e4dc" roughness={0.5} />
      </Box>

      {/* ── EXIT DOOR — front wall, visible from lobby ── */}
      <HallExitDoor position={[0, 0, D / 2 - 0.1]} />

      {/* ── FLOOR DIRECTION ARROWS ── */}
      {[
        { pos: [-10, 0.02, -6], label: "ODD 6 💧", color: "#0099cc" },
        { pos: [0,   0.02, -6], label: "ODD 11 🏙️", color: "#007744" },
        { pos: [10,  0.02, -6], label: "ODD 13 🌡️", color: "#cc4400" },
      ].map((a, i) => (
        <group key={i} position={a.pos} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh>
            <planeGeometry args={[3.5, 0.5]} />
            <meshStandardMaterial color={`${a.color}33`} roughness={0.5} />
          </mesh>
          <Text position={[0, 0, 0.01]} fontSize={0.22} color={a.color} anchorX="center" rotation={[0, 0, 0]}>
            {a.label}
          </Text>
        </group>
      ))}
    </group>
  );
}
