import { useState, useEffect } from "react";
import { useMuseum, SCENES } from "../context/MuseumContext";

const DROPS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${5 + Math.random() * 90}%`,
  delay: `${Math.random() * 4}s`,
  duration: `${2 + Math.random() * 3}s`,
  size: `${8 + Math.random() * 14}px`,
  opacity: 0.15 + Math.random() * 0.3,
}));

export default function EntranceScreen() {
  const { changeScene } = useMuseum();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="entrance-screen" style={{ opacity: ready ? 1 : 0, transition: 'opacity 1s ease' }}>
      {/* Animated water drops */}
      <style>{`
        @keyframes dropFall {
          0%   { transform: translateY(-20px); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        .drop {
          position: fixed;
          border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
          background: rgba(0, 212, 255, 0.6);
          animation: dropFall linear infinite;
          pointer-events: none;
          z-index: 0;
        }
      `}</style>

      {DROPS.map(d => (
        <div
          key={d.id}
          className="drop"
          style={{
            left: d.left,
            top: '-20px',
            width: d.size,
            height: `calc(${d.size} * 1.4)`,
            animationDelay: d.delay,
            animationDuration: d.duration,
            opacity: d.opacity,
          }}
        />
      ))}

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem' }}>
        {/* ODD badges */}
        <div className="odds-badges">
          {[
            { num: "ODD 6", label: "Eau propre", color: "#00d4ff" },
            { num: "ODD 11", label: "Villes durables", color: "#00ff88" },
            { num: "ODD 13", label: "Climat", color: "#ff6b35" },
          ].map(o => (
            <div
              key={o.num}
              className="odd-badge"
              style={{ borderColor: o.color, color: o.color, background: `${o.color}11` }}
            >
              {o.num} — {o.label}
            </div>
          ))}
        </div>

        <h1>LAST DROP</h1>

        <div className="subtitle">Musée virtuel écotechnologique</div>

        <div className="tagline">
          Comment la pénurie d'eau potable peut-elle être comprise et combattue
          grâce aux solutions technologiques durables et à l'engagement citoyen ?
        </div>

        <div style={{
          display: 'flex',
          gap: '2rem',
          marginTop: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {[
            { icon: "💧", label: "3 salles interactives" },
            { icon: "🎮", label: "Expérience immersive" },
            { icon: "🌍", label: "Données réelles" },
          ].map(f => (
            <div key={f.label} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
              <span>{f.icon}</span>
              <span>{f.label}</span>
            </div>
          ))}
        </div>

        <button
          className="btn-enter"
          onClick={() => changeScene(SCENES.HALL)}
        >
          Entrer dans le musée
        </button>

        <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', marginTop: '0.5rem' }}>
          Utilisez Z/Q/S/D pour vous déplacer · Souris pour regarder
        </div>
      </div>
    </div>
  );
}
