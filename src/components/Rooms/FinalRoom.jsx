import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box, Cylinder, Html, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";
import RoomShell from "../RoomShell";

/* ── Animated floating particle ── */
function Particle({ position, color, speed = 1 }) {
  const ref = useRef();
  const offset = useRef(Math.random() * Math.PI * 2);
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed + offset.current) * 0.3;
      ref.current.rotation.y += 0.02;
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[0.08, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} transparent opacity={0.7} />
    </mesh>
  );
}

/* ── Futuristic green building ── */
function GreenBuilding({ position, height, width, color, hasPanel = false, hasTrees = false }) {
  return (
    <group position={position}>
      {/* Main body */}
      <Box args={[width, height, width * 0.8]} position={[0, height / 2, 0]} castShadow>
        <meshStandardMaterial color={color} roughness={0.5} metalness={0.2} />
      </Box>
      {/* Glass windows */}
      {Array.from({ length: Math.floor(height / 0.6) }).map((_, i) => (
        <Box key={i} args={[width * 0.7, 0.25, 0.05]} position={[0, 0.4 + i * 0.6, width * 0.4 + 0.01]}>
          <meshStandardMaterial color="#88ddff" transparent opacity={0.6} roughness={0} metalness={0.5} emissive="#88ddff" emissiveIntensity={0.2} />
        </Box>
      ))}
      {/* Solar panels on roof */}
      {hasPanel && (
        <Box args={[width * 0.8, 0.06, width * 0.6]} position={[0, height + 0.03, 0]}>
          <meshStandardMaterial color="#1a3a6a" roughness={0.2} metalness={0.8} emissive="#0044aa" emissiveIntensity={0.3} />
        </Box>
      )}
      {/* Rooftop trees */}
      {hasTrees && [[-0.3, 0], [0.3, 0]].map(([x, z], i) => (
        <group key={i} position={[x, height + 0.1, z]}>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.04, 0.05, 0.3, 6]} />
            <meshStandardMaterial color="#5a3a1a" />
          </mesh>
          <mesh position={[0, 0.45, 0]}>
            <sphereGeometry args={[0.18, 8, 8]} />
            <meshStandardMaterial color="#2d8a2d" roughness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/* ── Wind turbine ── */
function WindTurbine({ position }) {
  const bladesRef = useRef();
  useFrame((_, dt) => {
    if (bladesRef.current) bladesRef.current.rotation.z += dt * 1.5;
  });
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.04, 0.06, 3, 8]} />
        <meshStandardMaterial color="#dddddd" roughness={0.4} metalness={0.5} />
      </mesh>
      <group ref={bladesRef} position={[0, 3.1, 0]}>
        {[0, 120, 240].map((deg, i) => (
          <mesh key={i} rotation={[0, 0, (deg * Math.PI) / 180]} position={[0, 0.4, 0]}>
            <boxGeometry args={[0.06, 0.8, 0.04]} />
            <meshStandardMaterial color="white" roughness={0.3} metalness={0.3} />
          </mesh>
        ))}
        <mesh>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color="#aaaaaa" metalness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

/* ── Electric car ── */
function ElectricCar({ position }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * 0.5) * 3;
    }
  });
  return (
    <group ref={ref} position={position}>
      <Box args={[0.7, 0.25, 0.35]} position={[0, 0.2, 0]}>
        <meshStandardMaterial color="#22c55e" roughness={0.3} metalness={0.4} />
      </Box>
      <Box args={[0.45, 0.2, 0.33]} position={[0, 0.38, 0]}>
        <meshStandardMaterial color="#22c55e" roughness={0.3} metalness={0.4} />
      </Box>
      {/* Wheels */}
      {[[-0.28, -0.14], [0.28, -0.14]].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.1, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 12]} />
          <meshStandardMaterial color="#222" roughness={0.9} />
        </mesh>
      ))}
      <pointLight color="#22c55e" intensity={0.8} distance={1.5} position={[0, 0.3, 0]} />
    </group>
  );
}

/* ── Futuristic city diorama ── */
function FuturisticCity({ position }) {
  return (
    <group position={position}>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 8]} />
        <meshStandardMaterial color="#2d5a2d" roughness={0.8} />
      </mesh>
      {/* Roads */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[14, 1.2]} />
        <meshStandardMaterial color="#444" roughness={0.9} />
      </mesh>

      {/* Buildings */}
      <GreenBuilding position={[-5, 0, -2.5]} height={3.5} width={1.2} color="#e8f4e8" hasPanel hasTrees />
      <GreenBuilding position={[-3, 0, -2.5]} height={2.2} width={1.0} color="#d4ead4" hasPanel />
      <GreenBuilding position={[-1, 0, -2.5]} height={4.5} width={1.3} color="#c8e8c8" hasPanel hasTrees />
      <GreenBuilding position={[ 1, 0, -2.5]} height={2.8} width={1.0} color="#e0f0e0" hasPanel />
      <GreenBuilding position={[ 3, 0, -2.5]} height={3.2} width={1.2} color="#d8ecd8" hasPanel hasTrees />
      <GreenBuilding position={[ 5, 0, -2.5]} height={2.0} width={0.9} color="#e4f2e4" hasPanel />

      {/* Wind turbines */}
      <WindTurbine position={[-6, 0, -1]} />
      <WindTurbine position={[ 6, 0, -1]} />

      {/* Electric car */}
      <ElectricCar position={[0, 0.12, 0.2]} />

      {/* Trees along road */}
      {[-4, -2, 0, 2, 4].map((x, i) => (
        <group key={i} position={[x, 0, 1.2]}>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 0.6, 6]} />
            <meshStandardMaterial color="#5a3a1a" />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <sphereGeometry args={[0.28, 8, 8]} />
            <meshStandardMaterial color="#3a8a3a" roughness={0.9} />
          </mesh>
        </group>
      ))}

      {/* Solar farm */}
      {[-5.5, -4.5, -3.5].map((x, i) => (
        <Box key={i} args={[0.7, 0.04, 0.5]} position={[x, 0.3, 2.5]} rotation={[-0.4, 0, 0]}>
          <meshStandardMaterial color="#1a3a6a" roughness={0.2} metalness={0.8} emissive="#0044aa" emissiveIntensity={0.4} />
        </Box>
      ))}

      {/* Water recycling tank */}
      <mesh position={[5, 0.5, 2.5]}>
        <cylinderGeometry args={[0.4, 0.4, 1, 16]} />
        <meshStandardMaterial color="#0099cc" transparent opacity={0.7} roughness={0} metalness={0.2} />
      </mesh>
      <Text position={[5, 1.3, 2.5]} fontSize={0.18} color="#0099cc" anchorX="center">💧</Text>

      {/* Floating particles */}
      {[
        [-4, 2, -1], [-2, 2.5, -2], [0, 3, -1.5], [2, 2.2, -2], [4, 2.8, -1],
        [-3, 1.8, 0], [3, 2.1, 0],
      ].map((pos, i) => (
        <Particle key={i} position={pos} color={["#22c55e", "#0099cc", "#f59e0b", "#8844cc"][i % 4]} speed={0.8 + i * 0.15} />
      ))}

      {/* Glow */}
      <pointLight color="#22c55e" intensity={2} distance={8} position={[0, 3, 0]} />
    </group>
  );
}

/* ── Handshake symbol ── */
function HandshakeSymbol({ position }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.2;
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2) * 0.1;
    }
  });
  return (
    <group ref={ref} position={position}>
      {/* Left hand */}
      <Box args={[0.5, 0.22, 0.18]} position={[-0.35, 0, 0]} rotation={[0, 0, 0.15]}>
        <meshStandardMaterial color="#f5c5a3" roughness={0.6} />
      </Box>
      {/* Right hand */}
      <Box args={[0.5, 0.22, 0.18]} position={[0.35, 0, 0]} rotation={[0, 0, -0.15]}>
        <meshStandardMaterial color="#c68642" roughness={0.6} />
      </Box>
      {/* Grip */}
      <Box args={[0.22, 0.22, 0.18]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#e8a87c" roughness={0.6} />
      </Box>
      <pointLight color="#f59e0b" intensity={2} distance={2} position={[0, 0.5, 0]} />
    </group>
  );
}

export default function FinalRoom() {
  const { metrics, changeScene, visited, avatar, quizScore } = useMuseum();
  const { waterLevel, pollutionLevel, sustainabilityScore } = metrics;

  const score = Math.round((waterLevel * 0.4) - (pollutionLevel * 0.3) + (sustainabilityScore * 0.3));
  const roomsVisited = [SCENES.ROOM_CITY, SCENES.ROOM_CLIMATE, SCENES.ROOM_WATER, SCENES.ROOM_QUIZ]
    .filter(s => visited.has(s)).length;

  const result = score > 35
    ? { rank: "PROTECTEUR DE L'EAU", color: "#007744", bg: "#e8f4e8", icon: "🌊",
        msg: "Vos choix ont préservé les ressources en eau pour les générations futures. Vous incarnez l'engagement citoyen responsable face à la pénurie mondiale." }
    : score > 10
    ? { rank: "CITOYEN EN TRANSITION", color: "#0077aa", bg: "#e8f0f8", icon: "⚖️",
        msg: "Vous comprenez les enjeux mais des efforts restent à faire. Chaque geste compte pour stabiliser nos réserves d'eau et lutter contre la sécheresse." }
    : { rank: "CONSOMMATEUR À RISQUE", color: "#cc2200", bg: "#fce8e8", icon: "⚠️",
        msg: "L'impact de vos actions a mis en péril les réserves d'eau. Il est urgent de repenser notre rapport à l'eau, au climat et à la ville." };

  return (
    <RoomShell size={[22, 6, 22]}>
      <ambientLight intensity={0.7} color="#e8f8e8" />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
      {[-6, 0, 6].map((x, i) => (
        <spotLight key={i} position={[x, 5.8, -2]} angle={0.4} penumbra={0.5} intensity={1.0} castShadow color="#e8ffe8" />
      ))}

      {/* ── WALL TITLE ── */}
      <Text position={[0, 5.5, -10.8]} fontSize={0.42} color="#007744" anchorX="center" letterSpacing={0.1} fontWeight={900}>
        LE FUTUR DÉPEND DE NOS ACTIONS
      </Text>
      <Text position={[0, 4.9, -10.8]} fontSize={0.2} color="#555" anchorX="center" maxWidth={18} textAlign="center">
        Ensemble, construisons un monde durable — LAST DROP
      </Text>

      {/* ── FUTURISTIC CITY DIORAMA ── */}
      <group position={[0, 0.05, -4]}>
        <FuturisticCity position={[0, 0, 0]} />
      </group>

      {/* ── HANDSHAKE SYMBOL ── */}
      <HandshakeSymbol position={[0, 3.8, -8]} />

      {/* ── RESULT CARD ── */}
      <Html position={[0, 2.2, -4]} center transform occlude distanceFactor={12}>
        <div style={{
          width: 460, background: result.bg,
          border: `2px solid ${result.color}`, borderRadius: 16,
          padding: '1.8rem', fontFamily: 'Inter, sans-serif',
          boxShadow: '0 8px 40px rgba(0,0,0,0.15)', textAlign: 'center',
        }}>
          <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', color: '#888', textTransform: 'uppercase', marginBottom: 8 }}>
            {avatar?.name ? `Bilan de ${avatar.name}` : 'Votre bilan'}
          </div>
          <div style={{ fontSize: '2.8rem', marginBottom: 8 }}>{result.icon}</div>
          <div style={{ fontSize: '1.3rem', fontWeight: 800, color: result.color, marginBottom: 12, fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.05em' }}>
            {result.rank}
          </div>
          <p style={{ fontSize: '0.88rem', color: '#444', lineHeight: 1.7, marginBottom: 18 }}>
            {result.msg}
          </p>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
            {[
              { label: "Eau préservée", val: `${waterLevel.toFixed(0)}%`, color: "#0077aa" },
              { label: "Pollution",     val: `${pollutionLevel.toFixed(0)}%`, color: "#cc4400" },
              { label: "Durabilité",    val: `${Math.max(0, sustainabilityScore)} pts`, color: "#007744" },
            ].map(s => (
              <div key={s.label} style={{ background: 'white', borderRadius: 10, padding: '8px 6px', border: '1px solid #e0e0e0' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: '0.6rem', color: '#888', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: '0.75rem', color: '#888', marginBottom: 16 }}>
            {roomsVisited}/4 salles visitées
          </div>

          {/* Commitment pledge */}
          <div style={{
            background: '#f0fff4', border: '1px solid #007744', borderRadius: 10,
            padding: '10px 14px', marginBottom: 16, fontSize: '0.82rem', color: '#007744', lineHeight: 1.6,
          }}>
            🤝 <strong>Je m'engage</strong> à réduire ma consommation d'eau, à choisir des transports durables et à agir pour un avenir meilleur.
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button onClick={() => changeScene(SCENES.ROOM_QUIZ)} style={{
              background: result.color, color: 'white', border: 'none',
              padding: '10px 22px', borderRadius: 8, cursor: 'pointer',
              fontFamily: 'Orbitron, sans-serif', fontSize: '0.72rem', letterSpacing: '0.1em',
            }}>
              RECOMMENCER LE QUIZ
            </button>
          </div>
        </div>
      </Html>

      {/* ── METRIC COLUMNS ── */}
      {[
        { label: "Eau",        val: waterLevel,                                    color: "#0077aa", pos: [-8, 0, 7] },
        { label: "Écologie",   val: 100 - pollutionLevel,                          color: "#007744", pos: [-5, 0, 7] },
        { label: "Durabilité", val: Math.min(100, Math.max(0, sustainabilityScore)), color: "#cc8800", pos: [-2, 0, 7] },
      ].map(m => (
        <group key={m.label} position={m.pos}>
          <Box args={[0.6, 3, 0.6]} position={[0, 1.5, 0]}>
            <meshStandardMaterial color="#e8e8e8" roughness={0.5} />
          </Box>
          <Box args={[0.6, Math.max(0.05, (m.val / 100) * 3), 0.6]} position={[0, (m.val / 100) * 1.5, 0]}>
            <meshStandardMaterial color={m.color} emissive={m.color} emissiveIntensity={0.3} roughness={0.3} />
          </Box>
          <Text position={[0, 3.3, 0]} fontSize={0.18} color={m.color} anchorX="center">
            {m.val.toFixed(0)}%
          </Text>
          <Text position={[0, -0.2, 0]} fontSize={0.14} color="#555" anchorX="center">
            {m.label}
          </Text>
          <pointLight position={[0, 1.5, 0]} color={m.color} intensity={0.5} distance={2.5} />
        </group>
      ))}

      {/* ── QUOTE ON WALL ── */}
      <Text position={[-7, 3, -10.8]} fontSize={0.18} color="#007744" anchorX="center" maxWidth={6} textAlign="center" fontStyle="italic">
        "La Terre ne nous appartient pas, nous l'empruntons à nos enfants."
      </Text>
      <Text position={[7, 3, -10.8]} fontSize={0.18} color="#0077aa" anchorX="center" maxWidth={6} textAlign="center" fontStyle="italic">
        "Chaque goutte d'eau économisée est un acte de résistance contre la pénurie."
      </Text>
    </RoomShell>
  );
}
