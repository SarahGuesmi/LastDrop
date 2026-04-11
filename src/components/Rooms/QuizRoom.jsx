import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Box, Html, Cylinder } from "@react-three/drei";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";
import RoomShell from "../RoomShell";

/* ── Scenario card ── */
const SCENARIOS = [
  {
    id: 1,
    question: "Pour aller au travail (5 km), vous choisissez :",
    icon: "🚗",
    choices: [
      { label: "Voiture seul", icon: "🚗", bad: true,  impact: "Émet 1,2 kg CO₂ et consomme 0,5L d'eau virtuelle par trajet." },
      { label: "Vélo / marche", icon: "🚲", bad: false, impact: "Zéro émission, améliore la santé, réduit les embouteillages de 30%." },
      { label: "Transport en commun", icon: "🚌", bad: false, impact: "Divise les émissions par 6 par rapport à la voiture individuelle." },
    ],
    goodChoices: [1, 2],
  },
  {
    id: 2,
    question: "Vous quittez une pièce, vous :",
    icon: "💡",
    choices: [
      { label: "Laissez la lumière allumée", icon: "💡", bad: true,  impact: "Une ampoule allumée inutilement 8h/jour = 30 kWh/mois gaspillés." },
      { label: "Éteignez la lumière", icon: "🌑", bad: false, impact: "Éteindre les lumières inutilisées réduit la facture d'électricité de 15%." },
      { label: "Installez un détecteur", icon: "🔆", bad: false, impact: "Les détecteurs de présence réduisent la consommation d'éclairage de 40%." },
    ],
    goodChoices: [1, 2],
  },
  {
    id: 3,
    question: "Pour vous hydrater, vous préférez :",
    icon: "🥤",
    choices: [
      { label: "Bouteille plastique", icon: "🥤", bad: true,  impact: "Produit 100g de CO₂ et nécessite 3L d'eau pour fabriquer 1L d'eau en bouteille." },
      { label: "Gourde réutilisable", icon: "🫙", bad: false, impact: "Économise 156 bouteilles/an. Réduit les déchets plastiques de 80%." },
      { label: "Fontaine publique", icon: "⛲", bad: false, impact: "L'eau du robinet coûte 200x moins cher et a un bilan carbone 300x inférieur." },
    ],
    goodChoices: [1, 2],
  },
  {
    id: 4,
    question: "Vous arrosez votre jardin :",
    icon: "🌱",
    choices: [
      { label: "Tuyau d'arrosage", icon: "🚿", bad: true,  impact: "Consomme 1 000L/heure. Arroser en plein soleil = 50% d'évaporation." },
      { label: "Eau de pluie récupérée", icon: "🌧️", bad: false, impact: "Un récupérateur de 500L couvre 50% des besoins d'arrosage estival." },
      { label: "Goutte-à-goutte", icon: "💧", bad: false, impact: "Réduit la consommation d'eau d'arrosage de 70% par rapport au tuyau." },
    ],
    goodChoices: [1, 2],
  },
];

/* ── Animated player figure at the table ── */
function TableFigure({ position, color, isActive }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current && isActive) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 3) * 0.05;
    }
  });
  return (
    <group ref={ref} position={position}>
      {/* Body */}
      <mesh castShadow>
        <boxGeometry args={[0.22, 0.35, 0.18]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#f5c5a3" roughness={0.6} />
      </mesh>
      {isActive && (
        <pointLight color={color} intensity={1.5} distance={1.5} position={[0, 0.5, 0]} />
      )}
    </group>
  );
}

/* ── Round table ── */
function RoundTable({ position }) {
  return (
    <group position={position}>
      {/* Table top */}
      <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.1, 1.1, 0.08, 32]} />
        <meshStandardMaterial color="#c8a96e" roughness={0.4} metalness={0.1} />
      </mesh>
      {/* Table leg */}
      <mesh position={[0, 0.38, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.06, 0.75, 8]} />
        <meshStandardMaterial color="#8b6914" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Base */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 0.08, 16]} />
        <meshStandardMaterial color="#8b6914" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Figures around table */}
      {[0, 1, 2, 3].map((i) => {
        const angle = (i / 4) * Math.PI * 2;
        const r = 1.4;
        return (
          <TableFigure
            key={i}
            position={[Math.sin(angle) * r, 0.85, Math.cos(angle) * r]}
            color={["#3b82f6", "#ef4444", "#22c55e", "#f59e0b"][i]}
            isActive={i === 0}
          />
        );
      })}
    </group>
  );
}

/* ── Scenario card component ── */
function ScenarioCard({ scenario, onAnswer, answered }) {
  return (
    <Html center transform occlude position={[0, 2.8, -5]} distanceFactor={7}>
      <div style={{
        width: 480, background: 'white', borderRadius: 16,
        padding: '1.6rem', fontFamily: 'Inter, sans-serif',
        boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
        border: '1px solid #e0e0e0',
      }}>
        <div style={{ fontSize: '0.6rem', color: '#8844cc', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 8, fontWeight: 700 }}>
          SCÉNARIO {scenario.id} / {SCENARIOS.length}
        </div>
        <div style={{ fontSize: '2rem', marginBottom: 8 }}>{scenario.icon}</div>
        <div style={{ fontSize: '1rem', fontWeight: 700, color: '#222', marginBottom: 16, lineHeight: 1.5 }}>
          {scenario.question}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {scenario.choices.map((c, i) => {
            const isAnswered = answered !== null;
            const isChosen   = answered === i;
            const isGood     = scenario.goodChoices.includes(i);
            let bg = '#f8f8f8', border = '#e0e0e0', color = '#333';
            if (isAnswered) {
              if (isGood)        { bg = '#e8f4e8'; border = '#007744'; color = '#007744'; }
              else if (isChosen) { bg = '#fce8e8'; border = '#cc2200'; color = '#cc2200'; }
            }
            return (
              <button key={i} onClick={() => !isAnswered && onAnswer(i)} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 14px', background: bg, border: `1.5px solid ${border}`,
                borderRadius: 10, cursor: isAnswered ? 'default' : 'pointer',
                fontSize: '0.88rem', color, textAlign: 'left',
                fontFamily: 'Inter, sans-serif', transition: 'all 0.2s',
              }}>
                <span style={{ fontSize: '1.3rem' }}>{c.icon}</span>
                <span style={{ fontWeight: 600 }}>{c.label}</span>
                {isAnswered && isGood && <span style={{ marginLeft: 'auto', fontSize: '0.75rem' }}>✅ Bon choix</span>}
                {isAnswered && isChosen && !isGood && <span style={{ marginLeft: 'auto', fontSize: '0.75rem' }}>❌</span>}
              </button>
            );
          })}
        </div>
        {answered !== null && (
          <div style={{
            marginTop: 12, padding: '10px 14px',
            background: scenario.goodChoices.includes(answered) ? '#e8f4e8' : '#fff8e8',
            borderRadius: 10, fontSize: '0.82rem', lineHeight: 1.6,
            color: '#444', border: `1px solid ${scenario.goodChoices.includes(answered) ? '#007744' : '#cc8800'}`,
          }}>
            💡 {scenario.choices[answered].impact}
          </div>
        )}
      </div>
    </Html>
  );
}

/* ── Score display ── */
function ScoreDisplay({ score, total, onNext, onFinish, isLast }) {
  return (
    <Html center transform occlude position={[0, 1.2, 2]} distanceFactor={6}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 16,
        background: 'white', borderRadius: 12, padding: '12px 20px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontFamily: 'Inter, sans-serif',
        border: '1px solid #e0e0e0',
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#8844cc' }}>{score}/{total}</div>
          <div style={{ fontSize: '0.6rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Score</div>
        </div>
        {isLast ? (
          <button onClick={onFinish} style={{
            background: '#8844cc', color: 'white', border: 'none',
            padding: '8px 18px', borderRadius: 8, cursor: 'pointer',
            fontFamily: 'Orbitron, sans-serif', fontSize: '0.7rem', letterSpacing: '0.1em',
          }}>
            VOIR MON BILAN →
          </button>
        ) : (
          <button onClick={onNext} style={{
            background: '#0099cc', color: 'white', border: 'none',
            padding: '8px 18px', borderRadius: 8, cursor: 'pointer',
            fontFamily: 'Orbitron, sans-serif', fontSize: '0.7rem', letterSpacing: '0.1em',
          }}>
            SUIVANT →
          </button>
        )}
      </div>
    </Html>
  );
}

export default function QuizRoom() {
  const { changeScene, updateMetric, setQuizScore } = useMuseum();
  const [quizStarted, setQuizStarted] = useState(false);
  const [current, setCurrent]   = useState(0);
  const [answered, setAnswered] = useState(null);
  const [score, setScore]       = useState(0);

  const scenario = SCENARIOS[current];
  const isLast   = current === SCENARIOS.length - 1;

  const handleAnswer = (idx) => {
    setAnswered(idx);
    const isGood = scenario.goodChoices.includes(idx);
    if (isGood) {
      setScore(s => s + 1);
      updateMetric('waterLevel',        v => Math.min(100, v + 5));
      updateMetric('pollutionLevel',    v => Math.max(0,   v - 4));
      updateMetric('sustainabilityScore', v => v + 10);
    } else {
      updateMetric('waterLevel',        v => Math.max(0,   v - 3));
      updateMetric('pollutionLevel',    v => Math.min(100, v + 5));
    }
  };

  const handleNext = () => {
    setCurrent(c => c + 1);
    setAnswered(null);
  };

  const handleFinish = () => {
    setQuizScore(score + (answered !== null && scenario.goodChoices.includes(answered) ? 0 : 0));
    changeScene(SCENES.FINAL);
  };

  return (
    <RoomShell size={[22, 6, 22]}>
      <ambientLight intensity={0.85} color="#f8f0ff" />
      <directionalLight position={[5, 8, 5]} intensity={1.4} castShadow />
      {[-6, 0, 6].map((x, i) => (
        <spotLight key={i} position={[x, 5.8, -2]} angle={0.4} penumbra={0.5} intensity={1.0} castShadow color="#f0e8ff" />
      ))}

      {/* ── WALL TITLE ── */}
      <Text position={[0, 5.5, -10.8]} fontSize={0.42} color="#8844cc" anchorX="center" letterSpacing={0.08} fontWeight={900}>
        QUE FERIEZ-VOUS ?
      </Text>
      <Text position={[0, 4.9, -10.8]} fontSize={0.2} color="#555" anchorX="center" maxWidth={18} textAlign="center">
        Choisissez votre action — chaque geste compte pour la planète
      </Text>

      {/* ── PROGRESS BAR — only when quiz started ── */}
      {quizStarted && (
        <group position={[0, 4.4, -10.7]}>
          {SCENARIOS.map((s, i) => (
            <group key={i} position={[(i - 1.5) * 2.2, 0, 0]}>
              <Box args={[1.8, 0.18, 0.05]}>
                <meshStandardMaterial
                  color={i < current ? "#8844cc" : i === current ? "#cc44ff" : "#dddddd"}
                  emissive={i === current ? "#8844cc" : "#000000"}
                  emissiveIntensity={i === current ? 0.5 : 0}
                />
              </Box>
              <Text position={[0, -0.22, 0]} fontSize={0.13} color={i <= current ? "#8844cc" : "#aaa"} anchorX="center">
                {i + 1}
              </Text>
            </group>
          ))}
        </group>
      )}

      {/* ── ROUND TABLE WITH FIGURES ── */}
      <RoundTable position={[0, 0, 2]} />

      {/* ── QUIZ START / SCENARIO CARD ── */}
      {!quizStarted ? (
        <Html center transform occlude position={[0, 2.8, -5]} distanceFactor={7}>
          <div style={{
            width: 360, background: 'white', borderRadius: 18,
            padding: '2.2rem', fontFamily: 'Inter, sans-serif',
            boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
            border: '2px solid #8844cc', textAlign: 'center',
          }}>
            <div style={{ fontSize: '2.8rem', marginBottom: 12 }}>🎯</div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.65rem', color: '#8844cc', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 8 }}>
              Quiz interactif
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#222', marginBottom: 10 }}>
              Que feriez-vous ?
            </div>
            <div style={{ fontSize: '0.82rem', color: '#666', lineHeight: 1.7, marginBottom: 22 }}>
              {SCENARIOS.length} scénarios du quotidien.<br />
              Vos choix influencent votre bilan final.<br />
              Chaque bonne décision compte !
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
              {SCENARIOS.map((_, i) => (
                <div key={i} style={{ width: 10, height: 10, borderRadius: '50%', background: '#8844cc', opacity: 0.3 }} />
              ))}
            </div>
            <button
              onClick={() => setQuizStarted(true)}
              style={{
                background: '#8844cc', color: 'white', border: 'none',
                padding: '12px 32px', borderRadius: 10, cursor: 'pointer',
                fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem',
                letterSpacing: '0.12em', boxShadow: '0 4px 16px rgba(136,68,204,0.4)',
                transition: 'all 0.2s',
              }}
              onMouseOver={e => e.currentTarget.style.background = '#6622aa'}
              onMouseOut={e => e.currentTarget.style.background = '#8844cc'}
            >
              COMMENCER LE QUIZ →
            </button>
          </div>
        </Html>
      ) : (
        <ScenarioCard scenario={scenario} onAnswer={handleAnswer} answered={answered} />
      )}

      {/* ── SCORE + NEXT BUTTON ── */}
      {answered !== null && (
        <ScoreDisplay
          score={score + (scenario.goodChoices.includes(answered) ? 1 : 0)}
          total={SCENARIOS.length}
          onNext={handleNext}
          onFinish={handleFinish}
          isLast={isLast}
        />
      )}

      {/* ── WALL POSTERS ── */}
      {[
        { pos: [-9.8, 3, -4], color: "#0099cc", icon: "💧", text: "1 douche = 60L\n1 bain = 150L" },
        { pos: [-9.8, 3,  2], color: "#007744", icon: "🌱", text: "1 steak = 15 000L\nd'eau virtuelle" },
        { pos: [ 9.8, 3, -4], color: "#cc4400", icon: "🌡", text: "+1.5°C = 500M\nde réfugiés climatiques" },
        { pos: [ 9.8, 3,  2], color: "#8844cc", icon: "♻️", text: "Recycler 1 tonne\nd'alu = 14 000 kWh" },
      ].map((p, i) => (
        <group key={i} position={p.pos} rotation={[0, p.pos[0] < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}>
          <Box args={[2.2, 1.6, 0.06]}>
            <meshStandardMaterial color={`${p.color}22`} roughness={0.8} />
          </Box>
          <Box args={[2.2, 0.08, 0.07]} position={[0, 0.84, 0]}>
            <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={0.4} />
          </Box>
          <Text position={[0, 0.3, 0.04]} fontSize={0.55} anchorX="center">{p.icon}</Text>
          <Text position={[0, -0.25, 0.04]} fontSize={0.16} color="#333" anchorX="center" maxWidth={2} textAlign="center">
            {p.text}
          </Text>
        </group>
      ))}

    </RoomShell>
  );
}
