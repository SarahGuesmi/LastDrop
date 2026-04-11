import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useMuseum, SCENES } from "../context/MuseumContext";

/* ── 3D Avatar preview ── */
function AvatarModel({ avatar }) {
  const groupRef = useRef();
  useFrame((_, dt) => {
    if (groupRef.current) groupRef.current.rotation.y += dt * 0.6;
  });

  const { skinColor, shirtColor, pantsColor, hairColor, gender } = avatar;

  return (
    <group ref={groupRef} position={[0, -1.1, 0]}>
      {/* Legs */}
      <mesh position={[-0.18, 0.45, 0]} castShadow>
        <boxGeometry args={[0.28, 0.9, 0.28]} />
        <meshStandardMaterial color={pantsColor} roughness={0.8} />
      </mesh>
      <mesh position={[0.18, 0.45, 0]} castShadow>
        <boxGeometry args={[0.28, 0.9, 0.28]} />
        <meshStandardMaterial color={pantsColor} roughness={0.8} />
      </mesh>
      {/* Shoes */}
      <mesh position={[-0.18, 0.04, 0.06]} castShadow>
        <boxGeometry args={[0.3, 0.12, 0.38]} />
        <meshStandardMaterial color="#222222" roughness={0.9} />
      </mesh>
      <mesh position={[0.18, 0.04, 0.06]} castShadow>
        <boxGeometry args={[0.3, 0.12, 0.38]} />
        <meshStandardMaterial color="#222222" roughness={0.9} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 1.15, 0]} castShadow>
        <boxGeometry args={[0.72, 0.85, 0.38]} />
        <meshStandardMaterial color={shirtColor} roughness={0.7} />
      </mesh>
      {/* Arms */}
      <mesh position={[-0.52, 1.1, 0]} castShadow>
        <boxGeometry args={[0.24, 0.75, 0.24]} />
        <meshStandardMaterial color={shirtColor} roughness={0.7} />
      </mesh>
      <mesh position={[0.52, 1.1, 0]} castShadow>
        <boxGeometry args={[0.24, 0.75, 0.24]} />
        <meshStandardMaterial color={shirtColor} roughness={0.7} />
      </mesh>
      {/* Hands */}
      <mesh position={[-0.52, 0.68, 0]}>
        <sphereGeometry args={[0.13, 8, 8]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>
      <mesh position={[0.52, 0.68, 0]}>
        <sphereGeometry args={[0.13, 8, 8]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.65, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.2, 8]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.98, 0]} castShadow>
        <boxGeometry args={[0.52, 0.52, 0.48]} />
        <meshStandardMaterial color={skinColor} roughness={0.6} />
      </mesh>
      {/* Eyes */}
      <mesh position={[-0.12, 2.02, 0.25]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[0.12, 2.02, 0.25]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="white" />
      </mesh>
      <mesh position={[-0.12, 2.02, 0.29]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      <mesh position={[0.12, 2.02, 0.29]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshStandardMaterial color="#222" />
      </mesh>
      {/* Mouth */}
      <mesh position={[0, 1.88, 0.25]}>
        <boxGeometry args={[0.14, 0.03, 0.02]} />
        <meshStandardMaterial color="#c0605a" />
      </mesh>
      {/* Hair */}
      <mesh position={[0, 2.27, 0]}>
        <boxGeometry args={[0.54, 0.18, 0.5]} />
        <meshStandardMaterial color={hairColor} roughness={0.9} />
      </mesh>
      {gender === 'F' && (
        <>
          <mesh position={[-0.27, 1.95, -0.1]}>
            <boxGeometry args={[0.08, 0.5, 0.12]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
          <mesh position={[0.27, 1.95, -0.1]}>
            <boxGeometry args={[0.08, 0.5, 0.12]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
        </>
      )}
    </group>
  );
}

const SKIN_COLORS  = ['#fde8d0','#f5c5a3','#e8a87c','#c68642','#8d5524','#4a2912'];
const SHIRT_COLORS = ['#3b82f6','#ef4444','#22c55e','#f59e0b','#8b5cf6','#ec4899','#ffffff','#111827'];
const PANTS_COLORS = ['#1e3a5f','#374151','#1e293b','#7c3aed','#065f46','#7f1d1d'];
const HAIR_COLORS  = ['#4a2c0a','#1a1a1a','#c8a96e','#d4a017','#8b0000','#e8e8e8','#ff6b35'];

function ColorPicker({ label, colors, value, onChange }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: '0.7rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {colors.map(c => (
          <button
            key={c}
            onClick={() => onChange(c)}
            style={{
              width: 28, height: 28,
              borderRadius: '50%',
              background: c,
              border: value === c ? '3px solid #003366' : '2px solid rgba(0,0,0,0.15)',
              cursor: 'pointer',
              transition: 'transform 0.15s',
              transform: value === c ? 'scale(1.2)' : 'scale(1)',
              boxShadow: value === c ? '0 0 0 2px white, 0 0 0 4px #003366' : 'none',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function AvatarCreator() {
  const { avatar, setAvatar, changeScene } = useMuseum();
  const [name, setName] = useState(avatar.name);

  const update = (key, val) => setAvatar(prev => ({ ...prev, [key]: val }));

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'linear-gradient(135deg, #e8f4ff 0%, #f0f8f0 60%, #fff8e8 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Inter, sans-serif', zIndex: 100, padding: '1rem',
    }}>
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', maxWidth: 900, width: '100%', flexWrap: 'wrap', justifyContent: 'center' }}>

        {/* Left — 3D preview */}
        <div style={{ flex: '0 0 300px' }}>
          <div style={{
            background: 'white', borderRadius: 20, overflow: 'hidden',
            boxShadow: '0 8px 40px rgba(0,0,0,0.12)', height: 380,
            border: '1px solid rgba(0,0,0,0.08)',
          }}>
            <Canvas camera={{ position: [0, 1, 3.5], fov: 50 }} shadows>
              <ambientLight intensity={0.8} />
              <directionalLight position={[3, 5, 3]} intensity={1.5} castShadow />
              <pointLight position={[-3, 3, -3]} intensity={0.5} color="#aaddff" />
              <AvatarModel avatar={avatar} />
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
                <circleGeometry args={[1.5, 32]} />
                <meshStandardMaterial color="#e8e8e8" roughness={0.8} />
              </mesh>
            </Canvas>
          </div>
          <div style={{ textAlign: 'center', marginTop: 10, fontSize: '0.85rem', color: '#888' }}>
            Rotation automatique — aperçu 3D
          </div>
        </div>

        {/* Right — customization */}
        <div style={{
          flex: '0 0 340px',
          background: 'white', borderRadius: 20, padding: '1.8rem',
          boxShadow: '0 8px 40px rgba(0,0,0,0.1)',
          border: '1px solid rgba(0,0,0,0.08)',
        }}>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '0.7rem', letterSpacing: '0.2em', color: '#0099cc', marginBottom: 4, textTransform: 'uppercase' }}>
            LAST DROP
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#003366', marginBottom: 4 }}>
            Créez votre avatar
          </h2>
          <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: 20, lineHeight: 1.5 }}>
            Votre guide virtuel dans le musée
          </p>

          {/* Name */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: '0.7rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Prénom</div>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={16}
              style={{
                width: '100%', padding: '8px 12px', borderRadius: 8,
                border: '1px solid #e0e0e0', fontSize: '0.95rem',
                fontFamily: 'Inter, sans-serif', outline: 'none',
                color: '#222',
              }}
              placeholder="Votre prénom..."
            />
          </div>

          {/* Gender */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: '0.7rem', color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Genre</div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[{ v: 'M', l: '👦 Masculin' }, { v: 'F', l: '👧 Féminin' }].map(g => (
                <button key={g.v} onClick={() => update('gender', g.v)} style={{
                  flex: 1, padding: '7px', borderRadius: 8, cursor: 'pointer',
                  border: avatar.gender === g.v ? '2px solid #003366' : '1px solid #e0e0e0',
                  background: avatar.gender === g.v ? '#e8f0ff' : 'white',
                  fontSize: '0.82rem', color: '#333', fontFamily: 'Inter, sans-serif',
                }}>
                  {g.l}
                </button>
              ))}
            </div>
          </div>

          <ColorPicker label="Couleur de peau" colors={SKIN_COLORS}  value={avatar.skinColor}  onChange={v => update('skinColor', v)} />
          <ColorPicker label="Cheveux"         colors={HAIR_COLORS}  value={avatar.hairColor}  onChange={v => update('hairColor', v)} />
          <ColorPicker label="Haut"            colors={SHIRT_COLORS} value={avatar.shirtColor} onChange={v => update('shirtColor', v)} />
          <ColorPicker label="Bas"             colors={PANTS_COLORS} value={avatar.pantsColor} onChange={v => update('pantsColor', v)} />

          <button
            onClick={() => { update('name', name || 'Visiteur'); changeScene(SCENES.HALL); }}
            style={{
              width: '100%', padding: '12px', marginTop: 8,
              background: '#003366', color: 'white', border: 'none',
              borderRadius: 10, fontFamily: 'Orbitron, sans-serif',
              fontSize: '0.85rem', letterSpacing: '0.15em', cursor: 'pointer',
              transition: 'all 0.2s', textTransform: 'uppercase',
              boxShadow: '0 4px 16px rgba(0,51,102,0.3)',
            }}
            onMouseOver={e => e.target.style.background = '#0055aa'}
            onMouseOut={e => e.target.style.background = '#003366'}
          >
            Entrer dans le musée →
          </button>
        </div>
      </div>
    </div>
  );
}
