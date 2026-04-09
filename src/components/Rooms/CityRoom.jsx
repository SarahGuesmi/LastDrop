import { useState, useMemo, useRef, useEffect } from "react";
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

/* ── IoT Smart Building ── */
function IoTBuilding({ position, onClick }) {
  const [hov, setHov] = useState(false);
  const winRef = useRef();
  const antennaRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Blink windows
    if (winRef.current) {
      winRef.current.children.forEach((w, i) => {
        if (w.material) w.material.emissiveIntensity = 0.2 + Math.sin(t * 1.8 + i * 0.7) * 0.18;
      });
    }
    // Rotate antenna dish
    if (antennaRef.current) antennaRef.current.rotation.y = t * 1.2;
  });

  const W = 2.6, H = 5.5, D = 2.0;

  return (
    <group
      position={position}
      onClick={onClick}
      onPointerOver={() => { setHov(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHov(false); document.body.style.cursor = 'auto'; }}
    >
      {/* ── Foundation ── */}
      <Box args={[W + 0.3, 0.18, D + 0.3]} position={[0, 0.09, 0]}>
        <meshStandardMaterial color="#8a8a8a" roughness={0.6} metalness={0.3} />
      </Box>

      {/* ── Main body ── */}
      <Box args={[W, H, D]} position={[0, H / 2 + 0.18, 0]} castShadow>
        <meshStandardMaterial color={hov ? "#d0e8ff" : "#b8cfe8"} roughness={0.25} metalness={0.45} />
      </Box>

      {/* ── Facade vertical ribs ── */}
      {[-0.9, 0, 0.9].map((x, i) => (
        <Box key={i} args={[0.08, H, 0.06]} position={[x, H / 2 + 0.18, D / 2 + 0.03]}>
          <meshStandardMaterial color="#7a9ab8" roughness={0.2} metalness={0.6} />
        </Box>
      ))}

      {/* ── Windows (animated) ── */}
      <group ref={winRef}>
        {Array.from({ length: 9 }).map((_, row) =>
          [-0.75, 0, 0.75].map((x, col) => (
            <mesh key={`${row}-${col}`} position={[x, 0.6 + row * 0.55, D / 2 + 0.01]}>
              <planeGeometry args={[0.38, 0.32]} />
              <meshStandardMaterial color="#c8f0ff" emissive="#44aaff" emissiveIntensity={0.25} roughness={0} />
            </mesh>
          ))
        )}
      </group>

      {/* ── Entrance door ── */}
      <Box args={[0.55, 0.9, 0.06]} position={[0, 0.63, D / 2 + 0.04]}>
        <meshStandardMaterial color="#2a5a8a" roughness={0.2} metalness={0.7} />
      </Box>
      {/* Door frame */}
      <Box args={[0.65, 0.06, 0.06]} position={[0, 1.1, D / 2 + 0.04]}>
        <meshStandardMaterial color="#1a3a6a" roughness={0.3} metalness={0.6} />
      </Box>

      {/* ── Roof parapet ── */}
      <Box args={[W + 0.1, 0.22, D + 0.1]} position={[0, H + 0.29, 0]}>
        <meshStandardMaterial color="#8aaccc" roughness={0.3} metalness={0.5} />
      </Box>

      {/* ── IoT antenna mast ── */}
      <mesh position={[0.7, H + 0.18 + 0.6, 0]}>
        <cylinderGeometry args={[0.04, 0.05, 1.2, 8]} />
        <meshStandardMaterial color="#555" roughness={0.4} metalness={0.9} />
      </mesh>
      {/* Antenna dish */}
      <group ref={antennaRef} position={[0.7, H + 0.18 + 1.3, 0]}>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[0.18, 0.03, 8, 20, Math.PI]} />
          <meshStandardMaterial color="#00aaff" emissive="#0066cc" emissiveIntensity={0.6} metalness={0.8} />
        </mesh>
        <pointLight color="#00aaff" intensity={0.8} distance={2} />
      </group>

      {/* ── IoT sensor nodes on facade ── */}
      {[[- 1.1, 1.5, 0], [-1.1, 3.0, 0], [-1.1, 4.5, 0]].map((p, i) => (
        <group key={i} position={p}>
          <mesh>
            <boxGeometry args={[0.12, 0.12, 0.12]} />
            <meshStandardMaterial color="#00ccff" emissive="#0088cc" emissiveIntensity={0.8} />
          </mesh>
          <pointLight color="#00ccff" intensity={0.3} distance={1} />
        </group>
      ))}

      {/* ── Label ── */}
      <Text position={[0, H + 0.85, D / 2 + 0.05]} fontSize={0.2} color="#003366" anchorX="center" fontWeight={700}>
        🏢 BÂTIMENT IoT
      </Text>
      <Text position={[0, H + 0.58, D / 2 + 0.05]} fontSize={0.13} color="#0077aa" anchorX="center">
        Capteurs intelligents
      </Text>

      {hov && <pointLight color="#0088ff" intensity={1.5} distance={5} position={[0, H / 2, 0]} />}
    </group>
  );
}

/* ── Solar Building ── */
function SolarBuilding({ position, onClick }) {
  const [hov, setHov] = useState(false);
  const panelRef = useRef();
  const winRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Solar shimmer
    if (panelRef.current) {
      panelRef.current.children.forEach((p, i) => {
        if (p.material) p.material.emissiveIntensity = 0.3 + Math.sin(t * 0.9 + i * 0.5) * 0.2;
      });
    }
    if (winRef.current) {
      winRef.current.children.forEach((w, i) => {
        if (w.material) w.material.emissiveIntensity = 0.15 + Math.sin(t * 1.4 + i) * 0.1;
      });
    }
  });

  const W = 3.0, H = 4.2, D = 2.2;

  return (
    <group
      position={position}
      onClick={onClick}
      onPointerOver={() => { setHov(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { setHov(false); document.body.style.cursor = 'auto'; }}
    >
      {/* ── Foundation ── */}
      <Box args={[W + 0.3, 0.18, D + 0.3]} position={[0, 0.09, 0]}>
        <meshStandardMaterial color="#8a8a8a" roughness={0.6} metalness={0.3} />
      </Box>

      {/* ── Main body ── */}
      <Box args={[W, H, D]} position={[0, H / 2 + 0.18, 0]} castShadow>
        <meshStandardMaterial color={hov ? "#fff8e8" : "#e8dfc8"} roughness={0.3} metalness={0.2} />
      </Box>

      {/* ── Horizontal floor bands ── */}
      {Array.from({ length: 4 }).map((_, i) => (
        <Box key={i} args={[W + 0.06, 0.06, D + 0.06]} position={[0, 1.0 + i * 1.0, 0]}>
          <meshStandardMaterial color="#c8b890" roughness={0.4} metalness={0.3} />
        </Box>
      ))}

      {/* ── Windows ── */}
      <group ref={winRef}>
        {Array.from({ length: 7 }).map((_, row) =>
          [-1.0, -0.3, 0.4, 1.1].map((x, col) => (
            <mesh key={`${row}-${col}`} position={[x, 0.55 + row * 0.55, D / 2 + 0.01]}>
              <planeGeometry args={[0.42, 0.32]} />
              <meshStandardMaterial color="#fef9c3" emissive="#fbbf24" emissiveIntensity={0.15} roughness={0.1} />
            </mesh>
          ))
        )}
      </group>

      {/* ── Entrance ── */}
      <Box args={[0.7, 1.0, 0.07]} position={[0, 0.68, D / 2 + 0.04]}>
        <meshStandardMaterial color="#a07840" roughness={0.3} metalness={0.4} />
      </Box>
      <Box args={[0.82, 0.07, 0.07]} position={[0, 1.21, D / 2 + 0.04]}>
        <meshStandardMaterial color="#7a5820" roughness={0.3} metalness={0.5} />
      </Box>

      {/* ── Roof parapet ── */}
      <Box args={[W + 0.12, 0.2, D + 0.12]} position={[0, H + 0.28, 0]}>
        <meshStandardMaterial color="#c8b890" roughness={0.3} metalness={0.3} />
      </Box>

      {/* ── Solar panel array on roof ── */}
      <group ref={panelRef} position={[0, H + 0.38, 0]}>
        {[[-0.9, 0, -0.5], [0, 0, -0.5], [0.9, 0, -0.5],
          [-0.9, 0,  0.3], [0, 0,  0.3], [0.9, 0,  0.3]].map((p, i) => (
          <group key={i} position={p} rotation={[-0.35, 0, 0]}>
            {/* Panel frame */}
            <Box args={[0.72, 0.04, 0.52]}>
              <meshStandardMaterial color="#1a2a4a" roughness={0.2} metalness={0.9} />
            </Box>
            {/* Panel cells */}
            <Box args={[0.66, 0.05, 0.46]} position={[0, 0.01, 0]}>
              <meshStandardMaterial color="#1e3a7a" roughness={0.1} metalness={0.8} emissive="#0a1a4a" emissiveIntensity={0.3} />
            </Box>
            {/* Cell grid lines */}
            {[-0.2, 0, 0.2].map((x, j) => (
              <Box key={j} args={[0.02, 0.06, 0.46]} position={[x, 0.02, 0]}>
                <meshStandardMaterial color="#4a6aaa" roughness={0.1} metalness={0.9} />
              </Box>
            ))}
          </group>
        ))}
        {/* Inverter box */}
        <Box args={[0.3, 0.2, 0.18]} position={[1.2, 0.1, 0]}>
          <meshStandardMaterial color="#444" roughness={0.4} metalness={0.8} />
        </Box>
        <pointLight color="#fbbf24" intensity={0.6} distance={3} position={[0, 0.5, 0]} />
      </group>

      {/* ── Label ── */}
      <Text position={[0, H + 1.1, D / 2 + 0.05]} fontSize={0.2} color="#7a4a00" anchorX="center" fontWeight={700}>
        ☀️ BÂTIMENT SOLAIRE
      </Text>
      <Text position={[0, H + 0.82, D / 2 + 0.05]} fontSize={0.13} color="#cc8800" anchorX="center">
        Panneaux photovoltaïques
      </Text>

      {hov && <pointLight color="#fbbf24" intensity={1.5} distance={5} position={[0, H / 2, 0]} />}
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

/* ── Animated swaying tree ── */
function Tree({ position, scale = 1, color = "#3a8a3a" }) {
  const crownRef = useRef();
  const offset = useRef(Math.random() * Math.PI * 2);
  useFrame((state) => {
    if (crownRef.current) {
      crownRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.8 + offset.current) * 0.04;
      crownRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6 + offset.current) * 0.02;
    }
  });
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.3 * scale, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 0.6, 6]} />
        <meshStandardMaterial color="#5a3a1a" roughness={1} />
      </mesh>
      <group ref={crownRef} position={[0, 0.75 * scale, 0]}>
        <mesh>
          <sphereGeometry args={[0.32 * scale, 10, 10]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.18 * scale, 0]}>
          <sphereGeometry args={[0.2 * scale, 8, 8]} />
          <meshStandardMaterial color="#2d7a2d" roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}

/* ── Animated water fountain ── */
function Fountain({ position }) {
  const dropsRef = useRef([]);
  const dropTs = useRef(Array.from({ length: 8 }, (_, i) => i / 8));
  useFrame((_, dt) => {
    dropTs.current = dropTs.current.map((t, i) => {
      const nt = (t + dt * 0.6) % 1;
      if (dropsRef.current[i]) {
        const angle = (i / 8) * Math.PI * 2;
        const r = nt * 0.5;
        const y = Math.sin(nt * Math.PI) * 0.6;
        dropsRef.current[i].position.set(Math.cos(angle) * r, y + 0.3, Math.sin(angle) * r);
        dropsRef.current[i].material.opacity = 1 - nt * 0.6;
      }
      return nt;
    });
  });
  return (
    <group position={position}>
      {/* Basin */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.55, 20]} />
        <meshStandardMaterial color="#7ab8d4" roughness={0.2} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.3, 20]} />
        <meshStandardMaterial color="#4a9fc0" roughness={0.1} metalness={0.3} />
      </mesh>
      {/* Center pillar */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.5, 8]} />
        <meshStandardMaterial color="#aac8d8" roughness={0.3} metalness={0.6} />
      </mesh>
      {/* Water drops */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} ref={el => dropsRef.current[i] = el} position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.04, 6, 6]} />
          <meshStandardMaterial color="#7dd3fc" transparent opacity={0.8} roughness={0} />
        </mesh>
      ))}
      <pointLight color="#7dd3fc" intensity={0.5} distance={2} position={[0, 0.5, 0]} />
    </group>
  );
}

/* ── Rooftop garden on a building ── */
function RooftopGarden({ position }) {
  return (
    <group position={position}>
      {/* Roof base */}
      <Box args={[2.2, 0.1, 1.4]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#8B7355" roughness={0.9} />
      </Box>
      {/* Soil beds */}
      {[[-0.6, 0, -0.3], [0.5, 0, 0.2]].map((p, i) => (
        <group key={i} position={p}>
          <Box args={[0.7, 0.12, 0.4]} position={[0, 0.06, 0]}>
            <meshStandardMaterial color="#5a3a1a" roughness={1} />
          </Box>
          {/* Plants in bed */}
          {[[-0.2, 0, 0], [0, 0, 0], [0.2, 0, 0]].map((pp, j) => (
            <group key={j} position={[pp[0], 0.12, pp[2]]}>
              <mesh>
                <cylinderGeometry args={[0.02, 0.02, 0.18, 5]} />
                <meshStandardMaterial color="#4a7a2a" roughness={1} />
              </mesh>
              <mesh position={[0, 0.14, 0]}>
                <sphereGeometry args={[0.08, 6, 6]} />
                <meshStandardMaterial color={["#22c55e","#86efac","#4ade80"][j]} roughness={0.9} />
              </mesh>
            </group>
          ))}
        </group>
      ))}
      {/* Solar + green combo */}
      <Box args={[0.6, 0.04, 0.5]} position={[0.7, 0.04, -0.3]} rotation={[0.15, 0, 0]}>
        <meshStandardMaterial color="#1a3a6a" roughness={0.2} metalness={0.8} emissive="#001133" emissiveIntensity={0.4} />
      </Box>
      <Text position={[0, 0.5, 0]} fontSize={0.13} color="#22c55e" anchorX="center">🌱 JARDIN TOIT</Text>
    </group>
  );
}

/* ── Nature sound controller — looping, auto-start ── */
function useNatureSounds() {
  const ctxRef = useRef(null);
  const activeRef = useRef(false);
  const stopFnsRef = useRef([]);

  const getCtx = () => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctxRef.current;
  };

  const stopAll = () => {
    stopFnsRef.current.forEach(fn => { try { fn(); } catch (_) {} });
    stopFnsRef.current = [];
    activeRef.current = false;
  };

  const startLoop = () => {
    if (activeRef.current) return;
    activeRef.current = true;
    const ctx = getCtx();
    if (ctx.state === 'suspended') ctx.resume();

    /* ── Continuous water noise — soft & relaxing ── */
    const waterBuf = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const wd = waterBuf.getChannelData(0);
    for (let i = 0; i < wd.length; i++) wd[i] = (Math.random() * 2 - 1);
    const waterSrc = ctx.createBufferSource();
    waterSrc.buffer = waterBuf;
    waterSrc.loop = true;
    // Bandpass centré sur les fréquences douces de l'eau (~400Hz)
    const waterFilter = ctx.createBiquadFilter();
    waterFilter.type = 'bandpass';
    waterFilter.frequency.value = 400;
    waterFilter.Q.value = 0.8; // plus étroit = plus doux
    // Passe-bas pour couper tout ce qui est aigu/agressif
    const waterLowpass = ctx.createBiquadFilter();
    waterLowpass.type = 'lowpass';
    waterLowpass.frequency.value = 600;
    // Volume très bas et relaxant
    const waterGain = ctx.createGain();
    waterGain.gain.value = 0.022;
    waterSrc.connect(waterFilter);
    waterFilter.connect(waterLowpass);
    waterLowpass.connect(waterGain);
    waterGain.connect(ctx.destination);
    waterSrc.start();
    stopFnsRef.current.push(() => { waterSrc.stop(); waterGain.disconnect(); });

    /* ── Repeating bird chirps ── */
    let birdTimer = null;
    const chirp = () => {
      if (!activeRef.current) return;
      const freqs = [1200, 1500, 1350, 1600, 1100, 1400, 1250];
      const count = 3 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i++) {
        const delay = i * (0.12 + Math.random() * 0.08);
        const freq = freqs[Math.floor(Math.random() * freqs.length)];
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.35, ctx.currentTime + delay + 0.07);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.95, ctx.currentTime + delay + 0.16);
        g.gain.setValueAtTime(0, ctx.currentTime + delay);
        g.gain.linearRampToValueAtTime(0.055, ctx.currentTime + delay + 0.04);
        g.gain.linearRampToValueAtTime(0, ctx.currentTime + delay + 0.18);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.22);
      }
      const nextIn = 1800 + Math.random() * 2500;
      birdTimer = setTimeout(chirp, nextIn);
    };
    chirp();
    stopFnsRef.current.push(() => { clearTimeout(birdTimer); });
  };

  return { startLoop, stopAll, isActive: () => activeRef.current };
}

/* ── Animated Sun ── */
function Sun({ position }) {
  const raysRef = useRef();
  const glowRef = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (raysRef.current) raysRef.current.rotation.z = t * 0.25;
    if (glowRef.current) {
      const s = 1 + Math.sin(t * 1.2) * 0.06;
      glowRef.current.scale.set(s, s, s);
    }
  });
  return (
    <group position={position}>
      {/* Outer glow halo */}
      <group ref={glowRef}>
        <mesh>
          <sphereGeometry args={[0.72, 24, 24]} />
          <meshStandardMaterial color="#fde68a" emissive="#fbbf24" emissiveIntensity={0.35} transparent opacity={0.25} roughness={1} />
        </mesh>
      </group>
      {/* Sun disc */}
      <mesh>
        <sphereGeometry args={[0.48, 24, 24]} />
        <meshStandardMaterial color="#fbbf24" emissive="#f59e0b" emissiveIntensity={1.2} roughness={0.1} metalness={0} />
      </mesh>
      {/* Rays */}
      <group ref={raysRef}>
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i / 12) * Math.PI * 2;
          const len = i % 2 === 0 ? 0.55 : 0.35;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * (0.58 + len / 2), Math.sin(angle) * (0.58 + len / 2), 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.07, len, 0.06]} />
              <meshStandardMaterial color="#fcd34d" emissive="#fbbf24" emissiveIntensity={0.9} roughness={0.2} />
            </mesh>
          );
        })}
      </group>
      {/* Warm sunlight */}
      <pointLight color="#fde68a" intensity={2.5} distance={12} position={[0, 0, 0.5]} />
    </group>
  );
}

/* ── Green Wellness Zone ── */
function GreenWellnessZone({ position, onInfo }) {
  const [ambiance, setAmbiance] = useState(true); // ON par défaut
  const { startLoop, stopAll } = useNatureSounds();
  const glowRef = useRef();
  const startedRef = useRef(false);

  // Auto-start sons à l'entrée (premier clic utilisateur requis par les navigateurs)
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!startedRef.current) {
        startedRef.current = true;
        startLoop();
      }
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);
    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      stopAll();
    };
  }, []);

  useFrame((state) => {
    if (glowRef.current) {
      glowRef.current.intensity = ambiance
        ? 1.2 + Math.sin(state.clock.elapsedTime * 1.5) * 0.3
        : 0.4;
    }
  });

  const handleToggle = () => {
    if (ambiance) {
      stopAll();
      setAmbiance(false);
    } else {
      startLoop();
      setAmbiance(true);
    }
  };

  return (
    <group position={position}>
      {/* ── Soleil 3D ── */}
      <Sun position={[0, 5.2, -2.5]} />

      {/* ── Zone ground ── */}
      <Box args={[7, 0.1, 5.5]} position={[0, 0.05, 0]}>
        <meshStandardMaterial color={ambiance ? "#1a5c1a" : "#2d7a2d"} roughness={0.9} />
      </Box>
      {/* Grass texture strips */}
      {[-2.5, -1.2, 0.2, 1.5, 2.8].map((x, i) => (
        <Box key={i} args={[0.15, 0.11, 5.5]} position={[x, 0.05, 0]}>
          <meshStandardMaterial color={ambiance ? "#22c55e" : "#3a8a3a"} roughness={1} />
        </Box>
      ))}

      {/* ── Ambient glow light ── */}
      <pointLight ref={glowRef} color="#86efac" intensity={0.4} distance={6} position={[0, 2, 0]} />
      {ambiance && <pointLight color="#fde68a" intensity={0.5} distance={5} position={[-2, 1.5, -1]} />}

      {/* ── Title sign ── */}
      <Box args={[5.5, 0.55, 0.08]} position={[0, 1.8, -2.7]}>
        <meshStandardMaterial color="#14532d" roughness={0.4} metalness={0.3} />
      </Box>
      <Text position={[0, 1.8, -2.65]} fontSize={0.2} color="#86efac" anchorX="center" fontWeight={700}>
        🌳 ESPACES VERTS & BIEN-ÊTRE — NATURE EN VILLE
      </Text>

      {/* ── Park section (left) ── */}
      {/* Lawn */}
      <Box args={[2.8, 0.08, 3]} position={[-2, 0.09, 0.3]}>
        <meshStandardMaterial color="#22c55e" roughness={0.95} />
      </Box>
      {/* Bench */}
      <group position={[-2.5, 0.18, 0.8]}>
        <Box args={[0.7, 0.06, 0.22]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#92400e" roughness={0.9} />
        </Box>
        <Box args={[0.06, 0.22, 0.22]} position={[-0.3, -0.1, 0]}>
          <meshStandardMaterial color="#78350f" roughness={0.9} />
        </Box>
        <Box args={[0.06, 0.22, 0.22]} position={[0.3, -0.1, 0]}>
          <meshStandardMaterial color="#78350f" roughness={0.9} />
        </Box>
      </group>
      {/* Trees */}
      <Tree position={[-3, 0.1, -0.8]} scale={1.1} color="#16a34a" />
      <Tree position={[-1.2, 0.1, 0.5]} scale={0.85} color="#4ade80" />
      <Tree position={[-2.8, 0.1, 1.5]} scale={0.95} color="#22c55e" />
      {/* Flowers */}
      {[[-1.8, 0.12, -0.3], [-2.2, 0.12, 0.9], [-1.5, 0.12, 1.2]].map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.07, 6, 6]} />
          <meshStandardMaterial color={["#f472b6","#fbbf24","#f87171"][i]} emissive={["#f472b6","#fbbf24","#f87171"][i]} emissiveIntensity={0.3} />
        </mesh>
      ))}
      <Text position={[-2, 0.2, 2.2]} fontSize={0.16} color="#14532d" anchorX="center">🌳 PARC URBAIN</Text>

      {/* ── Fountain (center) ── */}
      <Fountain position={[0.2, 0.1, 0.2]} />
      <Text position={[0.2, 0.2, 1.1]} fontSize={0.14} color="#7dd3fc" anchorX="center">💧 FONTAINE</Text>

      {/* ── Urban garden (right) ── */}
      <Box args={[2.2, 0.08, 2.5]} position={[2.5, 0.09, 0.3]}>
        <meshStandardMaterial color="#5a3a1a" roughness={1} />
      </Box>
      {/* Garden beds */}
      {[[1.6, 0.14, -0.5], [2.5, 0.14, -0.5], [3.4, 0.14, -0.5],
        [1.6, 0.14, 0.5], [2.5, 0.14, 0.5], [3.4, 0.14, 0.5]].map((p, i) => (
        <group key={i} position={p}>
          <Box args={[0.55, 0.1, 0.4]}>
            <meshStandardMaterial color="#3d2b1a" roughness={1} />
          </Box>
          <mesh position={[0, 0.12, 0]}>
            <sphereGeometry args={[0.12, 7, 7]} />
            <meshStandardMaterial color={["#4ade80","#86efac","#22c55e","#bbf7d0","#16a34a","#6ee7b7"][i]} roughness={0.9} />
          </mesh>
        </group>
      ))}
      <Text position={[2.5, 0.25, 1.6]} fontSize={0.16} color="#4ade80" anchorX="center">🌱 JARDIN URBAIN</Text>

      {/* ── Rooftop garden (on a mini building) ── */}
      <group position={[2.8, 0, -1.8]}>
        <Box args={[2.2, 1.4, 1.4]} position={[0, 0.7, 0]}>
          <meshStandardMaterial color="#c8d8e8" roughness={0.3} metalness={0.4} />
        </Box>
        <RooftopGarden position={[0, 1.45, 0]} />
      </group>

      {/* ── Pathway ── */}
      <Box args={[0.4, 0.09, 5.5]} position={[0.8, 0.05, 0]}>
        <meshStandardMaterial color="#d4c5a9" roughness={0.8} />
      </Box>
      {[-2, -1, 0, 1, 2].map((z, i) => (
        <Box key={i} args={[0.35, 0.1, 0.08]} position={[0.8, 0.06, z]}>
          <meshStandardMaterial color="#e8dcc8" roughness={0.7} />
        </Box>
      ))}

      {/* ── Ambiance toggle button ── */}
      <Html position={[0, 3.2, -2.65]} transform occlude center>
        <div style={{ fontFamily: 'Inter, sans-serif', textAlign: 'center' }}>
          <button
            onClick={handleToggle}
            style={{
              background: ambiance
                ? 'linear-gradient(135deg,#14532d,#16a34a)'
                : 'linear-gradient(135deg,#1e3a2a,#2d7a2d)',
              color: 'white', border: `2px solid ${ambiance ? '#4ade80' : '#22c55e'}`,
              borderRadius: 20, padding: '8px 20px', cursor: 'pointer',
              fontSize: '0.78rem', fontWeight: 700,
              boxShadow: ambiance ? '0 0 16px #4ade8088' : 'none',
              transition: 'all 0.3s',
            }}
          >
            {ambiance ? '🔇 Couper les sons' : '🎵 Activer sons nature'}
          </button>
          <div style={{
            marginTop: 6, fontSize: '0.68rem',
            color: ambiance ? '#86efac' : '#888',
            background: 'rgba(0,0,0,0.5)', borderRadius: 8, padding: '4px 10px',
          }}>
            {ambiance ? '🐦 Chants d\'oiseaux · 💧 Eau courante' : '🔕 Sons désactivés'}
          </div>
        </div>
      </Html>



      {/* Ambient particles (fireflies) */}
      {ambiance && [
        [-1.5, 0.8, 0.5], [0.3, 1.2, -0.8], [2, 0.9, 0.3],
        [-2.5, 1.1, -0.3], [1.2, 0.7, 1.5],
      ].map((p, i) => (
        <FireFly key={i} position={p} />
      ))}
    </group>
  );
}

/* ── Firefly particle ── */
function FireFly({ position }) {
  const ref = useRef();
  const offset = useRef(Math.random() * Math.PI * 2);
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime + offset.current;
      ref.current.position.set(
        position[0] + Math.sin(t * 1.1) * 0.3,
        position[1] + Math.sin(t * 0.7) * 0.2,
        position[2] + Math.cos(t * 0.9) * 0.3,
      );
      ref.current.material.emissiveIntensity = 0.5 + Math.sin(t * 3) * 0.5;
    }
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.04, 6, 6]} />
      <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={1} />
    </mesh>
  );
}

/* ── Recycling Zone — small corner, animated person ── */

// The person starts at a fixed spot, walks to each bin, raises arm, drops item visibly
function SortingPerson() {
  const rootRef  = useRef();   // moves left/right
  const bodyRef  = useRef();   // leans forward on throw
  const armRRef  = useRef();   // right arm raises
  const legLRef  = useRef();
  const legRRef  = useRef();
  const itemRef  = useRef();   // the object being thrown

  // 3 bins at local x: -0.9, 0, 0.9  (relative to RecyclingZone)
  // Person starts at x = -1.6
  const ITEMS = [
    { color: '#22c55e', binX: -0.9 },  // plastic
    { color: '#93c5fd', binX:  0.0 },  // paper
    { color: '#d97706', binX:  0.9 },  // organic
  ];

  const START_X   = -1.6;
  const phase     = useRef(0);  // 0=walk  1=raise  2=throw  3=walkback  4=pause
  const timer     = useRef(0);
  const idx       = useRef(0);
  const itemY     = useRef(0.28);  // item world-y relative to arm tip
  const itemVis   = useRef(true);

  useFrame((_, dt) => {
    if (!rootRef.current) return;
    timer.current += dt;
    const item = ITEMS[idx.current];

    /* ── Phase 0 : walk toward bin ── */
    if (phase.current === 0) {
      const dur = 1.2;
      const p   = Math.min(timer.current / dur, 1);
      rootRef.current.position.x = START_X + (item.binX - START_X) * p;
      // face the bin
      rootRef.current.rotation.y = item.binX < START_X ? Math.PI * 0.05 : -Math.PI * 0.05;
      // leg swing
      const swing = Math.sin(timer.current * 7) * 0.45;
      if (legLRef.current) legLRef.current.rotation.x =  swing;
      if (legRRef.current) legRRef.current.rotation.x = -swing;
      if (armRRef.current) armRRef.current.rotation.x = -swing * 0.5;
      if (p >= 1) { phase.current = 1; timer.current = 0; }
    }

    /* ── Phase 1 : raise arm with item ── */
    else if (phase.current === 1) {
      const dur = 0.5;
      const p   = Math.min(timer.current / dur, 1);
      if (armRRef.current) armRRef.current.rotation.x = -p * 1.8;  // arm goes up
      if (legLRef.current) legLRef.current.rotation.x = 0;
      if (legRRef.current) legRRef.current.rotation.x = 0;
      if (p >= 1) { phase.current = 2; timer.current = 0; itemY.current = 0; }
    }

    /* ── Phase 2 : throw — item falls into bin ── */
    else if (phase.current === 2) {
      const dur = 0.55;
      const p   = Math.min(timer.current / dur, 1);
      // arm snaps forward/down
      if (armRRef.current) armRRef.current.rotation.x = -1.8 + p * 2.4;
      // item arcs toward bin opening
      if (itemRef.current && itemVis.current) {
        const arcX = (item.binX - rootRef.current.position.x) * p;
        const arcY = Math.sin(p * Math.PI) * 0.35;
        itemRef.current.position.set(arcX, 0.28 + arcY - p * 0.18, 0.05);
        itemRef.current.material.opacity = p < 0.85 ? 1 : 1 - (p - 0.85) / 0.15;
      }
      if (p >= 1) {
        itemVis.current = false;
        if (itemRef.current) itemRef.current.material.opacity = 0;
        phase.current = 3; timer.current = 0;
      }
    }

    /* ── Phase 3 : walk back ── */
    else if (phase.current === 3) {
      const dur = 1.0;
      const p   = Math.min(timer.current / dur, 1);
      rootRef.current.position.x = item.binX + (START_X - item.binX) * p;
      if (armRRef.current) armRRef.current.rotation.x = 0;
      const swing = Math.sin(timer.current * 7) * 0.45;
      if (legLRef.current) legLRef.current.rotation.x =  swing;
      if (legRRef.current) legRRef.current.rotation.x = -swing;
      if (p >= 1) { phase.current = 4; timer.current = 0; }
    }

    /* ── Phase 4 : short pause, pick next item ── */
    else if (phase.current === 4) {
      if (legLRef.current) legLRef.current.rotation.x = 0;
      if (legRRef.current) legRRef.current.rotation.x = 0;
      if (timer.current > 0.7) {
        idx.current = (idx.current + 1) % ITEMS.length;
        itemVis.current = true;
        if (itemRef.current) {
          itemRef.current.position.set(0, 0.28, 0.05);
          itemRef.current.material.opacity = 1;
          itemRef.current.material.color.set(ITEMS[idx.current].color);
          itemRef.current.material.emissive.set(ITEMS[idx.current].color);
        }
        phase.current = 0; timer.current = 0;
      }
    }
  });

  return (
    <group ref={rootRef} position={[START_X, 0, -0.3]}>
      {/* ── Legs ── */}
      <group ref={legLRef} position={[-0.055, 0.22, 0]}>
        <mesh position={[0, -0.11, 0]}>
          <boxGeometry args={[0.09, 0.22, 0.09]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.6} />
        </mesh>
      </group>
      <group ref={legRRef} position={[0.055, 0.22, 0]}>
        <mesh position={[0, -0.11, 0]}>
          <boxGeometry args={[0.09, 0.22, 0.09]} />
          <meshStandardMaterial color="#1e3a5f" roughness={0.6} />
        </mesh>
      </group>

      {/* ── Body ── */}
      <group ref={bodyRef} position={[0, 0.46, 0]}>
        <mesh>
          <boxGeometry args={[0.24, 0.28, 0.14]} />
          <meshStandardMaterial color="#3b82f6" roughness={0.5} />
        </mesh>

        {/* Left arm (idle) */}
        <group position={[-0.16, 0.05, 0]}>
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[0.08, 0.2, 0.08]} />
            <meshStandardMaterial color="#f5c5a3" roughness={0.7} />
          </mesh>
        </group>

        {/* Right arm — animated, holds item */}
        <group ref={armRRef} position={[0.16, 0.05, 0]}>
          <mesh position={[0, -0.1, 0]}>
            <boxGeometry args={[0.08, 0.2, 0.08]} />
            <meshStandardMaterial color="#f5c5a3" roughness={0.7} />
          </mesh>
          {/* Item held in hand */}
          <mesh ref={itemRef} position={[0, 0.28, 0.05]}>
            <sphereGeometry args={[0.075, 10, 10]} />
            <meshStandardMaterial
              color={ITEMS[0].color}
              emissive={ITEMS[0].color}
              emissiveIntensity={0.5}
              transparent
              opacity={1}
              roughness={0.3}
            />
          </mesh>
        </group>

        {/* Head */}
        <group position={[0, 0.22, 0]}>
          <mesh>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshStandardMaterial color="#f5c5a3" roughness={0.7} />
          </mesh>
          {[-0.045, 0.045].map((x, i) => (
            <mesh key={i} position={[x, 0.02, 0.11]}>
              <sphereGeometry args={[0.02, 6, 6]} />
              <meshStandardMaterial color="#222" />
            </mesh>
          ))}
          <mesh position={[0, -0.035, 0.11]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.033, 0.01, 6, 10, Math.PI]} />
            <meshStandardMaterial color="#c0392b" />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function RecyclingZone({ position }) {
  const BINS = [
    { label: 'Plastique', color: '#16a34a', glow: '#4ade80' },
    { label: 'Papier',    color: '#1d4ed8', glow: '#93c5fd' },
    { label: 'Organique', color: '#92400e', glow: '#d97706' },
  ];

  return (
    <group position={position}>
      {/* Small floor tile */}
      <Box args={[3.8, 0.06, 3.0]} position={[0, 0.03, 0]}>
        <meshStandardMaterial color="#e8f0e0" roughness={0.7} />
      </Box>
      <Box args={[3.9, 0.03, 3.1]} position={[0, 0.015, 0]}>
        <meshStandardMaterial color="#84cc16" emissive="#84cc16" emissiveIntensity={0.25} roughness={0.3} />
      </Box>

      {/* Wall sign */}
      <Box args={[3.4, 0.42, 0.06]} position={[0, 1.55, -1.45]}>
        <meshStandardMaterial color="#14532d" roughness={0.4} />
      </Box>
      <Text position={[0, 1.55, -1.42]} fontSize={0.15} color="#a3e635" anchorX="center" fontWeight={700}>
        ♻️ TRI DES DÉCHETS
      </Text>

      {/* 3 compact bins side by side */}
      {BINS.map((bin, i) => {
        const x = (i - 1) * 0.9;
        return (
          <group key={bin.label} position={[x, 0.06, 0.3]}>
            {/* Body */}
            <mesh position={[0, 0.38, 0]} castShadow>
              <cylinderGeometry args={[0.28, 0.23, 0.76, 14]} />
              <meshStandardMaterial color={bin.color} roughness={0.4} metalness={0.2} />
            </mesh>
            {/* Lid */}
            <mesh position={[0, 0.8, 0]}>
              <cylinderGeometry args={[0.3, 0.3, 0.07, 14]} />
              <meshStandardMaterial color={bin.color} emissive={bin.glow} emissiveIntensity={0.4} roughness={0.3} />
            </mesh>
            {/* Opening slot */}
            <mesh position={[0, 0.85, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.04, 10]} />
              <meshStandardMaterial color="#111" />
            </mesh>
            {/* Color stripe */}
            <mesh position={[0, 0.38, 0.24]}>
              <planeGeometry args={[0.34, 0.2]} />
              <meshStandardMaterial color={bin.glow} emissive={bin.glow} emissiveIntensity={0.5} />
            </mesh>
            <Text position={[0, 0.98, 0.24]} fontSize={0.11} color={bin.glow} anchorX="center" fontWeight={700}>
              {bin.label}
            </Text>
            <pointLight color={bin.glow} intensity={0.3} distance={1.2} position={[0, 0.6, 0]} />
          </group>
        );
      })}

      {/* Animated person */}
      <SortingPerson />

      {/* Narration quote */}
      <Html position={[0, 2.3, -1.42]} transform occlude center>
        <div style={{
          width: 260, fontFamily: 'Inter, sans-serif', textAlign: 'center',
          background: 'rgba(20,83,45,0.92)', borderRadius: 10, padding: '8px 12px',
          border: '1px solid #4ade80', boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
        }}>
          <div style={{ fontSize: '0.68rem', color: '#bbf7d0', lineHeight: 1.6, fontStyle: 'italic' }}>
            🎤 "Trier les déchets permet de recycler<br/>et de protéger notre planète."
          </div>
        </div>
      </Html>

      <pointLight color="#a3e635" intensity={0.5} distance={4} position={[0, 1.5, 0]} />
    </group>
  );
}

/* ── Transport Zone Interactive Panel ── */
function TransportZone({ position }) {
  const [choice, setChoice] = useState(null); // null | 'car' | 'bike' | 'bus' | 'tram'
  const [hov, setHov] = useState(false);

  const TRANSPORTS = [
    { id: 'car',  icon: '🚗', label: 'Voiture',  color: '#ef4444', effect: 'pollution' },
    { id: 'bus',  icon: '🚌', label: 'Bus éco',  color: '#f59e0b', effect: 'neutral'   },
    { id: 'bike', icon: '🚲', label: 'Vélo',     color: '#22c55e', effect: 'green'     },
    { id: 'tram', icon: '🚊', label: 'Tramway',  color: '#3b82f6', effect: 'green'     },
  ];

  const RESULTS = {
    pollution: {
      title: '😷 Pollution en hausse !',
      msg: 'La voiture thermique émet ~120g CO₂/km. La congestion augmente de 40% les émissions en ville. La qualité de l\'air se dégrade.',
      bg: 'linear-gradient(135deg,#fee2e2,#fecaca)',
      border: '#ef4444',
      sky: '#c0392b',
    },
    neutral: {
      title: '🚌 Bon choix !',
      msg: 'Un bus électrique transporte 50 personnes avec 10x moins d\'émissions par passager qu\'une voiture solo. La ville respire mieux.',
      bg: 'linear-gradient(135deg,#fef9c3,#fde68a)',
      border: '#f59e0b',
      sky: '#d97706',
    },
    green: {
      title: '🌿 Ville verte !',
      msg: choice === 'bike'
        ? 'Le vélo = 0 émission, −30% congestion, +15% santé publique. Les pistes cyclables réduisent les accidents de 50%.'
        : 'Le tramway moderne consomme 3x moins d\'énergie qu\'une voiture. Il peut transporter 200 passagers sans embouteillages.',
      bg: 'linear-gradient(135deg,#dcfce7,#bbf7d0)',
      border: '#22c55e',
      sky: '#16a34a',
    },
  };

  const result = choice ? RESULTS[TRANSPORTS.find(t => t.id === choice).effect] : null;

  return (
    <group position={position}>
      {/* Zone floor */}
      <Box args={[5.5, 0.08, 4]} position={[0, 0.04, 0]}>
        <meshStandardMaterial color="#1e3a5f" roughness={0.5} />
      </Box>

      {/* Zone border glow */}
      <Box args={[5.7, 0.04, 4.2]} position={[0, 0.02, 0]}>
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.4} roughness={0.2} />
      </Box>

      {/* Title sign */}
      <Box args={[4.5, 0.6, 0.08]} position={[0, 1.5, -1.9]}>
        <meshStandardMaterial color="#1e3a5f" roughness={0.3} metalness={0.5} />
      </Box>
      <Text position={[0, 1.5, -1.85]} fontSize={0.22} color="#60a5fa" anchorX="center" fontWeight={700}>
        🚦 TRANSPORT INTELLIGENT — MOBILITÉ DURABLE
      </Text>

      {/* Bike lane strip */}
      <Box args={[5.5, 0.05, 0.35]} position={[0, 0.09, 0.8]}>
        <meshStandardMaterial color="#22c55e" roughness={0.8} />
      </Box>
      <Text position={[0, 0.15, 0.8]} fontSize={0.13} color="white" anchorX="center">🚲 PISTE CYCLABLE</Text>

      {/* Tram rail */}
      {[-0.15, 0.15].map((x, i) => (
        <Box key={i} args={[5.5, 0.04, 0.06]} position={[x, 0.09, -0.5]}>
          <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.9} />
        </Box>
      ))}
      <Text position={[0, 0.15, -0.5]} fontSize={0.13} color="#93c5fd" anchorX="center">🚊 RAIL TRAMWAY</Text>

      {/* Interactive HTML panel */}
      <Html position={[0, 2.8, -1.9]} transform occlude center>
        <div style={{
          width: 340, fontFamily: 'Inter, sans-serif',
          background: 'white', borderRadius: 14,
          boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
          overflow: 'hidden', border: '2px solid #3b82f6',
        }}>
          <div style={{ background: 'linear-gradient(135deg,#1e3a5f,#2563eb)', padding: '10px 14px' }}>
            <div style={{ color: 'white', fontWeight: 700, fontSize: '0.85rem' }}>🎯 Choisis ton transport</div>
            <div style={{ color: '#93c5fd', fontSize: '0.7rem', marginTop: 2 }}>Quel impact sur ta ville ?</div>
          </div>

          {!choice ? (
            <div style={{ padding: '12px 14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                {TRANSPORTS.map(t => (
                  <button key={t.id} onClick={() => setChoice(t.id)} style={{
                    background: `${t.color}18`, border: `2px solid ${t.color}`,
                    borderRadius: 10, padding: '10px 6px', cursor: 'pointer',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                    transition: 'transform 0.15s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <span style={{ fontSize: '1.6rem' }}>{t.icon}</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: t.color }}>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ padding: '12px 14px', background: result.bg }}>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1e293b', marginBottom: 6 }}>{result.title}</div>
              <div style={{ fontSize: '0.72rem', color: '#334155', lineHeight: 1.55, marginBottom: 10 }}>{result.msg}</div>
              <button onClick={() => setChoice(null)} style={{
                background: result.border, color: 'white', border: 'none',
                borderRadius: 8, padding: '6px 14px', cursor: 'pointer',
                fontSize: '0.72rem', fontWeight: 700,
              }}>
                ↩ Réessayer
              </button>
            </div>
          )}
        </div>
      </Html>

      {/* Sky color indicator */}
      {choice && (
        <Sphere args={[0.35, 16, 16]} position={[2.2, 1.2, 0]}>
          <meshStandardMaterial
            color={result.sky}
            emissive={result.sky}
            emissiveIntensity={0.6}
            roughness={0.2}
          />
        </Sphere>
      )}
      {choice && (
        <Text position={[2.2, 1.75, 0]} fontSize={0.14} color={result.sky} anchorX="center">
          {TRANSPORTS.find(t => t.id === choice).effect === 'pollution' ? '😷 Air pollué' : '🌿 Air pur'}
        </Text>
      )}

      <pointLight color="#3b82f6" intensity={0.6} distance={4} position={[0, 2, 0]} />
    </group>
  );
}

const CAR_PATH = [
  [-7, 0.08, 3], [-4, 0.08, 3], [0, 0.08, 3], [4, 0.08, 3], [7, 0.08, 3],
  [7, 0.08, 0], [7, 0.08, -3], [4, 0.08, -3], [0, 0.08, -3], [-4, 0.08, -3],
  [-7, 0.08, -3], [-7, 0.08, 0], [-7, 0.08, 3],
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
      <IoTBuilding position={[-5.5, 0, -5.5]} onClick={() => setActiveInteraction(INFO.smart)} />
      <SolarBuilding position={[5.5, 0, -5.5]} onClick={() => setActiveInteraction(INFO.solar)} />

      {/* ── GREEN WELLNESS ZONE ── */}
      <GreenWellnessZone position={[2.5, 0.07, 0]} onInfo={() => setActiveInteraction(INFO.green)} />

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

      {/* ── RECYCLING ZONE — corner front-right ── */}
      <RecyclingZone position={[7.5, 0, 7.5]} />

      {/* ── TRANSPORT ZONE ── */}
      <TransportZone position={[-10.5, 0.08, 0]} />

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
            { icon: "🚌", label: "Bâtiment IoT", val: "−25% eau", color: "#0077aa" },
            { icon: "🌳", label: "Espace vert", val: "−4°C local", color: "#2d7a2d" },
            { icon: "🌱", label: "Jardin / Toit vert", val: "+biodiversité", color: "#16a34a" },
            { icon: "☀️", label: "Solaire", val: "80% énergie", color: "#cc8800" },
            { icon: "💧", label: "Station eau", val: "−40% pertes", color: "#0099cc" },
            { icon: "🚲", label: "Vélo / Tramway", val: "0 émission", color: "#22c55e" },
            { icon: "♻️", label: "Tri des déchets", val: "−60% déchets", color: "#84cc16" },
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
