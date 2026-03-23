import MuseumBuilding from "./MuseumBuilding";

export default function Hall() {
  return (
    <group>
      {/* Bright sky blue */}
      <color attach="background" args={["#c8dff0"]} />
      <fog attach="fog" args={["#c8dff0", 60, 130]} />

      {/* Strong sun — warm daylight */}
      <directionalLight
        position={[15, 35, 15]}
        intensity={3.5}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={120}
        shadow-camera-left={-40}
        shadow-camera-right={40}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
        color="#fff5e0"
      />
      {/* Bright ambient — no dark shadows */}
      <ambientLight intensity={1.4} color="#d8eeff" />
      {/* Sky hemisphere */}
      <hemisphereLight args={["#c8dff0", "#5a8a3a", 0.9]} />
      {/* Fill from opposite side */}
      <directionalLight position={[-10, 10, -10]} intensity={0.8} color="#e8f4ff" />

      <MuseumBuilding />
    </group>
  );
}
