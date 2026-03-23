import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box, Cylinder, Sphere, Html, Torus } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";
import RoomShell from "../RoomShell";

/* ── Animated water flow ── */
function WaterFlow({ from, to, color = "#0099cc", speed = 1 }) {
  const ref = useRef();
  const t = useRef(0);
  useFrame((_, dt) => {
    t.current = (t.current + dt * speed) % 1;
    if (ref.current) {
      const pos = new THREE.Vector3().lerpVectors(
        new THREE.Vector3(...from),
        new THREE.Vector3(...to),
        t.current
      );
      ref.current.position.copy(pos);
    }
  });
  const dir = new THREE.Vector3(...to).sub(new THREE.Vector3(...from));
  const len = dir.length();
  const mid = new THREE.Vector3(...from).lerp(new THREE.Vector3(...to), 0.5);

  return (
    <group>
      {/* Pipe */}
      <mesh position={mid.toArray()} rotation={[
        0,
        Math.atan2(dir.x, dir.z),
        Math.atan2(dir.y, Math.sqrt(dir.x * dir.x + dir.z * dir.z))
      ]}>
        <cylinderGeometry args={[0.06, 0.06, len, 8]} />
        <meshStandardMaterial color="#aaaaaa" roughness={0.3} metalness={0.7} transparent opacity={0.5} />
      </mesh>
      {/* Moving droplet */}
      <mesh ref={ref}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

/* ── Water cycle diagram ── */
function WaterCycle({ position }) {
  const cloudRef = useRef();
  useFrame((state) => {
    if (cloudRef.current) {
      cloudRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group position={position}>
      {/* Background panel */}
      <Box args={[9, 5.5, 0.12]} position={[0, 2.75, 0]}>
        <meshStandardMaterial color="#e8f4ff" roughness={0.8} />
      </Box>
      {/* Title */}
      <Text position={[0, 5.1, 0.1]} fontSize={0.3} color="#003366" anchorX="center" fontWeight={700}>
        LE CYCLE DE L'EAU
      </Text>

      {/* Sky */}
      <Box args={[8.8, 2, 0.08]} position={[0, 4.5, 0.07]}>
        <meshStandardMaterial color="#87ceeb" roughness={1} />
      </Box>
      {/* Ground */}
      <Box args={[8.8, 1.2, 0.08]} position={[0, 0.6, 0.07]}>
        <meshStandardMaterial color="#4a7a3a" roughness={1} />
      </Box>
      {/* Underground */}
      <Box args={[8.8, 0.8, 0.08]} position={[0, 0.1, 0.06]}>
        <meshStandardMaterial color="#8b6914" roughness={1} />
      </Box>

      {/* Cloud */}
      <group ref={cloudRef} position={[0, 4.4, 0.15]}>
        {[[-0.5, 0], [0, 0.2], [0.5, 0], [1, 0.1], [-1, 0.1]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0]}>
            <sphereGeometry args={[0.35 + i * 0.05, 8, 8]} />
            <meshStandardMaterial color="white" roughness={1} />
          </mesh>
        ))}
      </group>

      {/* Mountain */}
      <mesh position={[-3, 1.5, 0.1]}>
        <coneGeometry args={[1.2, 2, 6]} />
        <meshStandardMaterial color="#888888" roughness={0.9} />
      </mesh>
      <mesh position={[-3, 2.3, 0.11]}>
        <coneGeometry args={[0.5, 0.8, 6]} />
        <meshStandardMaterial color="white" roughness={1} />
      </mesh>

      {/* River */}
      <Box args={[3, 0.15, 0.08]} position={[1, 1.15, 0.1]} rotation={[0, 0, -0.1]}>
        <meshStandardMaterial color="#0099cc" roughness={0} metalness={0.1} transparent opacity={0.8} />
      </Box>

      {/* Labels */}
      {[
        { text: "COLLECTE", pos: [-3.5, 0.8, 0.2], color: "#0055aa" },
        { text: "TRAITEMENT", pos: [0, 0.8, 0.2], color: "#007744" },
        { text: "RECYCLAGE", pos: [3.5, 0.8, 0.2], color: "#cc6600" },
      ].map(l => (
        <Text key={l.text} position={l.pos} fontSize={0.22} color={l.color} anchorX="center" fontWeight={700}>
          {l.text}
        </Text>
      ))}

      {/* Arrows */}
      {[
        { from: [-3.5, 1.2, 0.2], to: [0, 1.2, 0.2] },
        { from: [0, 1.2, 0.2], to: [3.5, 1.2, 0.2] },
      ].map((a, i) => (
        <WaterFlow key={i} from={a.from} to={a.to} color="#0099cc" speed={0.8} />
      ))}

      {/* Rain drops */}
      {[-1, 0, 1].map((x, i) => (
        <WaterFlow key={`rain-${i}`} from={[x, 4.0, 0.2]} to={[x, 1.5, 0.2]} color="#44aaff" speed={0.6 + i * 0.2} />
      ))}
    </group>
  );
}

/* ── Filtration column ── */
function FiltrationColumn({ position, onClick }) {
  const [active, setActive] = useState(false);
  const waterRef = useRef();

  useFrame((state) => {
    if (waterRef.current && active) {
      waterRef.current.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  return (
    <group
      position={position}
      onClick={() => { setActive(!active); onClick(active); }}
      onPointerOver={() => document.body.style.cursor = 'pointer'}
      onPointerOut={() => document.body.style.cursor = 'auto'}
    >
      {/* Glass tube */}
      <Cylinder args={[0.35, 0.35, 3, 16]} position={[0, 1.5, 0]}>
        <meshStandardMaterial color="#aaddff" transparent opacity={0.25} roughness={0} metalness={0.2} />
      </Cylinder>
      {/* Filter layers */}
      {[
        { y: 0.4, color: "#888888", label: "Gravier" },
        { y: 0.8, color: "#cccccc", label: "Sable" },
        { y: 1.2, color: "#ffffff", label: "Charbon actif" },
      ].map((l, i) => (
        <group key={i}>
          <Cylinder args={[0.33, 0.33, 0.25, 16]} position={[0, l.y, 0]}>
            <meshStandardMaterial color={l.color} roughness={0.9} />
          </Cylinder>
          <Text position={[0.5, l.y, 0]} fontSize={0.14} color="#555" anchorX="left">{l.label}</Text>
        </group>
      ))}
      {/* Water level */}
      <Cylinder ref={waterRef} args={[0.32, 0.32, active ? 1.2 : 0.1, 16]} position={[0, active ? 2.1 : 1.6, 0]}>
        <meshStandardMaterial color={active ? "#0099cc" : "#8b6914"} transparent opacity={0.7} roughness={0} />
      </Cylinder>
      {/* Top funnel */}
      <mesh position={[0, 3.1, 0]}>
        <coneGeometry args={[0.5, 0.4, 16, 1, true]} />
        <meshStandardMaterial color="#aaaaaa" roughness={0.3} metalness={0.7} side={2} />
      </mesh>
      {/* Base */}
      <Cylinder args={[0.4, 0.4, 0.15, 16]} position={[0, 0.07, 0]}>
        <meshStandardMaterial color="#888" roughness={0.4} metalness={0.6} />
      </Cylinder>
      <Text position={[0, -0.2, 0]} fontSize={0.2} color="#0099cc" anchorX="center" fontWeight={700}>
        FILTRER L'EAU
      </Text>
      <Text position={[0, -0.45, 0]} fontSize={0.14} color="#888" anchorX="center">
        {active ? "✅ Eau purifiée !" : "Cliquer pour activer"}
      </Text>
      {active && <pointLight color="#0099cc" intensity={2} distance={3} position={[0, 1.5, 0]} />}
    </group>
  );
}

/* ── Quiz ── */
const QUIZ_QUESTIONS = [
  {
    q: "Combien de litres d'eau consomme une personne par jour en France ?",
    choices: ["50L", "150L", "290L", "500L"],
    correct: 2,
    explanation: "En France, la consommation moyenne est de 150L/jour par personne (eau du robinet). En comptant l'eau virtuelle des produits consommés, c'est 3 000L/jour !"
  },
  {
    q: "Quel secteur consomme le plus d'eau douce dans le monde ?",
    choices: ["Industrie (22%)", "Agriculture (70%)", "Usage domestique (8%)", "Énergie (15%)"],
    correct: 1,
    explanation: "L'agriculture consomme 70% de l'eau douce mondiale, principalement pour l'irrigation. Produire 1kg de bœuf nécessite 15 000 litres d'eau !"
  },
  {
    q: "Combien de temps faut-il pour qu'une goutte d'eau de pluie recharge une nappe phréatique ?",
    choices: ["Quelques heures", "Quelques jours", "Des mois à des années", "Des siècles"],
    correct: 2,
    explanation: "L'eau met des mois à des années pour s'infiltrer jusqu'aux nappes phréatiques. Certaines nappes fossiles ont mis des milliers d'années à se former et ne se rechargent plus."
  },
];

function Quiz({ position }) {
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = QUIZ_QUESTIONS[current];

  // ── Start screen ──
  if (!started) {
    return (
      <Html position={position} center transform occlude distanceFactor={6}>
        <div style={{
          width: 320, background: 'white', borderRadius: 16,
          padding: '2rem', fontFamily: 'Inter, sans-serif',
          boxShadow: '0 8px 30px rgba(0,0,0,0.14)',
          border: '2px solid #0099cc', textAlign: 'center',
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: 12 }}>💧</div>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', color: '#0099cc', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8 }}>
            Quiz — ODD 6
          </div>
          <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#003366', marginBottom: 8 }}>
            Testez vos connaissances sur l'eau
          </div>
          <div style={{ fontSize: '0.8rem', color: '#666', lineHeight: 1.6, marginBottom: 20 }}>
            3 questions · Résultats immédiats<br />Apprenez en jouant !
          </div>
          <button
            onClick={() => setStarted(true)}
            style={{
              background: '#0099cc', color: 'white', border: 'none',
              padding: '11px 28px', borderRadius: 10, cursor: 'pointer',
              fontFamily: 'Orbitron, sans-serif', fontSize: '0.78rem',
              letterSpacing: '0.12em', boxShadow: '0 4px 14px rgba(0,153,204,0.35)',
              transition: 'all 0.2s',
            }}
            onMouseOver={e => e.currentTarget.style.background = '#007aaa'}
            onMouseOut={e => e.currentTarget.style.background = '#0099cc'}
          >
            PRENDRE LE QUIZ →
          </button>
        </div>
      </Html>
    );
  }

  const handleAnswer = (idx) => {
    if (answered !== null) return;
    setAnswered(idx);
    if (idx === q.correct) setScore(s => s + 1);
    setTimeout(() => {
      if (current < QUIZ_QUESTIONS.length - 1) {
        setCurrent(c => c + 1);
        setAnswered(null);
      } else {
        setDone(true);
      }
    }, 2500);
  };

  return (
    <Html position={position} center transform occlude distanceFactor={6}>
      <div style={{
        width: 340, background: 'white', border: '1px solid #e0e0e0',
        borderRadius: 14, padding: '1.4rem', fontFamily: 'Inter, sans-serif',
        boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
      }}>
        <div style={{ fontSize: '0.6rem', color: '#0099cc', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 8, fontWeight: 700 }}>
          QUIZ — Question {done ? QUIZ_QUESTIONS.length : current + 1}/{QUIZ_QUESTIONS.length}
        </div>
        {done ? (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 8 }}>{score === 3 ? "🏆" : score >= 2 ? "🌟" : "💧"}</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#003366', marginBottom: 8 }}>
              {score}/3 bonnes réponses
            </div>
            <div style={{ fontSize: '0.85rem', color: '#555', lineHeight: 1.6 }}>
              {score === 3 ? "Excellent ! Vous êtes un expert de l'eau !" : score >= 2 ? "Très bien ! Vous connaissez les enjeux de l'eau." : "Continuez à apprendre — l'eau est précieuse !"}
            </div>
            <button onClick={() => { setCurrent(0); setAnswered(null); setScore(0); setDone(false); }}
              style={{ marginTop: 12, background: '#0099cc', color: 'white', border: 'none', padding: '8px 20px', borderRadius: 8, cursor: 'pointer', fontFamily: 'Orbitron, sans-serif', fontSize: '0.7rem' }}>
              REJOUER
            </button>
          </div>
        ) : (
          <>
            <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#222', marginBottom: 14, lineHeight: 1.5 }}>
              {q.q}
            </div>
            {q.choices.map((c, i) => {
              const isCorrect = i === q.correct;
              const isChosen  = i === answered;
              let bg = '#f8f8f8', border = '#e0e0e0', color = '#333';
              if (answered !== null) {
                if (isCorrect) { bg = '#e8f4e8'; border = '#007744'; color = '#007744'; }
                else if (isChosen) { bg = '#fce8e8'; border = '#cc2200'; color = '#cc2200'; }
              }
              return (
                <button key={i} onClick={() => handleAnswer(i)} style={{
                  display: 'block', width: '100%', padding: '9px 12px', marginBottom: 6,
                  background: bg, border: `1px solid ${border}`, borderRadius: 8,
                  cursor: answered !== null ? 'default' : 'pointer',
                  fontSize: '0.82rem', color, textAlign: 'left', fontFamily: 'Inter, sans-serif',
                  transition: 'all 0.2s',
                }}>
                  {c}
                </button>
              );
            })}
            {answered !== null && (
              <div style={{ marginTop: 8, padding: '8px 10px', background: '#f0f8ff', borderRadius: 8, fontSize: '0.78rem', color: '#0055aa', lineHeight: 1.5 }}>
                💡 {q.explanation}
              </div>
            )}
          </>
        )}
      </div>
    </Html>
  );
}

export default function WaterRoom() {
  const { changeScene, setActiveInteraction } = useMuseum();
  const [filterActive, setFilterActive] = useState(false);

  return (
    <RoomShell size={[22, 6, 22]}>
      <ambientLight intensity={0.8} color="#e8f4ff" />
      <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
      {[-7, 0, 7].map((x, i) => (
        <spotLight key={i} position={[x, 5.8, -3]} angle={0.45} penumbra={0.5} intensity={1.1} castShadow color="#e8f4ff" />
      ))}

      {/* ── WALL TITLE ── */}
      <Text position={[0, 5.5, -10.8]} fontSize={0.42} color="#0099cc" anchorX="center" letterSpacing={0.08} fontWeight={900}>
        ODD 6 — EAU PROPRE ET ASSAINISSEMENT
      </Text>
      <Text position={[0, 4.9, -10.8]} fontSize={0.2} color="#555" anchorX="center" maxWidth={18} textAlign="center">
        Le cycle de l'eau · Filtration · Quiz interactif · Solutions technologiques
      </Text>

      {/* ── WATER CYCLE DIAGRAM ── */}
      <group position={[-4, 0, -7]}>
        <WaterCycle position={[0, 0, 0]} />
      </group>

      {/* ── FILTRATION COLUMN ── */}
      <group position={[5, 0, -5]}>
        <FiltrationColumn
          position={[0, 0, 0]}
          onClick={(wasActive) => {
            setFilterActive(!wasActive);
            if (!wasActive) {
              setActiveInteraction({
                title: "Filtration de l'eau",
                body: "La filtration par couches successives (gravier → sable → charbon actif) élimine 99% des bactéries et impuretés. Cette technique est utilisée dans les pays en développement pour purifier l'eau de rivière. Une installation coûte 50€ et peut servir 100 personnes pendant 10 ans."
              });
            }
          }}
        />
      </group>

      {/* ── QUIZ ── */}
      <Quiz position={[-5, 2.2, -2]} />

      {/* ── EXHIBIT PEDESTALS ── */}
      {[
        { pos: [5, 0, 3], icon: "🌊", title: "DESSALEMENT", color: "#0055aa",
          info: { title: "Dessalement par osmose inverse", body: "Les usines de dessalement modernes produisent de l'eau potable à partir de l'eau de mer. L'Arabie Saoudite couvre 70% de ses besoins ainsi. Les nouvelles membranes réduisent l'énergie nécessaire de 60%. Singapour dessale 30% de son eau." } },
        { pos: [5, 0, 7], icon: "♻️", title: "RECYCLAGE", color: "#007744",
          info: { title: "Recyclage des eaux usées", body: "Singapour recycle 95% de ses eaux usées en eau potable (NEWater). Israël réutilise 87% de ses eaux usées pour l'agriculture. En Europe, seulement 2,4% des eaux usées sont recyclées. Le potentiel est immense." } },
        { pos: [-5, 0, 7], icon: "🌧️", title: "COLLECTE PLUIE", color: "#6644aa",
          info: { title: "Récupération des eaux pluviales", body: "Un toit de 100m² peut collecter 50 000L d'eau par an. Les systèmes de récupération réduisent la consommation d'eau potable de 40%. Au Bangladesh, 4 millions de personnes dépendent de cette technique." } },
      ].map((ex, i) => (
        <group
          key={i}
          position={ex.pos}
          onClick={() => setActiveInteraction(ex.info)}
          onPointerOver={() => document.body.style.cursor = 'pointer'}
          onPointerOut={() => document.body.style.cursor = 'auto'}
        >
          <Box args={[1.8, 0.9, 1.8]} position={[0, 0.45, 0]} castShadow>
            <meshStandardMaterial color="#e8e8e8" roughness={0.3} metalness={0.1} />
          </Box>
          <Box args={[1.8, 0.06, 1.8]} position={[0, 0.93, 0]}>
            <meshStandardMaterial color={ex.color} roughness={0.2} />
          </Box>
          <Text position={[0, 1.4, 0]} fontSize={0.5} anchorX="center">{ex.icon}</Text>
          <Text position={[0, 0.6, 0.93]} fontSize={0.15} color="#222" anchorX="center" maxWidth={1.6} textAlign="center">{ex.title}</Text>
          <Text position={[0, -0.15, 0]} fontSize={0.13} color="#0099cc" anchorX="center">Cliquer →</Text>
        </group>
      ))}

    </RoomShell>
  );
}
