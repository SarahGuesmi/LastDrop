import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box, Cylinder, Sphere, Html } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";
import RoomShell from "../RoomShell";

/* ── Thermometer ── */
function Thermometer({ temp, position }) {
  const pct = Math.max(0, Math.min(1, (temp - 12) / 12));
  const fillH = 0.1 + pct * 2.8;
  const color = pct > 0.7 ? "#ff2200" : pct > 0.4 ? "#ff8800" : "#0099cc";

  return (
    <group position={position}>
      {/* Glass tube */}
      <Cylinder args={[0.12, 0.12, 3.2, 16]} position={[0, 1.6, 0]}>
        <meshStandardMaterial color="#dddddd" transparent opacity={0.4} roughness={0} metalness={0.3} />
      </Cylinder>
      {/* Mercury fill */}
      <Cylinder args={[0.09, 0.09, fillH, 16]} position={[0, fillH / 2, 0]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.2} />
      </Cylinder>
      {/* Bulb */}
      <Sphere args={[0.2, 16, 16]} position={[0, 0, 0]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} roughness={0.2} />
      </Sphere>
      {/* Tick marks */}
      {[0, 1, 2, 3].map(i => (
        <Box key={i} args={[0.25, 0.04, 0.04]} position={[0.18, 0.3 + i * 0.9, 0]}>
          <meshStandardMaterial color="#888" roughness={0.5} />
        </Box>
      ))}
      {/* Temperature label */}
      <Text position={[0.6, fillH + 0.2, 0]} fontSize={0.3} color={color} anchorX="left" fontWeight={700}>
        {temp.toFixed(1)}°C
      </Text>
      <pointLight position={[0, fillH / 2, 0]} color={color} intensity={1} distance={3} />
    </group>
  );
}

/* ── Polluted planet panel ── */
function PollutedPanel({ active }) {
  return (
    <group>
      {/* Frame */}
      <Box args={[8.5, 5.5, 0.15]} position={[0, 2.75, 0]}>
        <meshStandardMaterial color="#222222" roughness={0.5} metalness={0.6} />
      </Box>
      {/* Sky */}
      <Box args={[8, 4, 0.1]} position={[0, 3, 0.08]}>
        <meshStandardMaterial color="#8b3a0a" roughness={1} />
      </Box>
      {/* Dead tree */}
      <group position={[-2, 0.08, 0.1]}>
        <Box args={[0.2, 1.5, 0.1]} position={[0, 0.75, 0]}>
          <meshStandardMaterial color="#3a2a0a" roughness={1} />
        </Box>
        <Box args={[0.8, 0.1, 0.1]} position={[0, 1.3, 0]}>
          <meshStandardMaterial color="#3a2a0a" roughness={1} />
        </Box>
        <Box args={[0.1, 0.6, 0.1]} position={[-0.3, 1.1, 0]}>
          <meshStandardMaterial color="#3a2a0a" roughness={1} />
        </Box>
      </group>
      {/* Factory */}
      <group position={[1.5, 0.08, 0.1]}>
        <Box args={[1.5, 1.2, 0.1]} position={[0, 0.6, 0]}>
          <meshStandardMaterial color="#333333" roughness={0.8} />
        </Box>
        {[0.3, 0.8].map((x, i) => (
          <group key={i} position={[x - 0.5, 1.4, 0]}>
            <Cylinder args={[0.12, 0.12, 0.6, 8]}>
              <meshStandardMaterial color="#222" roughness={0.8} />
            </Cylinder>
            <Sphere args={[0.2, 8, 8]} position={[0, 0.4, 0]}>
              <meshStandardMaterial color="#444" transparent opacity={0.7} roughness={1} />
            </Sphere>
          </group>
        ))}
      </group>
      {/* Cracked ground */}
      <Box args={[8, 0.3, 0.1]} position={[0, 0.15, 0.1]}>
        <meshStandardMaterial color="#5a3a1a" roughness={1} />
      </Box>
      {/* Label */}
      <Text position={[0, 0.5, 0.2]} fontSize={0.38} color="#ff4400" anchorX="center" fontWeight={900}>
        PLANÈTE POLLUÉE
      </Text>
      {active && <pointLight color="#ff4400" intensity={2} distance={6} position={[0, 2, 1]} />}
    </group>
  );
}

/* ── Ecological planet panel ── */
function EcoPanel({ active }) {
  const sunRef = useRef();
  useFrame((state) => {
    if (sunRef.current) sunRef.current.rotation.z += 0.01;
  });

  return (
    <group>
      {/* Frame */}
      <Box args={[8.5, 5.5, 0.15]} position={[0, 2.75, 0]}>
        <meshStandardMaterial color="#1a3a1a" roughness={0.5} metalness={0.4} />
      </Box>
      {/* Sky */}
      <Box args={[8, 4, 0.1]} position={[0, 3, 0.08]}>
        <meshStandardMaterial color="#4a9adf" roughness={1} />
      </Box>
      {/* Sun */}
      <group ref={sunRef} position={[2.5, 4.5, 0.15]}>
        <Sphere args={[0.4, 16, 16]}>
          <meshStandardMaterial color="#ffdd44" emissive="#ffdd44" emissiveIntensity={1} />
        </Sphere>
        {[0, 45, 90, 135].map((a, i) => (
          <Box key={i} args={[0.6, 0.06, 0.06]} rotation={[0, 0, (a * Math.PI) / 180]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#ffdd44" emissive="#ffdd44" emissiveIntensity={0.8} />
          </Box>
        ))}
      </group>
      {/* Green tree */}
      <group position={[-2, 0.08, 0.1]}>
        <Box args={[0.18, 1.4, 0.1]} position={[0, 0.7, 0]}>
          <meshStandardMaterial color="#5a3a1a" roughness={1} />
        </Box>
        <Sphere args={[0.55, 8, 8]} position={[0, 1.7, 0]}>
          <meshStandardMaterial color="#2d7a2d" roughness={0.9} />
        </Sphere>
      </group>
      {/* Solar panels */}
      <group position={[1.5, 0.08, 0.1]}>
        {[0, 0.7, 1.4].map((x, i) => (
          <Box key={i} args={[0.55, 0.35, 0.06]} position={[x - 0.7, 0.5, 0]} rotation={[-0.3, 0, 0]}>
            <meshStandardMaterial color="#1a3a6a" roughness={0.2} metalness={0.8} emissive="#001133" emissiveIntensity={0.4} />
          </Box>
        ))}
      </group>
      {/* Green ground */}
      <Box args={[8, 0.3, 0.1]} position={[0, 0.15, 0.1]}>
        <meshStandardMaterial color="#2d7a2d" roughness={0.9} />
      </Box>
      {/* Label */}
      <Text position={[0, 0.5, 0.2]} fontSize={0.38} color="#007744" anchorX="center" fontWeight={900}>
        PLANÈTE ÉCOLOGIQUE
      </Text>
      {active && <pointLight color="#00ff88" intensity={2} distance={6} position={[0, 2, 1]} />}
    </group>
  );
}

/* ── Arrow between panels ── */
function Arrow({ position }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) ref.current.position.x = Math.sin(state.clock.elapsedTime * 2) * 0.1;
  });
  return (
    <group position={position} ref={ref}>
      <Box args={[1.2, 0.25, 0.15]}>
        <meshStandardMaterial color="#0099cc" emissive="#0099cc" emissiveIntensity={0.8} roughness={0.2} />
      </Box>
      <mesh position={[0.75, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.25, 0.5, 8]} />
        <meshStandardMaterial color="#0099cc" emissive="#0099cc" emissiveIntensity={0.8} />
      </mesh>
      <pointLight color="#0099cc" intensity={1.5} distance={2} />
    </group>
  );
}

const DECISIONS = [
  { id: "transport", q: "Transport quotidien ?",
    bad:  { l: "🚗 Voiture seul",       temp: +0.8, rain: -12 },
    good: { l: "🚲 Vélo / Marche",      temp: 0,    rain: +2  } },
  { id: "energy",    q: "Énergie à la maison ?",
    bad:  { l: "🏭 Charbon / Fioul",    temp: +1.2, rain: -18 },
    good: { l: "☀️ Solaire / Éolien",   temp: -0.1, rain: +5  } },
  { id: "food",      q: "Alimentation ?",
    bad:  { l: "🥩 Viande quotidienne", temp: +0.9, rain: -14 },
    good: { l: "🥗 Végétarien",         temp: -0.1, rain: +4  } },
  { id: "forest",    q: "Gestion des forêts ?",
    bad:  { l: "🪓 Déforestation",      temp: +1.5, rain: -22 },
    good: { l: "🌳 Reforestation",      temp: -0.4, rain: +8  } },
];

export default function ClimateRoom() {
  const { changeScene, setActiveInteraction } = useMuseum();
  const [choices, setChoices] = useState({});

  const climate = useMemo(() => {
    let temp = 14.5, rain = 65;
    Object.entries(choices).forEach(([id, isGood]) => {
      const d = DECISIONS.find(d => d.id === id);
      if (!d) return;
      const ch = isGood ? d.good : d.bad;
      temp += ch.temp; rain += ch.rain;
    });
    return { temp: Math.max(12, Math.min(24, temp)), rain: Math.max(0, Math.min(100, rain)) };
  }, [choices]);

  const isPolluted = climate.temp > 17 || climate.rain < 45;
  const answered = Object.keys(choices).length;

  return (
    <RoomShell size={[22, 6, 22]}>
      <ambientLight intensity={0.6} color="#fff0e8" />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
      <pointLight position={[-8, 4, -5]} intensity={0.6} color="#ff6633" />
      <pointLight position={[8, 4, -5]} intensity={0.6} color="#44aaff" />
      {[-6, 0, 6].map((x, i) => (
        <spotLight key={i} position={[x, 5.8, 0]} angle={0.4} penumbra={0.5} intensity={1.2} castShadow />
      ))}

      {/* ── WALL TITLE ── */}
      <Text position={[0, 5.5, -10.8]} fontSize={0.42} color="#cc4400" anchorX="center" letterSpacing={0.08} fontWeight={900}>
        ODD 13 — LUTTE CONTRE LE CHANGEMENT CLIMATIQUE
      </Text>
      <Text position={[0, 4.9, -10.8]} fontSize={0.2} color="#555" anchorX="center" maxWidth={18} textAlign="center">
        Vos décisions quotidiennes transforment la planète — choisissez votre futur
      </Text>

      {/* ── TWO PANELS ── */}
      {/* Polluted */}
      <group position={[-5.5, 0, -8]}>
        <PollutedPanel active={isPolluted} />
      </group>

      {/* Arrow */}
      <Arrow position={[0, 2.75, -8]} />

      {/* Ecological */}
      <group position={[5.5, 0, -8]}>
        <EcoPanel active={!isPolluted} />
      </group>

      {/* ── THERMOMETER ── */}
      <group position={[0, 0, -5]}>
        <Thermometer temp={climate.temp} position={[0, 0, 0]} />
        <Text position={[0, -0.3, 0]} fontSize={0.18} color="#888" anchorX="center">
          Température moyenne
        </Text>
      </group>

      {/* ── DECISION CARDS ── */}
      <Text position={[0, 0.2, 3.5]} fontSize={0.22} color="#333" anchorX="center" fontWeight={700}>
        Prenez vos décisions — elles changent la planète
      </Text>

      {DECISIONS.map((d, i) => (
        <group key={d.id} position={[-4.5 + i * 3, 0, 5.5]}>
          {/* Card base */}
          <Box args={[2.6, 0.08, 3.2]} position={[0, 0.04, 0]}>
            <meshStandardMaterial color={choices[d.id] === undefined ? "#e8e8e8" : choices[d.id] ? "#e8f4e8" : "#fce8e8"} roughness={0.4} />
          </Box>
          {/* Question */}
          <Text position={[0, 0.1, -1.2]} fontSize={0.17} color="#333" anchorX="center" maxWidth={2.4} textAlign="center">
            {d.q}
          </Text>
          {/* Bad choice */}
          <group
            position={[-0.65, 0.1, 0.2]}
            onClick={() => setChoices(prev => ({ ...prev, [d.id]: false }))}
            onPointerOver={() => document.body.style.cursor = 'pointer'}
            onPointerOut={() => document.body.style.cursor = 'auto'}
          >
            <Box args={[1.1, 0.35, 0.9]}>
              <meshStandardMaterial
                color={choices[d.id] === false ? "#ff4444" : "#ffcccc"}
                emissive={choices[d.id] === false ? "#ff2200" : "#000"}
                emissiveIntensity={choices[d.id] === false ? 0.3 : 0}
                roughness={0.4}
              />
            </Box>
            <Text position={[0, 0, 0.46]} fontSize={0.13} color={choices[d.id] === false ? "white" : "#cc2200"} anchorX="center" maxWidth={1} textAlign="center">
              {d.bad.l}
            </Text>
          </group>
          {/* Good choice */}
          <group
            position={[0.65, 0.1, 0.2]}
            onClick={() => setChoices(prev => ({ ...prev, [d.id]: true }))}
            onPointerOver={() => document.body.style.cursor = 'pointer'}
            onPointerOut={() => document.body.style.cursor = 'auto'}
          >
            <Box args={[1.1, 0.35, 0.9]}>
              <meshStandardMaterial
                color={choices[d.id] === true ? "#44cc44" : "#ccffcc"}
                emissive={choices[d.id] === true ? "#00aa00" : "#000"}
                emissiveIntensity={choices[d.id] === true ? 0.3 : 0}
                roughness={0.4}
              />
            </Box>
            <Text position={[0, 0, 0.46]} fontSize={0.13} color={choices[d.id] === true ? "white" : "#007744"} anchorX="center" maxWidth={1} textAlign="center">
              {d.good.l}
            </Text>
          </group>
          {/* VS */}
          <Text position={[0, 0.1, 0.2]} fontSize={0.2} color="#888" anchorX="center">VS</Text>
          {/* Number */}
          <Text position={[0, 0.1, 1.4]} fontSize={0.14} color="#aaa" anchorX="center">{i + 1}/4</Text>
        </group>
      ))}

      {/* ── RESULT STATUS ── */}
      <Html position={[0, 4.5, -4]} center transform occlude>
        <div style={{
          background: isPolluted ? '#fce8e8' : '#e8f4e8',
          border: `2px solid ${isPolluted ? '#cc2200' : '#007744'}`,
          borderRadius: 10, padding: '8px 20px',
          fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem',
          color: isPolluted ? '#cc2200' : '#007744',
          letterSpacing: '0.08em', whiteSpace: 'nowrap',
          boxShadow: `0 4px 16px ${isPolluted ? '#cc220033' : '#00774433'}`,
        }}>
          {answered === 0 ? "Prenez vos décisions..." :
           isPolluted ? `⚠️ ${climate.temp.toFixed(1)}°C — Sécheresse critique` :
           `✅ ${climate.temp.toFixed(1)}°C — Trajectoire durable`}
        </div>
      </Html>

      {/* ── SIDE INFO ── */}
      <Html position={[-10.8, 3, 0]} rotation={[0, Math.PI / 2, 0]} transform occlude>
        <div style={{
          width: 260, background: 'white', border: '1px solid #e0e0e0',
          borderRadius: 12, padding: '1.2rem', fontFamily: 'Inter, sans-serif',
          boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
        }}>
          <div style={{ fontSize: '0.6rem', color: '#cc4400', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 10, fontWeight: 700 }}>
            Climat → Pénurie d'eau
          </div>
          {[
            { stat: "+1°C", desc: "= 7% de précipitations en moins dans les zones arides" },
            { stat: "2050", desc: "5 milliards en stress hydrique sévère" },
            { stat: "×2", desc: "catastrophes liées à l'eau en 20 ans" },
            { stat: "−30%", desc: "débit des rivières en Méditerranée d'ici 2100" },
          ].map(s => (
            <div key={s.stat} style={{ display: 'flex', gap: 10, padding: '7px 0', borderBottom: '1px solid #f0f0f0' }}>
              <span style={{ fontWeight: 800, color: '#cc4400', minWidth: 40, fontSize: '0.9rem' }}>{s.stat}</span>
              <span style={{ fontSize: '0.75rem', color: '#555', lineHeight: 1.4 }}>{s.desc}</span>
            </div>
          ))}
        </div>
      </Html>

    </RoomShell>
  );
}
