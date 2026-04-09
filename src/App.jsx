import { Canvas } from "@react-three/fiber";
import { Suspense, useMemo } from "react";
import { useMuseum, SCENES } from "./context/MuseumContext";
import Player from "./components/Player";
import Hall from "./components/Museum/Hall";
import HallInterior from "./components/Museum/HallInterior";
import WaterRoom from "./components/Rooms/WaterRoom";
import ClimateRoom from "./components/Rooms/ClimateRoom";
import CityRoom from "./components/Rooms/CityRoom";
import QuizRoom from "./components/Rooms/QuizRoom";
import FinalRoom from "./components/Rooms/FinalRoom";
import AvatarCreator from "./components/AvatarCreator";
import UI from "./components/UI";

const ROOM_CONFIG = {
  [SCENES.HALL]:          { pos: [0, 2.5, 18],  fov: 65 },
  [SCENES.HALL_INTERIOR]: { pos: [0, 2.2, 11],  fov: 70 },
  [SCENES.ROOM_CITY]:     { pos: [0, 2.2, 9],   fov: 72 },
  [SCENES.ROOM_CLIMATE]:  { pos: [0, 2.2, 9],   fov: 72 },
  [SCENES.ROOM_WATER]:    { pos: [0, 2.2, 9],   fov: 72 },
  [SCENES.ROOM_QUIZ]:     { pos: [0, 2.2, 9],   fov: 72 },
  [SCENES.FINAL]:         { pos: [0, 2.2, 9],   fov: 72 },
};

const BOUNDS = {
  [SCENES.HALL]:          { minX: -25, maxX: 25, minZ: -15, maxZ: 22 },
  [SCENES.HALL_INTERIOR]: { minX: -13, maxX: 13, minZ: -13, maxZ: 13 },
  [SCENES.ROOM_CITY]:     { minX: -10, maxX: 10, minZ: -10, maxZ: 10 },
  [SCENES.ROOM_CLIMATE]:  { minX: -10, maxX: 10, minZ: -10, maxZ: 10 },
  [SCENES.ROOM_WATER]:    { minX: -10, maxX: 10, minZ: -10, maxZ: 10 },
  [SCENES.ROOM_QUIZ]:     { minX: -10, maxX: 10, minZ: -10, maxZ: 10 },
  [SCENES.FINAL]:         { minX: -10, maxX: 10, minZ: -10, maxZ: 10 },
};

function SceneContent({ scene }) {
  const cfg    = ROOM_CONFIG[scene] || ROOM_CONFIG[SCENES.HALL];
  const bounds = BOUNDS[scene]      || BOUNDS[SCENES.HALL];

  const Room = useMemo(() => {
    switch (scene) {
      case SCENES.HALL:          return Hall;
      case SCENES.HALL_INTERIOR: return HallInterior;
      case SCENES.ROOM_CITY:     return CityRoom;
      case SCENES.ROOM_CLIMATE:  return ClimateRoom;
      case SCENES.ROOM_WATER:    return WaterRoom;
      case SCENES.ROOM_QUIZ:     return QuizRoom;
      case SCENES.FINAL:         return FinalRoom;
      default:                   return Hall;
    }
  }, [scene]);

  return (
    <>
      <Player startPos={cfg.pos} bounds={bounds} />
      <Room />
    </>
  );
}

export default function App() {
  const { scene } = useMuseum();

  if (scene === SCENES.AVATAR) return <AvatarCreator />;

  const cfg = ROOM_CONFIG[scene] || ROOM_CONFIG[SCENES.HALL];

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Canvas
        shadows
        camera={{ fov: cfg.fov, near: 0.1, far: 300, position: cfg.pos }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <SceneContent scene={scene} />
        </Suspense>
      </Canvas>
      <UI />
    </div>
  );
}
