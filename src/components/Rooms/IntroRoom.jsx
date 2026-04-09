import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box, Html } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";
import RoomShell from "../RoomShell";

/* ── Giant degraded world backdrop ── */
function DegradedWorld() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.children.forEach((c, i) => {
        c.position.y = Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.05;
      });
    }
  });

  return (
    <group ref={ref} position={[0, 2.2, -9]}>
      {/* Sky — orange/red apocalyptic */}
      <mesh>
        <planeGeometry args={[20, 6]} />
        <meshStandardMaterial color="#8b3a0a" roughness={1} />
      </mesh>
      {/* Smoke clouds */}
      {[[-4, 1, 0.1], [0, 1.5, 0.1], [4, 0.8, 0.1], [-2, 2, 0.1], [3, 1.8, 0.1]].map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.6 + i * 0.2, 8, 8]} />
          <meshStandardMaterial color="#333333" transparent opacity={0.6} roughness={1} />
        </mesh>
      ))}
      {/* Dead city silhouette */}
      {[
        [-7, -0.5, 0.2, 1.2, 3],
        [-5, -0.5, 0.2, 0.9, 2.2],
        [-3, -0.5, 0.2, 1.4, 4],
        [-1, -0.5, 0.2, 1.0, 2.8],
        [1,  -0.5, 0.2, 1.3, 3.5],
        [3,  -0.5, 0.2, 0.8, 2],
        [5,  -0.5, 0.2, 1.5, 4.2],
        [7,  -0.5, 0.2, 1.0, 2.5],
      ].map(([x, y, z, w, h], i) => (
        <mesh key={i} position={[x, y + h / 2 - 1.5, z]}>
          <boxGeometry args={[w, h, 0.1]} />
          <meshStandardMaterial color="#1a0a00" roughness={1} />
        </mesh>
      ))}
      {/* Cracked ground */}
      <mesh position={[0, -2.5, 0.3]}>
        <planeGeometry args={[20, 1.5]} />
        <meshStandardMaterial color="#5a3a1a" roughness={1} />
      </mesh>
    </group>
  );
}

/* ── Silhouette visitors ── */
function Silhouette({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[0.3, 0.8, 0.15]} />
        <meshStandardMaterial color="#111111" roughness={1} />
      </mesh>
      <mesh position={[0, 1.45, 0]}>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial color="#111111" roughness={1} />
      </mesh>
    </group>
  );
}

export default function IntroRoom() {
  const { changeScene } = useMuseum();
  const [started, setStarted] = useState(false);

  return (
    <RoomShell size={[22, 6, 22]} floorDark ceilDark>
      {/* Dark dramatic lighting */}
      <ambientLight intensity={0.15} color="#ff6633" />
      <pointLight position={[0, 5, -5]} intensity={2} color="#ff4400" castShadow />
      <pointLight position={[-5, 3, 2]} intensity={0.5} color="#ff8844" />
      <pointLight position={[5, 3, 2]} intensity={0.5} color="#ff8844" />
      <spotLight position={[0, 5.5, 3]} angle={0.5} penumbra={0.5} intensity={1.5} color="#ffffff" castShadow />

      {/* ── GIANT SCREEN — Monde Dégradé 2050 ── */}
      {/* Screen frame */}
      <Box args={[20.5, 6.5, 0.15]} position={[0, 3, -10.5]}>
        <meshStandardMaterial color="#111111" roughness={0.5} metalness={0.8} />
      </Box>
      <DegradedWorld />

      {/* "MONDE DÉGRADÉ 2050" title on screen */}
      <Text
        position={[0, 3.5, -9.8]}
        fontSize={0.9}
        color="#ff4400"
        anchorX="center"
        fontWeight={900}
        letterSpacing={0.05}
      >
        MONDE DÉGRADÉ 2050
      </Text>
      <Text
        position={[0, 2.6, -9.8]}
        fontSize={0.28}
        color="#ffaa66"
        anchorX="center"
        maxWidth={14}
        textAlign="center"
      >
        Sans action, 5 milliards de personnes manqueront d'eau potable
      </Text>

      {/* Screen glow */}
      <pointLight position={[0, 3, -9]} color="#ff4400" intensity={1.5} distance={8} />

      {/* ── SILHOUETTE VISITORS ── */}
      {[[-3.5, 0, 2], [-1.5, 0, 1.5], [0.5, 0, 2.2], [2.5, 0, 1.8], [4, 0, 2.5]].map((p, i) => (
        <Silhouette key={i} position={p} />
      ))}

      {/* ── FLOOR — dark polished ── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[22, 22]} />
        <meshStandardMaterial color="#0d0d0d" roughness={0.2} metalness={0.3} />
      </mesh>
      {/* Floor reflection glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -4]}>
        <planeGeometry args={[18, 8]} />
        <meshStandardMaterial color="#ff3300" transparent opacity={0.04} roughness={0} />
      </mesh>

      {/* ── SIDE PANELS ── */}
      <Html position={[-9, 3, -5]} rotation={[0, Math.PI / 2, 0]} transform occlude>
        <div style={{
          width: 260, background: 'rgba(10,5,0,0.9)',
          border: '1px solid rgba(255,100,0,0.4)', borderRadius: 12,
          padding: '1.2rem', color: 'white', fontFamily: 'Inter, sans-serif',
        }}>
          <div style={{ fontSize: '0.6rem', color: '#ff6633', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 10 }}>
            Situation actuelle
          </div>
          {[
            { val: "2,2 Mrd", label: "sans eau potable aujourd'hui", color: "#ff4444" },
            { val: "+55%", label: "demande en eau d'ici 2050", color: "#ff8844" },
            { val: "40%", label: "de la population en stress hydrique", color: "#ffaa44" },
            { val: "1 enfant", label: "meurt toutes les 2 min", color: "#ff4444" },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', gap: 10, padding: '7px 0', borderBottom: '1px solid rgba(255,100,0,0.15)' }}>
              <span style={{ fontWeight: 800, color: s.color, minWidth: 55, fontSize: '0.9rem' }}>{s.val}</span>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4 }}>{s.label}</span>
            </div>
          ))}
        </div>
      </Html>

    </RoomShell>
  );
}
