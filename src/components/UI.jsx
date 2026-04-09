import { useState } from "react";
import { useMuseum, SCENES } from "../context/MuseumContext";

const SCENE_LABELS = {
  [SCENES.HALL]:          "Extérieur — Hall d'entrée",
  [SCENES.HALL_INTERIOR]: "Hall Intérieur — Choisissez une salle",
  [SCENES.ROOM_CITY]:     "Salle 1 — ODD 11 · Ville Durable",
  [SCENES.ROOM_CLIMATE]:  "Salle 2 — ODD 13 · Sécheresse & Climat",
  [SCENES.ROOM_WATER]:    "Salle 3 — ODD 6 · L'Eau Invisible",
  [SCENES.ROOM_QUIZ]:     "Salle 4 — Que feriez-vous ?",
  [SCENES.FINAL]:         "Salle 5 — Conclusion & Engagement",
};

const MINIMAP = [
  { scene: SCENES.HALL,          label: "🏛",  color: "#555555" },
  { scene: SCENES.HALL_INTERIOR, label: "🚪",  color: "#886644" },
  { scene: SCENES.ROOM_CITY,     label: "🏙",  color: "#007744" },
  { scene: SCENES.ROOM_CLIMATE,  label: "🌡",  color: "#cc4400" },
  { scene: SCENES.ROOM_WATER,    label: "💧",  color: "#0099cc" },
  { scene: SCENES.ROOM_QUIZ,     label: "❓",  color: "#8844cc" },
  { scene: SCENES.FINAL,         label: "⭐",  color: "#cc8800" },
];

/* ── Navigation guide modal ── */
function NavGuide({ onClose }) {
  const KeyBox = ({ children, wide }) => (
    <div style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      minWidth: wide ? 52 : 32, height: 32, padding: '0 8px',
      background: 'white', border: '1px solid #ccc',
      borderRadius: 6, fontSize: '0.78rem', fontWeight: 600, color: '#333',
      boxShadow: '0 2px 0 #bbb', margin: '2px',
    }}>
      {children}
    </div>
  );

  const Section = ({ title, children, desc }) => (
    <div style={{ textAlign: 'center' }}>
      <div style={{ marginBottom: 8 }}>{children}</div>
      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#222', marginBottom: 4 }}>{title}</div>
      <div style={{ fontSize: '0.72rem', color: '#666', lineHeight: 1.5, maxWidth: 160 }}>{desc}</div>
    </div>
  );

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 200, fontFamily: 'Inter, sans-serif',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(12px)',
        borderRadius: 18, padding: '2rem 2.4rem', width: 'min(680px, 95vw)',
        boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
        border: '1px solid rgba(255,255,255,0.8)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.6rem' }}>
          <div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#111' }}>Contrôles de Navigation</div>
            <div style={{ fontSize: '0.72rem', color: '#888', marginTop: 2 }}>Apprenez à vous déplacer dans le musée</div>
          </div>
          <button onClick={onClose} style={{
            background: 'none', border: '1px solid #ddd', borderRadius: 8,
            width: 32, height: 32, cursor: 'pointer', fontSize: '1rem', color: '#555',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>✕</button>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.6rem', marginBottom: '1.4rem' }}>
          <Section title="Se déplacer" desc="Avancez, reculez et déplacez-vous latéralement dans le musée.">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <KeyBox>↑</KeyBox>
              <div style={{ display: 'flex', gap: 2 }}>
                <KeyBox>←</KeyBox><KeyBox>↓</KeyBox><KeyBox>→</KeyBox>
              </div>
              <div style={{ fontSize: '0.7rem', color: '#999', margin: '4px 0' }}>ou</div>
              <div style={{ display: 'flex', gap: 2 }}>
                <KeyBox>Z</KeyBox><KeyBox>Q</KeyBox><KeyBox>S</KeyBox><KeyBox>D</KeyBox>
              </div>
            </div>
          </Section>

          <Section title="Regarder" desc="Maintenez le clic gauche et bougez la souris pour orienter votre vue.">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ fontSize: '2rem' }}>🖱️</div>
              <div style={{ fontSize: '0.72rem', color: '#555', textAlign: 'center' }}>
                Clic gauche +<br />déplacer la souris
              </div>
            </div>
          </Section>

          <Section title="Interagir" desc="Cliquez sur les objets, panneaux et boutons pour les activer.">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ fontSize: '2rem' }}>👆</div>
              <KeyBox wide>Clic gauche</KeyBox>
            </div>
          </Section>

          <Section title="Entrer dans une salle" desc="Dans le hall, cliquez sur un bâtiment pour entrer dans la salle.">
            <div style={{ fontSize: '2.2rem' }}>🏛️</div>
          </Section>

          <Section title="Naviguer entre salles" desc="Utilisez les boutons SUIVANT / RETOUR au fond de chaque salle.">
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
              <div style={{ background: '#0099cc', color: 'white', borderRadius: 6, padding: '4px 10px', fontSize: '0.7rem', fontWeight: 700 }}>→</div>
              <div style={{ background: '#888', color: 'white', borderRadius: 6, padding: '4px 10px', fontSize: '0.7rem', fontWeight: 700 }}>←</div>
            </div>
          </Section>

          <Section title="Interagir avec les objets" desc="Approchez-vous des expositions et cliquez pour en savoir plus.">
            <div style={{ fontSize: '2.2rem' }}>🔍</div>
          </Section>
        </div>

        <button onClick={onClose} style={{
          width: '100%', padding: '11px', background: '#003366', color: 'white',
          border: 'none', borderRadius: 10, cursor: 'pointer',
          fontFamily: 'Orbitron, sans-serif', fontSize: '0.8rem', letterSpacing: '0.15em',
        }}>
          COMMENCER LA VISITE
        </button>
      </div>
    </div>
  );
}

export default function UI() {
  const { scene, metrics, activeInteraction, setActiveInteraction, visited, avatar } = useMuseum();
  const [showGuide, setShowGuide] = useState(false);

  if (scene === SCENES.AVATAR) return null;

  return (
    <>
      {showGuide && <NavGuide onClose={() => setShowGuide(false)} />}

      <div className="overlay">
        {/* Title */}
        <div className="museum-title">LAST DROP</div>

        {/* Scene label */}
        <div className="scene-label">{SCENE_LABELS[scene] || ""}</div>

        {/* Avatar name tag */}
        {avatar?.name && (
          <div style={{
            position: 'absolute', top: '1.2rem', left: '1.2rem',
            background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(0,0,0,0.1)',
            borderRadius: 8, padding: '5px 12px',
            fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: '#333',
            display: 'flex', alignItems: 'center', gap: 6,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)', pointerEvents: 'none',
          }}>
            <span style={{ fontSize: '1rem' }}>{avatar.gender === 'F' ? '👧' : '👦'}</span>
            <span style={{ fontWeight: 600 }}>{avatar.name}</span>
          </div>
        )}

        {/* Help button */}
        <button
          onClick={() => setShowGuide(true)}
          style={{
            position: 'absolute', top: '1.2rem', right: '1.2rem',
            background: 'rgba(255,255,255,0.9)', border: '1px solid rgba(0,0,0,0.12)',
            borderRadius: 8, padding: '6px 14px', cursor: 'pointer',
            fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', fontWeight: 600,
            color: '#333', display: 'flex', alignItems: 'center', gap: 6,
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)', pointerEvents: 'auto',
          }}
        >
          <span>❓</span> Aide
        </button>

        {/* Crosshair — only in rooms */}
        {scene !== SCENES.HALL && <div className="crosshair" />}

        {/* Controls hint — compact */}
        <div className="controls-hint">
          <span className="key">Z/W</span>
          <span className="key">Q/A</span>
          <span className="key">S</span>
          <span className="key">D</span>
          <span style={{ fontSize: '0.65rem', color: 'rgba(0,0,0,0.3)', margin: '0 4px' }}>Déplacer</span>
          <span className="key">🖱️ Souris</span>
          <span style={{ fontSize: '0.65rem', color: 'rgba(0,0,0,0.3)', margin: '0 4px' }}>Regarder</span>
          <span className="key">Clic</span>
          <span style={{ fontSize: '0.65rem', color: 'rgba(0,0,0,0.3)' }}>Interagir</span>
        </div>

        {/* Metrics — only in rooms */}
        {scene !== SCENES.HALL && (
          <div className="metrics-panel">
            <div className="metric-item">
              <div className="metric-track">
                <div className="metric-fill" style={{ height: `${metrics.waterLevel}%`, background: 'linear-gradient(to top, #0055aa, #0099cc)' }} />
              </div>
              <div className="metric-label">Eau</div>
            </div>
            <div className="metric-item">
              <div className="metric-track">
                <div className="metric-fill" style={{ height: `${metrics.pollutionLevel}%`, background: 'linear-gradient(to top, #aa2200, #ff4e50)' }} />
              </div>
              <div className="metric-label">Pollution</div>
            </div>
          </div>
        )}

        {/* Interaction panel */}
        {activeInteraction && (
          <div className="interaction-panel">
            <h3>{activeInteraction.title}</h3>
            <p>{activeInteraction.body || activeInteraction.description}</p>
            <button className="btn-close" onClick={() => setActiveInteraction(null)}>
              Fermer
            </button>
          </div>
        )}

        {/* Minimap */}
        <div className="minimap">
          <div className="minimap-title">Plan du musée</div>
          <div className="minimap-grid">
            {MINIMAP.map((r, i) => (
              <div
                key={i}
                className={`minimap-cell ${scene === r.scene ? 'active' : ''}`}
                style={{
                  background: r.scene && visited?.has(r.scene) ? `${r.color}22` : 'transparent',
                  borderColor: scene === r.scene ? r.color : 'rgba(0,0,0,0.1)',
                  color: r.color,
                }}
              >
                {r.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
