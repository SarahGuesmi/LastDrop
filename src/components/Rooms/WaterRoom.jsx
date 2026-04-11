import { Text, RoundedBox, Html } from "@react-three/drei";
import RoomShell from "../RoomShell";
import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
function WaterDrop({ position, scale = 1, color = "#22b7e8" }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, -0.08, 0]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.12, 0]} rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.16, 0.28, 20]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function PipeLine({ points, color = "#5d8ea8" }) {
  return (
    <group>
      {points.map((p, i) => {
        if (i === points.length - 1) return null;
        const a = points[i];
        const b = points[i + 1];
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        const length = Math.sqrt(dx * dx + dy * dy);
        const angle = Math.atan2(dy, dx);

        return (
          <mesh
            key={i}
            position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.03]}
            rotation={[0, 0, angle]}
          >
          </mesh>
        );
      })}

      {points.map((p, i) => (
        <mesh key={i} position={[p[0], p[1], 0.04]}>
          <circleGeometry args={[0.05, 18]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </group>
  );
}

function AnimatedWaterDot({ path, speed = 0.45, color = "#38d5ff" }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current || path.length < 2) return;

    const t = (state.clock.elapsedTime * speed) % (path.length - 1);
    const i = Math.floor(t);
    const localT = t - i;

    const a = path[i];
    const b = path[i + 1];

    ref.current.position.x = a[0] + (b[0] - a[0]) * localT;
    ref.current.position.y = a[1] + (b[1] - a[1]) * localT;
  });

  return (
    <mesh ref={ref} position={[0, 0, 0.06]}>
      <circleGeometry args={[0.04, 18]} />
      <meshBasicMaterial color={color} />
    </mesh>
  );
}

function MiniPerson({ position = [0, 0, 0], color = "#657887", scale = 1 }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.25, 0.04]}>
        <circleGeometry args={[0.06, 18]} />
        <meshStandardMaterial color="#d7b08b" />
      </mesh>
      <mesh position={[0, 0.06, 0.03]}>
        <boxGeometry args={[0.11, 0.2, 0.05]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[-0.05, -0.13, 0.03]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[0.035, 0.16, 0.04]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0.05, -0.13, 0.03]} rotation={[0, 0, -0.15]}>
        <boxGeometry args={[0.035, 0.16, 0.04]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

/* ─────────────────────────────────────────────
   Floor + walls
───────────────────────────────────────────── */
function MuseumFloorAndWalls() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[26, 26]} />
        <meshStandardMaterial color="#e9e1d2" roughness={0.95} />      </mesh>

      <mesh position={[0, 3, -10]}>
        <boxGeometry args={[18, 6, 0.2]} />
        <meshStandardMaterial color="#f4fbff" />      </mesh>

      <mesh position={[-10, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[18, 6, 0.2]} />
        <meshStandardMaterial color="#f4f4f1" />
      </mesh>

      <mesh position={[10, 3, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[18, 6, 0.2]} />
        <meshStandardMaterial color="#eef8fc" />      </mesh>
    </group>
  );
}

/* ─────────────────────────────────────────────
   Lights
───────────────────────────────────────────── */
function CeilingSpots() {
  const spots = [
    [-6, 6, -6],
    [0, 6, -6],
    [6, 6, -6],
    [-6, 6, 0],
    [0, 6, 0],
    [6, 6, 0],
    [-6, 6, 6],
    [0, 6, 6],
    [6, 6, 6],
  ];

  return (
    <>
      {spots.map((p, i) => (
        <spotLight
          key={i}
          position={p}
          angle={0.32}
          penumbra={0.5}
          intensity={0.32}
          castShadow={false}
          color="#ffffff"
        />
      ))}

      {spots.map((p, i) => (
        <mesh key={`lamp-${i}`} position={[p[0], 5.95, p[2]]}>
          <cylinderGeometry args={[0.05, 0.05, 0.18, 12]} />
          <meshStandardMaterial color="#2b2b2b" />
        </mesh>
      ))}
    </>
  );
}

/* ─────────────────────────────────────────────
   Main poster
───────────────────────────────────────────── */
function MainOdd6Poster({ position = [0, 2.8, -9.75] }) {
  const dropRef = useRef();

  useFrame((state) => {
    if (dropRef.current) {
      dropRef.current.position.y = 0.95 + Math.sin(state.clock.elapsedTime * 1.3) * 0.04;
    }
  });

  return (
    <group position={position}>
      <RoundedBox args={[7.2, 4.6, 0.15]} radius={0.04} smoothness={4} position={[0, 0, -0.08]}>
        <meshStandardMaterial color="#d2b48c" />
      </RoundedBox>

      <RoundedBox args={[6.9, 4.3, 0.04]} radius={0.03} smoothness={4}>
        <meshStandardMaterial color="#f8f6ef" />
      </RoundedBox>

      <Text
        position={[0, 1.85, 0.05]}
        fontSize={0.16}
        color="#153d59"
        anchorX="center"
        fontWeight={800}
        maxWidth={5.8}
        textAlign="center"
      >
        OBJECTIF DE DÉVELOPPEMENT DURABLE 6 :
      </Text>

      <Text
        position={[0, 1.52, 0.05]}
        fontSize={0.21}
        color="#1aa8d8"
        anchorX="center"
        fontWeight={900}
        maxWidth={5.8}
        textAlign="center"
      >
        EAU PROPRE ET ASSAINISSEMENT
      </Text>

      <group ref={dropRef}>
        <WaterDrop position={[-2.2, 0.95, 0.05]} scale={1.25} />
      </group>
      <WaterDrop position={[-1.75, 1.17, 0.05]} scale={0.5} color="#84ddff" />

      <group position={[0.1, 0.3, 0.06]}>
        <RoundedBox args={[1.1, 1.35, 0.08]} radius={0.03} smoothness={4}>
          <meshStandardMaterial color="#19a7d7" />
        </RoundedBox>

        <Text position={[0, 0.24, 0.08]} fontSize={0.18} color="#fff" anchorX="center" fontWeight={900}>
          6
        </Text>

        <Text
          position={[0, 0.0, 0.08]}
          fontSize={0.065}
          color="#fff"
          anchorX="center"
          maxWidth={0.9}
          textAlign="center"
          fontWeight={800}
        >
          EAU PROPRE ET ASSAINISSEMENT
        </Text>

        <WaterDrop position={[0, -0.35, 0.09]} scale={0.45} color="#ffffff" />
      </group>

      <PipeLine points={[[-1.9, 0.9], [-1.1, 0.9], [-1.1, 0.3], [-0.4, 0.3], [-0.4, 0.95], [0.1, 0.95]]} />
      <PipeLine points={[[1.7, 1.05], [1.1, 1.05], [1.1, 0.5], [0.65, 0.5], [0.65, 0.3]]} color="#72af8d" />
      <PipeLine points={[[-1.3, -0.35], [-0.6, -0.35], [-0.6, -0.95], [0.15, -0.95], [0.15, -0.42]]} />
      <PipeLine points={[[1.4, -0.2], [0.95, -0.2], [0.95, -0.78], [0.4, -0.78]]} color="#72af8d" />

      <AnimatedWaterDot path={[[-1.9, 0.9], [-1.1, 0.9], [-1.1, 0.3], [-0.4, 0.3], [-0.4, 0.95], [0.1, 0.95]]} />
      <AnimatedWaterDot path={[[1.7, 1.05], [1.1, 1.05], [1.1, 0.5], [0.65, 0.5], [0.65, 0.3]]} color="#43d7ff" />

      <MiniPerson position={[-2.2, -0.45, 0.06]} />
      <MiniPerson position={[2.0, 0.8, 0.06]} color="#7ab78f" />
      <MiniPerson position={[1.55, -0.55, 0.06]} scale={0.9} />

      <mesh position={[-1.55, -1.45, 0.03]}>
        <planeGeometry args={[2.15, 0.55]} />
        <meshStandardMaterial color="#79d8ff" />
      </mesh>
      <mesh position={[1.2, -1.45, 0.03]}>
        <planeGeometry args={[2.5, 0.55]} />
        <meshStandardMaterial color="#9fd6ae" />
      </mesh>
      <mesh position={[0, -1.62, 0.04]}>
        <planeGeometry args={[3.7, 0.22]} />
        <meshStandardMaterial color="#4cb3e1" />
      </mesh>

      <Text position={[-1.9, 0.22, 0.06]} fontSize={0.085} color="#1c3544" anchorX="center" maxWidth={1.25} textAlign="center" fontWeight={700}>
        Garantir l’accès universel et équitable à l’eau potable
      </Text>

      <Text position={[-1.45, -0.28, 0.06]} fontSize={0.085} color="#1c3544" anchorX="center" maxWidth={1.1} textAlign="center" fontWeight={700}>
        Améliorer la qualité de l’eau
      </Text>

      <Text position={[1.9, 0.48, 0.06]} fontSize={0.085} color="#1c3544" anchorX="center" maxWidth={1.15} textAlign="center" fontWeight={700}>
        Améliorer l’accès à l’assainissement
      </Text>

      <Text position={[1.65, -0.1, 0.06]} fontSize={0.085} color="#1c3544" anchorX="center" maxWidth={1.15} textAlign="center" fontWeight={700}>
        Réduire les risques pour la santé
      </Text>
    </group>
  );
}

/* ─────────────────────────────────────────────
   Water cycle
───────────────────────────────────────────── */
function WaterCyclePanel({ position = [-7.2, 2.4, -5.8] }) {
  const cloudRef = useRef();
  const sunRef = useRef();
  const rainRef = useRef([]);
  const vaporRef = useRef([]);
  const riverRef = useRef();
  const [soundOn, setSoundOn] = useState(true);
  const startedRef = useRef(false);

  const { startLoop, stopAll } = useWaterSound();

  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!startedRef.current && soundOn) {
        startedRef.current = true;
        startLoop();
      }
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction);
    window.addEventListener("keydown", handleFirstInteraction);

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      stopAll();
    };
  }, [soundOn]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (cloudRef.current) {
      cloudRef.current.position.x = 0.45 + Math.sin(t * 0.45) * 0.12;
      const s = 1 + Math.sin(t * 1.2) * 0.02;
      cloudRef.current.scale.set(s, s, s);
    }

    if (sunRef.current) {
      sunRef.current.rotation.z = t * 0.2;
      const s = 1 + Math.sin(t * 1.5) * 0.04;
      sunRef.current.scale.set(s, s, s);
    }

    if (riverRef.current) {
      riverRef.current.material.opacity = 0.82 + Math.sin(t * 2) * 0.08;
    }

    rainRef.current.forEach((drop, i) => {
      if (!drop) return;
      const speed = 0.7 + i * 0.05;
      drop.position.y = 0.38 - ((t * speed + i * 0.12) % 0.85);
    });

    vaporRef.current.forEach((v, i) => {
      if (!v) return;
      v.position.y = -0.42 + ((t * 0.28 + i * 0.16) % 0.4);
      v.material.opacity = 0.18 + Math.sin(t * 2 + i) * 0.05;
    });
  });

  const toggleSound = () => {
    if (soundOn) {
      stopAll();
      setSoundOn(false);
    } else {
      startLoop();
      setSoundOn(true);
    }
  };

  return (
    <group position={position}>
      {/* panneau principal */}
      <RoundedBox args={[3.9, 3.05, 0.1]} radius={0.05} smoothness={5}>
        <meshBasicMaterial color="#ffffff" />
      </RoundedBox>

      {/* fond ciel */}
      <mesh position={[0, 0.5, 0.04]}>
        <planeGeometry args={[3.45, 1.25]} />
        <meshBasicMaterial color="#d8f1ff" />
      </mesh>

      {/* fond sol */}
      <mesh position={[0, -0.63, 0.04]}>
        <planeGeometry args={[3.45, 0.95]} />
        <meshBasicMaterial color="#eaf7e3" />
      </mesh>

      {/* soleil */}
      <group ref={sunRef} position={[1.22, 1.0, 0.06]}>
        <mesh>
          <circleGeometry args={[0.14, 28]} />
          <meshBasicMaterial color="#ffd54f" />
        </mesh>

        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.22, Math.sin(angle) * 0.22, 0]}
              rotation={[0, 0, angle]}
            >
              <boxGeometry args={[0.03, 0.12, 0.01]} />
              <meshBasicMaterial color="#f4c842" />
            </mesh>
          );
        })}
      </group>

      {/* nuage amélioré */}
      <group ref={cloudRef} position={[0.42, 0.72, 0.06]}>
        <mesh position={[-0.22, 0.0, 0]}>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh position={[0.0, 0.06, 0]}>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh position={[0.22, 0.0, 0]}>
          <sphereGeometry args={[0.16, 20, 20]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh position={[-0.05, -0.05, -0.01]}>
          <sphereGeometry args={[0.22, 20, 20]} />
          <meshBasicMaterial color="#dfe6eb" />
        </mesh>
      </group>

      {/* pluie */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (rainRef.current[i] = el)}
          position={[0.08 + i * 0.09, 0.22, 0.06]}
          rotation={[0, 0, 0.14]}
        >
          <boxGeometry args={[0.015, 0.12, 0.01]} />
          <meshBasicMaterial color="#5ac8fa" />
        </mesh>
      ))}

      {/* montagne */}
     <mesh position={[-0.98, -0.2, 0.06]}>
  <coneGeometry args={[0.36, 0.72, 4]} />
  <meshBasicMaterial color="#4caf50" /> {/* vert */}
</mesh>


      {/* sommet un peu plus clair */}
<mesh position={[-0.98, 0.05, 0.07]}>
  <coneGeometry args={[0.18, 0.25, 4]} />
  <meshBasicMaterial color="#81c784" />
</mesh>

      {/* rivière */}
      <mesh ref={riverRef} position={[0.28, -0.34, 0.06]} rotation={[0, 0, -0.08]}>
        <boxGeometry args={[1.6, 0.09, 0.01]} />
        <meshBasicMaterial color="#18a8e0" transparent opacity={0.86} />
      </mesh>

      {/* petits reflets eau */}
      <mesh position={[-0.08, -0.3, 0.07]}>
        <circleGeometry args={[0.04, 16]} />
        <meshBasicMaterial color="#7fe3ff" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0.58, -0.38, 0.07]}>
        <circleGeometry args={[0.035, 16]} />
        <meshBasicMaterial color="#7fe3ff" transparent opacity={0.45} />
      </mesh>

      {/* vapeur */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (vaporRef.current[i] = el)}
          position={[-0.22 + i * 0.09, -0.42, 0.06]}
        >
          <sphereGeometry args={[0.035, 10, 10]} />
          <meshBasicMaterial color="#bdefff" transparent opacity={0.18} />
        </mesh>
      ))}

      {/* textes */}
      <Text
        position={[0, 1.2, 0.07]}
        fontSize={0.13}
        color="#25a7d9"
        anchorX="center"
        fontWeight={800}
      >
        CYCLE DE L'EAU
      </Text>

      <Text
        position={[-0.28, 0.04, 0.07]}
        fontSize={0.06}
        color="#20a4b8"
        anchorX="center"
      >
        Évaporation
      </Text>

      <Text
        position={[0.82, 0.44, 0.07]}
        fontSize={0.06}
        color="#27a7df"
        anchorX="center"
      >
        Précipitation
      </Text>

      <Text
        position={[0.35, -0.56, 0.07]}
        fontSize={0.06}
        color="#43a047"
        anchorX="center"
      >
        Ruissellement
      </Text>

      <Text
        position={[0, -1.12, 0.07]}
        fontSize={0.075}
        color="#5f7380"
        anchorX="center"
        maxWidth={3.2}
        textAlign="center"
      >
        L'eau s'évapore sous l'effet du soleil, forme des nuages, retombe en pluie,
        puis rejoint les rivières, les sols et les réserves naturelles.
      </Text>

      {/* bouton son */}
      <group position={[0, -1.43, 0.07]} onClick={toggleSound}>
        <RoundedBox args={[1.45, 0.25, 0.04]} radius={0.05} smoothness={4}>
          <meshBasicMaterial color={soundOn ? "#32bfb4" : "#9aa8b0"} />
        </RoundedBox>

        <Text
          position={[0, 0, 0.04]}
          fontSize={0.07}
          color="#ffffff"
          anchorX="center"
          fontWeight={700}
        >
          {soundOn ? "🔊 Son de l'eau" : "🔇 Son coupé"}
        </Text>
      </group>
    </group>
  );
}

function useWaterSound() {
  const ctxRef = useRef(null);
  const stopFnsRef = useRef([]);
  const activeRef = useRef(false);

  const getCtx = () => {
    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctxRef.current;
  };

  const stopAll = () => {
    stopFnsRef.current.forEach((fn) => {
      try {
        fn();
      } catch (e) {}
    });
    stopFnsRef.current = [];
    activeRef.current = false;
  };

  const startLoop = () => {
    if (activeRef.current) return;
    activeRef.current = true;

    const ctx = getCtx();
    if (ctx.state === "suspended") ctx.resume();

    // Bruit d'eau doux
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.frequency.value = 420;
    bandpass.Q.value = 0.9;

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 700;

    const gain = ctx.createGain();
    gain.gain.value = 0.03;

    source.connect(bandpass);
    bandpass.connect(lowpass);
    lowpass.connect(gain);
    gain.connect(ctx.destination);

    source.start();

    stopFnsRef.current.push(() => {
      source.stop();
      gain.disconnect();
    });
  };

  return { startLoop, stopAll };
}

/* ─────────────────────────────────────────────
   Impact panel
───────────────────────────────────────────── */

/* ─────────────────────────────────────────────
   Eco gesture
───────────────────────────────────────────── */
function BeforeAfterWaterPanel({ position = [0, 2.0, 7.2] }) {
  return (
    <group position={position}>
      {/* panneau principal */}
      <RoundedBox args={[4.6, 2.8, 0.08]} radius={0.05} smoothness={5}>
        <meshBasicMaterial color="#ffffff" />
      </RoundedBox>

      {/* titre */}
      <Text
        position={[0, 1.08, 0.06]}
        fontSize={0.12}
        color="#0d5f89"
        anchorX="center"
        fontWeight={800}
      >
        AVANT / APRÈS
      </Text>

      {/* séparation centrale */}
      <mesh position={[0, 0.05, 0.055]}>
        <planeGeometry args={[0.04, 1.95]} />
        <meshBasicMaterial color="#dce8ee" />
      </mesh>

      {/* ===================== GAUCHE : SANS EAU PROPRE ===================== */}
      <mesh position={[-1.15, 0.05, 0.05]}>
        <planeGeometry args={[2.1, 1.95]} />
        <meshBasicMaterial color="#f8e9df" />
      </mesh>

      <Text
        position={[-1.15, 0.78, 0.06]}
        fontSize={0.1}
        color="#d6612e"
        anchorX="center"
        fontWeight={800}
      >
        SANS EAU PROPRE
      </Text>

      {/* robinet sale */}
      <mesh position={[-1.45, 0.2, 0.06]}>
        <boxGeometry args={[0.42, 0.09, 0.05]} />
        <meshBasicMaterial color="#8d6e63" />
      </mesh>

      <mesh position={[-1.24, 0.03, 0.06]}>
        <boxGeometry args={[0.08, 0.32, 0.05]} />
        <meshBasicMaterial color="#8d6e63" />
      </mesh>

      <mesh position={[-1.58, 0.34, 0.06]} rotation={[0, 0, 0.28]}>
        <boxGeometry args={[0.2, 0.06, 0.05]} />
        <meshBasicMaterial color="#6d4c41" />
      </mesh>

      {/* eau sale */}
      {Array.from({ length: 4 }).map((_, i) => (
        <mesh key={i} position={[-1.24, -0.18 - i * 0.12, 0.06]}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color="#8b5a2b" />
        </mesh>
      ))}

      {/* personne triste */}
      <Text
        position={[-0.72, -0.02, 0.07]}
        fontSize={0.22}
        anchorX="center"
      >
        😢
      </Text>

      {/* sol sec */}
      <mesh position={[-0.82, -0.38, 0.06]}>
        <coneGeometry args={[0.18, 0.35, 4]} />
        <meshBasicMaterial color="#c89d6b" />
      </mesh>

      <Text
        position={[-1.15, -0.76, 0.06]}
        fontSize={0.072}
        color="#6a5547"
        anchorX="center"
        maxWidth={1.8}
        textAlign="center"
      >
        Eau rare, hygiène difficile et santé en danger.
      </Text>

      {/* ===================== DROITE : AVEC EAU PROPRE ===================== */}
      <mesh position={[1.15, 0.05, 0.05]}>
        <planeGeometry args={[2.1, 1.95]} />
        <meshBasicMaterial color="#e6f7ff" />
      </mesh>

      <Text
        position={[1.15, 0.78, 0.06]}
        fontSize={0.1}
        color="#2aa8d8"
        anchorX="center"
        fontWeight={800}
      >
        AVEC EAU PROPRE
      </Text>

      {/* robinet propre */}
      <mesh position={[0.82, 0.2, 0.06]}>
        <boxGeometry args={[0.42, 0.09, 0.05]} />
        <meshBasicMaterial color="#90a4ae" />
      </mesh>

      <mesh position={[1.03, 0.03, 0.06]}>
        <boxGeometry args={[0.08, 0.32, 0.05]} />
        <meshBasicMaterial color="#90a4ae" />
      </mesh>

      <mesh position={[0.69, 0.34, 0.06]} rotation={[0, 0, -0.28]}>
        <boxGeometry args={[0.2, 0.06, 0.05]} />
        <meshBasicMaterial color="#78909c" />
      </mesh>

      {/* goutte propre */}
      <mesh position={[1.03, -0.2, 0.06]}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshBasicMaterial color="#4fc3f7" />
      </mesh>

      {/* personne heureuse */}
      <Text
        position={[1.45, -0.02, 0.07]}
        fontSize={0.22}
        anchorX="center"
      >
        😊
      </Text>

      {/* nature / santé */}
      <mesh position={[1.48, -0.32, 0.06]}>
        <circleGeometry args={[0.16, 20]} />
        <meshBasicMaterial color="#81c784" />
      </mesh>

      <mesh position={[1.0, -0.33, 0.06]}>
        <circleGeometry args={[0.12, 20]} />
        <meshBasicMaterial color="#9bdcf5" />
      </mesh>

      <Text
        position={[1.15, -0.76, 0.06]}
        fontSize={0.072}
        color="#42606d"
        anchorX="center"
        maxWidth={1.8}
        textAlign="center"
      >
        Santé, agriculture, propreté et vie meilleure.
      </Text>

      {/* message central */}
      <Text
        position={[0, 0.48, 0.07]}
        fontSize={0.075}
        color="#0d5f89"
        anchorX="center"
        fontWeight={700}
      >
        L'eau propre change tout
      </Text>
    </group>
  );
}
function WaterParticles() {
  const ref = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    ref.current.forEach((p, i) => {
      if (!p) return;
      p.position.y = (Math.sin(t + i) * 0.5) + 1;
      p.position.x += Math.sin(t * 0.3 + i) * 0.002;
    });
  });

  return (
    <group>
      {Array.from({ length: 25 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (ref.current[i] = el)}
          position={[Math.random() * 6 - 3, 1, Math.random() * 6 - 3]}
        >
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#7fe3ff" transparent opacity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/* ─────────────────────────────────────────────
   World map panel
───────────────────────────────────────────── */
function WorldMapPanel({ position = [-6.8, 1.9, 2.8] }) {
  const countries = [
    { name: "USA", pos: [-1.35, 0.35, 0.09], color: "#e53935" },
    { name: "Brésil", pos: [-0.95, -0.15, 0.09], color: "#f4b400" },
    { name: "France", pos: [-0.25, 0.42, 0.09], color: "#43a047" },
    { name: "Égypte", pos: [0.0, 0.08, 0.09], color: "#f4b400" },
      { name: "Tunisie", pos: [0.2, 0.18, 0.09], color: "#f4b400" }, 
      { name: "Canada", pos: [-1.45, 0.55, 0.09], color: "#43a047" },
    { name: "Inde", pos: [0.42, 0.28, 0.09], color: "#43a047" },
    { name: "Australie", pos: [1.35, -0.58, 0.09], color: "#43a047" },
  ];

  return (
    <group position={position}>
      {/* panneau */}
      <RoundedBox args={[4.3, 2.85, 0.08]} radius={0.04} smoothness={4}>
        <meshBasicMaterial color="#ffffff" />
      </RoundedBox>

      {/* titre */}
      <Text
        position={[0, 1.1, 0.06]}
        fontSize={0.11}
        color="#0b6aa5"
        anchorX="center"
        anchorY="middle"
      >
        CARTE DU MONDE — ÉTAT DE L'EAU
      </Text>

      {/* fond carte */}
      <mesh position={[0, 0.1, 0.04]}>
        <planeGeometry args={[3.75, 1.95]} />
        <meshBasicMaterial color="#e8f4fb" />
      </mesh>

      {/* points + noms */}
      {countries.map((c, i) => (
        <group key={i} position={c.pos}>
          <mesh>
            <circleGeometry args={[0.06, 24]} />
            <meshBasicMaterial color={c.color} />
          </mesh>

          <Text
            position={[0, 0.11, 0.01]}
            fontSize={0.03}
            color="#1f2f38"
            anchorX="center"
            anchorY="middle"
          >
            {c.name}
          </Text>
        </group>
      ))}

      {/* légende fond blanc */}
      <mesh position={[0, -1.03, 0.05]}>
        <planeGeometry args={[3.7, 0.42]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      <Text
        position={[-1.55, -0.95, 0.06]}
        fontSize={0.055}
        color="#3f5562"
        anchorX="left"
        anchorY="middle"
      >
        Légende :
      </Text>

      {/* rouge */}
      <mesh position={[-1.2, -1.1, 0.06]}>
        <boxGeometry args={[0.1, 0.1, 0.02]} />
        <meshBasicMaterial color="#e53935" />
      </mesh>
      <Text
        position={[-0.95, -1.1, 0.06]}
        fontSize={0.045}
        color="#43545f"
        anchorX="left"
        anchorY="middle"
      >
        Accès difficile à l'eau
      </Text>

      {/* jaune */}
      <mesh position={[0.02, -1.1, 0.06]}>
        <boxGeometry args={[0.1, 0.1, 0.02]} />
        <meshBasicMaterial color="#f4b400" />
      </mesh>
      <Text
        position={[0.27, -1.1, 0.06]}
        fontSize={0.045}
        color="#43545f"
        anchorX="left"
        anchorY="middle"
      >
        Accès limité à l'eau
      </Text>

      {/* vert */}
      <mesh position={[1.25, -1.1, 0.06]}>
        <boxGeometry args={[0.1, 0.1, 0.02]} />
        <meshBasicMaterial color="#43a047" />
      </mesh>
      <Text
        position={[1.5, -1.1, 0.06]}
        fontSize={0.045}
        color="#43545f"
        anchorX="left"
        anchorY="middle"
      >
        Bon accès à l'eau
      </Text>
    </group>
  );
}

/* ─────────────────────────────────────────────
   Decorative center basin
───────────────────────────────────────────── */
function CenterBasin({ position = [0, 0.45, 1.7] }) {
  const waterRef = useRef();
  const dropRef = useRef();
  const bubblesRef = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    // effet eau (vague)
    if (waterRef.current) {
      waterRef.current.material.opacity = 0.75 + Math.sin(t * 2) * 0.05;
    }

    // goutte animation
    if (dropRef.current) {
      dropRef.current.position.y = 0.7 + Math.sin(t * 2) * 0.08;

      const scale = 0.6 + Math.sin(t * 3) * 0.05;
      dropRef.current.scale.set(scale, scale, scale);
    }

    // bulles
    bubblesRef.current.forEach((b, i) => {
      if (!b) return;

      b.position.y = 0.5 + ((t * 0.5 + i * 0.3) % 0.6);
      b.material.opacity = 0.3 + Math.sin(t * 2 + i) * 0.2;
    });
  });

  return (
    <group position={position}>
      {/* structure bassin */}
      <RoundedBox args={[3.4, 0.5, 2.2]} radius={0.05}>
        <meshStandardMaterial color="#eaeaea" />
      </RoundedBox>

      {/* eau */}
      <mesh
        ref={waterRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.27, 0]}
      >
        <planeGeometry args={[2.7, 1.5]} />
        <meshStandardMaterial
          color="#6fd6ff"
          emissive="#6fd6ff"
          emissiveIntensity={0.3}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* bulles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (bubblesRef.current[i] = el)}
          position={[-1 + i * 0.4, 0.5, 0.05]}
        >
          <sphereGeometry args={[0.05, 10, 10]} />
          <meshStandardMaterial
            color="#bdefff"
            transparent
            opacity={0.3}
          />
        </mesh>
      ))}

      {/* goutte principale */}
      <group ref={dropRef} position={[0, 0.7, 0]}>
        <WaterDrop scale={0.7} />
      </group>

      {/* glow lumière */}
      <pointLight position={[0, 1, 0]} intensity={1} color="#5fd4ff" />

      {/* texte */}
      <Text
        position={[0, 1.2, 0]}
        fontSize={0.12}
        color="#0d5f89"
        anchorX="center"
        fontWeight={800}
      >
        EAU = VIE 💧
      </Text>

      <Text
        position={[0, 0.95, 0]}
        fontSize={0.07}
        color="#4f6470"
        anchorX="center"
        maxWidth={2.8}
        textAlign="center"
      >
        Sans eau, aucune vie n’est possible sur Terre.
      </Text>
    </group>
  );
}

/* ─────────────────────────────────────────────
   Small info pedestals
───────────────────────────────────────────── */
function SmallInfoPedestal({ position, title, value, color = "#22b7e8" }) {
  return (
    <group position={position}>
      <RoundedBox args={[1.4, 1.3, 1.1]} radius={0.03} smoothness={4}>
        <meshStandardMaterial color="#ffffff" />
      </RoundedBox>

      <mesh position={[0, 0.48, 0.04]}>
        <boxGeometry args={[1.1, 0.18, 0.04]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <Text position={[0, 0.48, 0.08]} fontSize={0.075} color="#fff" anchorX="center" fontWeight={800}>
        {title}
      </Text>

      <Text position={[0, 0.05, 0.08]} fontSize={0.2} color={color} anchorX="center" fontWeight={900}>
        {value}
      </Text>
    </group>
  );
}

/* ─────────────────────────────────────────────
   Quiz
───────────────────────────────────────────── */
const QUIZ_QUESTIONS = [
  {
    q: "Quel geste aide à économiser l’eau ?",
    choices: ["Laisser couler", "Fermer le robinet", "Oublier les fuites"],
    correct: 1,
    explanation: "Fermer le robinet permet de réduire le gaspillage d’eau.",
  },
  {
    q: "Quel secteur utilise beaucoup d’eau douce ?",
    choices: ["L’agriculture", "Les jeux vidéo", "Le cinéma"],
    correct: 0,
    explanation: "L’agriculture consomme une grande partie de l’eau douce mondiale.",
  },
  {
    q: "Pourquoi l’assainissement est-il important ?",
    choices: ["Pour la santé publique", "Pour changer la météo", "Pour faire plus de bruit"],
    correct: 0,
    explanation: "L’assainissement améliore l’hygiène et protège la santé.",
  },
];

function QuizPanel({ position = [7.1, 2.5, -5.8] }) {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  const handleAnswer = (idx) => {
    if (!started || answered !== null || done) return;

    const ok = idx === q.correct;
    setAnswered(idx);

    if (ok) setScore((s) => s + 1);

    setTimeout(() => {
      if (current < QUIZ_QUESTIONS.length - 1) {
        setCurrent((c) => c + 1);
        setAnswered(null);
      } else {
        setDone(true);
      }
    }, 1400);
  };

  const resetQuiz = () => {
    setStarted(false);
    setCurrent(0);
    setAnswered(null);
    setScore(0);
    setDone(false);
  };

  const getChoiceColor = (i) => {
    if (answered === null) return "#eef4f7";
    if (i === q.correct) return "#d9f4df";
    if (i === answered) return "#fde0e0";
    return "#eef4f7";
  };

  return (
    <group position={position}>
      {/* panneau principal */}
      <RoundedBox args={[4.2, 3.0, 0.08]} radius={0.05} smoothness={5}>
        <meshBasicMaterial color="#ffffff" />
      </RoundedBox>

      {/* titre */}
      <Text
        position={[0, 1.1, 0.06]}
        fontSize={0.11}
        color="#12a0cf"
        anchorX="center"
        anchorY="middle"
        fontWeight={800}
      >
        QUIZ INTERACTIF
      </Text>

      {!started ? (
        <>
          <Text
            position={[0, 0.38, 0.06]}
            fontSize={0.18}
            color="#22323b"
            anchorX="center"
            anchorY="middle"
            maxWidth={3.1}
            textAlign="center"
            fontWeight={800}
          >
            Testez vos connaissances 💧
          </Text>

          <group position={[0, -0.22, 0.05]} onClick={() => setStarted(true)}>
            <RoundedBox args={[1.55, 0.48, 0.06]} radius={0.08} smoothness={4}>
              <meshBasicMaterial color="#12a7d8" />
            </RoundedBox>
            <Text
              position={[0, 0, 0.05]}
              fontSize={0.1}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              fontWeight={800}
            >
              Commencer
            </Text>
          </group>
        </>
      ) : done ? (
        <>
          <Text
            position={[0, 0.48, 0.06]}
            fontSize={0.24}
            color="#12a0cf"
            anchorX="center"
          >
            {score === QUIZ_QUESTIONS.length ? "🏆" : "💧"}
          </Text>

          <Text
            position={[0, 0.1, 0.06]}
            fontSize={0.16}
            color="#22323b"
            anchorX="center"
            fontWeight={800}
          >
            Score : {score}/{QUIZ_QUESTIONS.length}
          </Text>

          <Text
            position={[0, -0.28, 0.06]}
            fontSize={0.1}
            color="#4f6470"
            anchorX="center"
            maxWidth={3.1}
            textAlign="center"
          >
            {score === QUIZ_QUESTIONS.length
              ? "Excellent !"
              : "Bravo, vous avez terminé le quiz."}
          </Text>

          <group position={[0, -0.92, 0.05]} onClick={resetQuiz}>
            <RoundedBox args={[1.55, 0.42, 0.06]} radius={0.08} smoothness={4}>
              <meshBasicMaterial color="#12a7d8" />
            </RoundedBox>
            <Text
              position={[0, 0, 0.05]}
              fontSize={0.09}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              fontWeight={800}
            >
              Rejouer
            </Text>
          </group>
        </>
      ) : (
        <>
          <Text
            position={[0, 0.78, 0.06]}
            fontSize={0.08}
            color="#12a0cf"
            anchorX="center"
            fontWeight={700}
          >
            Question {current + 1}/{QUIZ_QUESTIONS.length}
          </Text>

          <Text
            position={[0, 0.45, 0.06]}
            fontSize={0.11}
            color="#22323b"
            anchorX="center"
            anchorY="middle"
            maxWidth={3.25}
            textAlign="center"
            fontWeight={700}
          >
            {q.q}
          </Text>

          {q.choices.map((choice, i) => {
            const y = 0.02 - i * 0.5;

            return (
              <group key={i} position={[0, y, 0.05]} onClick={() => handleAnswer(i)}>
                <RoundedBox args={[3.2, 0.34, 0.05]} radius={0.06} smoothness={4}>
                  <meshBasicMaterial color={getChoiceColor(i)} />
                </RoundedBox>

                <Text
                  position={[0, 0, 0.05]}
                  fontSize={0.085}
                  color="#24323a"
                  anchorX="center"
                  anchorY="middle"
                  maxWidth={2.9}
                  textAlign="center"
                >
                  {choice}
                </Text>
              </group>
            );
          })}
        </>
      )}
    </group>
  );
}
function AmbientDrops() {
  const refs = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.current.forEach((p, i) => {
      if (!p) return;
      p.position.y = 1.2 + Math.sin(t + i) * 0.35;
      p.position.x += Math.sin(t * 0.2 + i) * 0.0008;
    });
  });

  return (
    <group>
      {Array.from({ length: 18 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (refs.current[i] = el)}
          position={[
            (Math.random() - 0.5) * 10,
            1.5 + Math.random() * 1.5,
            (Math.random() - 0.5) * 8,
          ]}
        >
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshBasicMaterial color="#9be7ff" transparent opacity={0.45} />
        </mesh>
      ))}
    </group>
  );
}


function InteractiveFaucet({ position = [0, 1.15, 5.8] }) {
  const [open, setOpen] = useState(true);
  const dropsRef = useRef([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    dropsRef.current.forEach((drop, i) => {
      if (!drop) return;

      if (open) {
        drop.visible = true;
        drop.position.y = -0.1 - ((t * 0.9 + i * 0.18) % 0.7);
      } else {
        drop.visible = false;
      }
    });
  });

  return (
    <group position={position}>
      <RoundedBox args={[3.2, 2.2, 0.08]} radius={0.05} smoothness={5}>
        <meshBasicMaterial color="#ffffff" />
      </RoundedBox>

      <Text
        position={[0, 0.82, 0.06]}
        fontSize={0.11}
        color="#0d5f89"
        anchorX="center"
        fontWeight={800}
      >
        ROBINET INTERACTIF
      </Text>

      {/* corps du robinet */}
      <mesh position={[-0.2, 0.15, 0.06]}>
        <boxGeometry args={[0.9, 0.16, 0.08]} />
        <meshStandardMaterial color="#9aa7af" metalness={0.5} roughness={0.3} />
      </mesh>

      <mesh position={[0.18, -0.05, 0.06]}>
        <boxGeometry args={[0.15, 0.42, 0.08]} />
        <meshStandardMaterial color="#9aa7af" metalness={0.5} roughness={0.3} />
      </mesh>

      <mesh position={[-0.48, 0.35, 0.06]} rotation={[0, 0, open ? 0.35 : -0.35]}>
        <boxGeometry args={[0.42, 0.08, 0.08]} />
        <meshStandardMaterial color="#7f8c95" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* eau */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (dropsRef.current[i] = el)}
          position={[0.18, -0.15 - i * 0.1, 0.06]}
        >
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color="#5fd4ff" transparent opacity={0.8} />
        </mesh>
      ))}

      {/* bouton */}
      <group position={[0, -0.82, 0.05]} onClick={() => setOpen((v) => !v)}>
        <RoundedBox args={[1.45, 0.36, 0.05]} radius={0.08} smoothness={4}>
          <meshBasicMaterial color={open ? "#e53935" : "#2fb463"} />
        </RoundedBox>
        <Text
          position={[0, 0, 0.045]}
          fontSize={0.08}
          color="#ffffff"
          anchorX="center"
          fontWeight={800}
        >
          {open ? "Fermer le robinet" : "Ouvrir le robinet"}
        </Text>
      </group>

      <Text
        position={[0, -0.45, 0.06]}
        fontSize={0.075}
        color="#51626c"
        anchorX="center"
        maxWidth={2.5}
        textAlign="center"
      >
        Cliquez pour voir la différence entre gaspillage et économie.
      </Text>
    </group>
  );
}
/* ─────────────────────────────────────────────
   Main room
───────────────────────────────────────────── */
export default function WaterRoom() {
  return (
    <RoomShell size={[24, 7, 24]}>
      <color attach="background" args={["#dff4ff"]} />
      <fog attach="fog" args={["#dff4ff", 16, 34]} />
<InteractiveFaucet position={[0, 1.5, 5.9]} />
      <ambientLight intensity={1.0} color="#f6fdff" />
      <directionalLight position={[6, 8, 5]} intensity={1.2} color="#ffffff" castShadow={false} />
      <directionalLight position={[-6, 7, 2]} intensity={0.65} color="#d9f3ff" />
      <pointLight position={[0, 6, 0]} intensity={0.55} color="#bfefff" />
      <AmbientDrops />
      <MuseumFloorAndWalls />
      <CeilingSpots />

      {/* grand mur principal */}
      <MainOdd6Poster position={[0, 2.8, -9.75]} />
      <BeforeAfterWaterPanel position={[6.3, 1.8, 2.8]} />
      {/* coin gauche */}
      <WaterCyclePanel position={[-7.1, 2.45, -5.7]} />

  
      {/* carte du monde */}
      <WorldMapPanel position={[-6.6, 1.95, 2.9]} />


      {/* bassin central */}
      <CenterBasin position={[0, 0.45, 1.8]} />
      <WaterParticles />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
  <circleGeometry args={[2.2, 40]} />
  <meshBasicMaterial color="#dff5fb" />
</mesh>

<Text
  position={[0, 0.02, 0]}
  rotation={[-Math.PI / 2, 0, 0]}
  fontSize={0.4}
  color="#1aa8d8"
  anchorX="center"
>
  ODD 6 💧
</Text>
      
      {/* quiz */}
      <QuizPanel position={[7.1, 2.55, -5.7]} />

      {/* titre salle */}
      <Text
        position={[0, 5.35, -6.5]}
        fontSize={0.18}
        color="#0d5f89"
        anchorX="center"
        fontWeight={800}
      >
        SALLE ODD 6 — EAU PROPRE ET ASSAINISSEMENT
      </Text>
    </RoomShell>
  );
}