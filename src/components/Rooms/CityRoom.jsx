import { useState, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box, Html, Cylinder, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";
import RoomShell from "../RoomShell";

/* ── Animated electric car ── */
function ElectricCar({ path }) {
  const ref = useRef();
  const t = useRef(0);
  useFrame((_, dt) => {
    t.current = (t.current + dt * 0.15) % 1;
    const idx = Math.floor(t.current * (path.length - 1));
    const next = Math.min(idx + 1, path.length - 1);
    const frac = (t.current * (path.length - 1)) - idx;
    const pos = new THREE.Vector3().lerpVectors(
      new THREE.Vector3(...path[idx]),
      new THREE.Vector3(...path[next]),
      frac
    );
    if (ref.current) {
      ref.current.position.copy(pos);
      const dir = new THREE.Vector3().subVectors(
        new THREE.Vector3(...path[next]),
        new THREE.Vector3(...path[idx])
      );
      if (dir.length() > 0.001) {
        ref.current.rotation.y = Math.atan2(dir.x, dir.z);
      }
    }
  });

  return (
    <group ref={ref}>
      {/* Body */}
      <Box args={[0.5, 0.2, 0.28]} position={[0, 0.14, 0]}>
        <meshStandardMaterial color="#2563eb" roughness={0.2} metalness={0.7} />
      </Box>
      {/* Cabin */}
      <Box args={[0.28, 0.15, 0.24]} position={[0, 0.28, 0]}>
        <meshStandardMaterial color="#93c5fd" transparent opacity={0.7} roughness={0} metalness={0.5} />
      </Box>
      {/* Wheels */}
      {[[-0.18, 0.06, 0.15], [0.18, 0.06, 0.15], [-0.18, 0.06, -0.15], [0.18, 0.06, -0.15]].map((p, i) => (
        <mesh key={i} position={p} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.05, 8]} />
          <meshStandardMaterial color="#111" roughness={0.9} />
        </mesh>
      ))}
      <pointLight color="#00aaff" intensity={0.8} distance={1.5} position={[0.28, 0.1, 0]} />
    </group>
  );
}

/* ── Smart building ── */
function SmartBuilding({ position, width, height, depth, color, label, hasGreen = false, hasSolar = false, onClick }) {
  const [hov, setHov] = useState(false);
  const windowRef = useRef();
  useFrame((state) => {
    if (windowRef.current) {
      windowRef.current.children.forEach((w, i) => {
        w.material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 2 + i) * 0.15;
      });
    }
  });

  return (
    <group
      position={position}
      onClick={onClick}
      onPointerOver={() => { setHov(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHov(false); document.body.style.cursor = 'auto'; }}
    >
      {/* Main body */}
      <Box args={[width, height, depth]} position={[0, height / 2, 0]} castShadow>
        <meshStandardMaterial color={hov ? "#e8f4ff" : color} roughness={0.3} metalness={0.4} />
      </Box>
      {/* Windows */}
      <group ref={windowRef}>
        {Array.from({ length: Math.floor(height / 0.5) }).map((_, row) =>
          Array.from({ length: Math.floor(width / 0.4) }).map((_, col) => (
            <mesh key={`${row}-${col}`} position={[
              -width / 2 + 0.3 + col * 0.4,
              0.4 + row * 0.5,
              depth / 2 + 0.01
            ]}>
              <planeGeometry args={[0.2, 0.25]} />
              <meshStandardMaterial color="#ffffaa" emissive="#ffff44" emissiveIntensity={0.3} />
            </mesh>
          ))
        )}
      </group>
      {/* Rooftop green */}
      {hasGreen && (
        <Box args={[width * 0.8, 0.08, depth * 0.8]} position={[0, height + 0.04, 0]}>
          <meshStandardMaterial color="#2d7a2d" roughness={0.9} />
        </Box>
      )}
      {/* Solar panels */}
      {hasSolar && (
        <Box args={[width * 0.7, 0.05, depth * 0.6]} position={[0, height + 0.03, 0]} rotation={[0.2, 0, 0]}>
          <meshStandardMaterial color="#1a3a6a" roughness={0.2} metalness={0.8} emissive="#001133" emissiveIntensity={0.3} />
        </Box>
      )}
      {label && (
        <Text position={[0, height + 0.4, depth / 2 + 0.1]} fontSize={0.18} color="#003366" anchorX="center" maxWidth={2}>
          {label}
        </Text>
      )}
      {hov && <pointLight color="#0088ff" intensity={1} distance={3} position={[0, height / 2, 0]} />}
    </group>
  );
}

/* ── IoT sensor node ── */
function IoTNode({ position, color = "#00aaff" }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) ref.current.scale.setScalar(0.8 + Math.sin(state.clock.elapsedTime * 3) * 0.2);
  });
  return (
    <group position={position}>
      <mesh>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 6]} />
        <meshStandardMaterial color="#888" roughness={0.5} metalness={0.8} />
      </mesh>
      <mesh ref={ref} position={[0, 0.25, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1} />
      </mesh>
      <pointLight position={[0, 0.25, 0]} color={color} intensity={0.5} distance={1.5} />
    </group>
  );
}

/* ── Green park ── */
function Park({ position }) {
  return (
    <group position={position}>
      <Box args={[2.5, 0.06, 2.5]} position={[0, 0.03, 0]}>
        <meshStandardMaterial color="#2d7a2d" roughness={0.9} />
      </Box>
      {[[-0.7, 0, -0.5], [0.5, 0, 0.3], [-0.2, 0, 0.7]].map((p, i) => (
        <group key={i} position={p}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 0.7, 6]} />
            <meshStandardMaterial color="#5a3a1a" roughness={1} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <sphereGeometry args={[0.3, 8, 8]} />
            <meshStandardMaterial color="#3a8a3a" roughness={0.9} />
          </mesh>
        </group>
      ))}
      <Text position={[0, 0.2, 1.3]} fontSize={0.18} color="#1a5a1a" anchorX="center">ESPACE VERT</Text>
    </group>
  );
}

const CAR_PATH = [
  [-7, 0.08, 3], [-4, 0.08, 3], [0, 0.08, 3], [4, 0.08, 3], [7, 0.08, 3],
  [7, 0.08, 0], [7, 0.08, -3], [4, 0.08, -3], [0, 0.08, -3], [-4, 0.08, -3],
  [-7, 0.08, -3], [-7, 0.08, 0], [-7, 0.08, 3],
];

const BUILDINGS = [
  { pos: [-6, 0, -5], w: 2.2, h: 3.5, d: 1.8, color: "#b0c4de", label: "BÂTIMENT\nINTELLIGENT", hasSolar: true },
  { pos: [-2.5, 0, -5.5], w: 1.8, h: 5, d: 1.6, color: "#c8d8e8", label: null, hasGreen: true },
  { pos: [1.5, 0, -5], w: 2.5, h: 4, d: 2, color: "#d0e0f0", label: null, hasSolar: true, hasGreen: true },
  { pos: [5.5, 0, -5], w: 2, h: 6, d: 1.8, color: "#b8cce0", label: null, hasGreen: true },
  { pos: [-6, 0, 5], w: 2, h: 2.5, d: 1.8, color: "#c0d4e8", label: null, hasSolar: true },
  { pos: [6, 0, 5], w: 2.2, h: 3, d: 1.8, color: "#b8d0e8", label: null, hasGreen: true },
];

export default function CityRoom() {
  const { changeScene, setActiveInteraction } = useMuseum();

  const INFO = {
    car:     { title: "Voiture Électrique", body: "Les véhicules électriques réduisent les émissions de CO₂ de 50 à 70% par rapport aux voitures thermiques. En 2030, 30% du parc automobile mondial sera électrique. Combinés aux énergies renouvelables, ils peuvent atteindre zéro émission nette." },
    smart:   { title: "Bâtiment Intelligent (IoT)", body: "Les capteurs IoT dans les bâtiments réduisent la consommation d'énergie de 20 à 30% et d'eau de 15 à 25%. Un bâtiment intelligent surveille en temps réel les fuites d'eau, optimise l'irrigation et alerte en cas de gaspillage." },
    green:   { title: "Espace Vert Urbain", body: "1 hectare de parc urbain absorbe 2 tonnes de CO₂/an et réduit la température locale de 2 à 4°C. Les parcs favorisent l'infiltration des eaux pluviales, réduisant les inondations de 30% et rechargeant les nappes phréatiques." },
    solar:   { title: "Panneaux Solaires", body: "Un toit solaire de 20m² produit 3 000 kWh/an, couvrant 80% des besoins d'un foyer. Le solaire est désormais l'énergie la moins chère de l'histoire. En 2023, il représente 5% de l'électricité mondiale." },
    water:   { title: "Gestion Intelligente de l'Eau", body: "Les villes intelligentes réduisent les pertes d'eau de 30 à 40% grâce aux capteurs de pression et aux algorithmes de détection de fuites. Singapour recycle 95% de ses eaux usées. Tokyo a réduit ses pertes de 3% grâce aux capteurs IoT." },
  };

  return (
    <RoomShell size={[22, 6, 22]}>
      <ambientLight intensity={0.7} color="#e8f4ff" />
      <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow color="#ffffff" />
      {[-7, 0, 7].map((x, i) => (
        <spotLight key={i} position={[x, 5.8, -4]} angle={0.4} penumbra={0.5} intensity={1.2} castShadow color="#f0f8ff" />
      ))}

      {/* ── WALL TITLE ── */}
      <Text position={[0, 5.5, -10.8]} fontSize={0.42} color="#003366" anchorX="center" letterSpacing={0.08} fontWeight={900}>
        ODD 11 — VILLE DURABLE
      </Text>
      <Text position={[0, 4.9, -10.8]} fontSize={0.2} color="#555555" anchorX="center" maxWidth={18} textAlign="center">
        Problème: Congestion, Pollution · Solution: Villes intelligentes, Capteurs IoT · Impact: Réduction CO₂, Durabilité
      </Text>

      {/* ── MAQUETTE BASE ── */}
      <Box args={[18, 0.12, 14]} position={[0, 0.06, -1]}>
        <meshStandardMaterial color="#c8c0b0" roughness={0.6} metalness={0.1} />
      </Box>

      {/* ── ROADS ── */}
      {/* Horizontal road */}
      <Box args={[18, 0.07, 0.9]} position={[0, 0.07, 3]}>
        <meshStandardMaterial color="#555555" roughness={0.9} />
      </Box>
      <Box args={[18, 0.07, 0.9]} position={[0, 0.07, -3]}>
        <meshStandardMaterial color="#555555" roughness={0.9} />
      </Box>
      {/* Vertical road */}
      <Box args={[0.9, 0.07, 14]} position={[0, 0.07, -1]}>
        <meshStandardMaterial color="#555555" roughness={0.9} />
      </Box>
      {/* Road markings */}
      {[-6, -3, 0, 3, 6].map((x, i) => (
        <Box key={i} args={[0.6, 0.08, 0.12]} position={[x, 0.08, 3]}>
          <meshStandardMaterial color="#ffff00" roughness={0.8} />
        </Box>
      ))}

      {/* ── BUILDINGS ── */}
      {BUILDINGS.map((b, i) => (
        <SmartBuilding
          key={i}
          position={b.pos}
          width={b.w} height={b.h} depth={b.d}
          color={b.color}
          label={b.label}
          hasGreen={b.hasGreen}
          hasSolar={b.hasSolar}
          onClick={() => setActiveInteraction(b.hasSolar ? INFO.solar : INFO.smart)}
        />
      ))}

      {/* ── PARK ── */}
      <Park position={[2.5, 0.07, 0]} />
      <Text position={[2.5, 0.3, 1.8]} fontSize={0.2} color="#1a5a1a" anchorX="center"
        onClick={() => setActiveInteraction(INFO.green)}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        🌳 Cliquer
      </Text>

      {/* ── ELECTRIC CAR ── */}
      <ElectricCar path={CAR_PATH} />
      {/* Car label */}
      <group
        position={[-5, 0.5, 3.5]}
        onClick={() => setActiveInteraction(INFO.car)}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <Box args={[2.8, 0.45, 0.08]}>
          <meshStandardMaterial color="#2563eb" roughness={0.3} />
        </Box>
        <Text position={[0, 0, 0.05]} fontSize={0.17} color="white" anchorX="center">VOITURE ÉLECTRIQUE</Text>
      </group>

      {/* ── IoT SENSORS ── */}
      {[[-3, 0, 1], [3, 0, -1], [-1, 0, -4], [5, 0, 1], [-5, 0, -2]].map((p, i) => (
        <IoTNode key={i} position={p} color={["#00aaff","#00ff88","#ffaa00","#ff44aa","#aa44ff"][i]} />
      ))}

      {/* ── WATER STATION ── */}
      <group
        position={[-3, 0, 5]}
        onClick={() => setActiveInteraction(INFO.water)}
        onPointerOver={() => document.body.style.cursor = 'pointer'}
        onPointerOut={() => document.body.style.cursor = 'auto'}
      >
        <Cylinder args={[0.5, 0.6, 1.2, 12]} position={[0, 0.6, 0]} castShadow>
          <meshStandardMaterial color="#0077aa" roughness={0.3} metalness={0.6} />
        </Cylinder>
        <Text position={[0, 1.5, 0]} fontSize={0.18} color="#0077aa" anchorX="center">STATION EAU</Text>
        <pointLight color="#00aaff" intensity={0.8} distance={2} position={[0, 0.6, 0]} />
      </group>

      {/* ── INFO PANEL ── */}
      <Html position={[10.8, 3, 0]} rotation={[0, -Math.PI / 2, 0]} transform occlude>
        <div style={{
          width: 260, background: 'white', border: '1px solid #e0e0e0',
          borderRadius: 12, padding: '1.2rem', fontFamily: 'Inter, sans-serif',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}>
          <div style={{ fontSize: '0.6rem', color: '#003366', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10, fontWeight: 700 }}>
            Impact des villes intelligentes
          </div>
          {[
            { icon: "🚗", label: "Voiture électrique", val: "−70% CO₂", color: "#2563eb" },
            { icon: "🏢", label: "Bâtiment IoT", val: "−25% eau", color: "#0077aa" },
            { icon: "🌳", label: "Espace vert", val: "−4°C local", color: "#2d7a2d" },
            { icon: "☀️", label: "Solaire", val: "80% énergie", color: "#cc8800" },
            { icon: "💧", label: "Station eau", val: "−40% pertes", color: "#0099cc" },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: '1px solid #f5f5f5' }}>
              <span style={{ fontSize: '1.1rem' }}>{s.icon}</span>
              <span style={{ fontSize: '0.75rem', color: '#555', flex: 1 }}>{s.label}</span>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: s.color }}>{s.val}</span>
            </div>
          ))}
          <div style={{ marginTop: 10, fontSize: '0.72rem', color: '#888', lineHeight: 1.5 }}>
            Cliquez sur les éléments de la maquette pour en savoir plus
          </div>
        </div>
      </Html>

    </RoomShell>
  );
}
