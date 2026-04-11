import Room from "./Room";
import Interaction from "./Interaction";

export default function Museum({ onInteract }) {
  return (
    <>
      {/* Central Hall / Entrance */}
      <Room position={[0, 0, 0]} color="#444" title="ENTRÉE : LAST DROP">
        <Interaction
          position={[0, 1, -2]}
          onInteract={onInteract}
          title="BIENVENUE À LAST DROP"
          description="Comment la pénurie d'eau potable peut-elle être combattue par la technologie ? Explorez les salles pour découvrir des solutions durables pour les ODD 6, 11 et 13."
        >
          <mesh castShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.1, 32]} />
            <meshStandardMaterial color="#00d2ff" emissive="#00d2ff" emissiveIntensity={0.5} />
          </mesh>
        </Interaction>
      </Room>

      {/* Salle ODD 6 : Eau Propre */}
      <Room position={[0, 0, -10]} color="#00d2ff" title="ODD 6 : EAU PROPRE">
        <Interaction
          position={[0, 1, 0]}
          onInteract={onInteract}
          title="SYSTÈME DE PURIFICATION"
          description="Ce modèle technologique utilise le filtrage membranaire pour transformer l'eau non potable en eau pure. Une solution clé pour l'accès universel à l'eau."
        >
          <mesh castShadow>
            <boxGeometry args={[1, 2, 1]} />
            <meshStandardMaterial color="#3a7bd5" roughness={0.1} metalness={0.8} />
          </mesh>
        </Interaction>
      </Room>

      {/* Salle ODD 13 : Changement Climatique */}
      <Room position={[-10, 0, 0]} color="#ff4e50" title="ODD 13 : CLIMAT">
        <Interaction
          position={[0, 1, 0]}
          onInteract={onInteract}
          title="ALERTE SÉCHERESSE"
          description="Le réchauffement climatique accélère l'évaporation des nappes phréatiques. L'engagement citoyen est vital pour limiter notre empreinte carbone."
        >
          <mesh castShadow>
            <sphereGeometry args={[0.7, 32, 32]} />
            <meshStandardMaterial color="orange" emissive="red" emissiveIntensity={2} />
          </mesh>
        </Interaction>
      </Room>

      {/* Salle ODD 11 : Villes Durables */}
      <Room position={[10, 0, 0]} color="#a8ff78" title="ODD 11 : VILLES DURABLES">
        <Interaction
          position={[0, 0.5, 0]}
          onInteract={onInteract}
          title="VILLE ÉPONGE"
          description="Les villes durables intègrent des toitures végétalisées et des sols perméables pour capturer l'eau de pluie et réduire les inondations urbaines."
        >
          <mesh castShadow>
            <boxGeometry args={[1.5, 0.5, 1.5]} />
            <meshStandardMaterial color="green" />
          </mesh>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[0.5, 1, 0.5]} />
            <meshStandardMaterial color="#666" />
          </mesh>
        </Interaction>
      </Room>

      {/* Floor for the whole area */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#0a0a0a" />
      </mesh>
    </>
  );
}
