import { OrbitControls } from "@react-three/drei";
import Museum from "../components/Museum";
import Player from "../components/Player";

export default function Scene({ onInteract }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} castShadow />
      <directionalLight position={[-5, 5, 5]} intensity={0.5} />

      <Museum onInteract={onInteract} />

      <Player />
    </>
  );
}
