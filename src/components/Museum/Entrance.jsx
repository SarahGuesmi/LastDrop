import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useState, useRef, useMemo } from "react";
import * as THREE from "three";
import { useMuseum, SCENES } from "../../context/MuseumContext";

function WaterDrop({ position, onClick }) {
    const ref = useRef();
    const [active, setActive] = useState(true);

    useFrame(() => {
        if (!active || !ref.current) return;
        ref.current.position.y -= 0.05;
        if (ref.current.position.y < -5) {
            ref.current.position.y = 10 + Math.random() * 5;
        }
    });

    if (!active) return null;

    return (
        <mesh
            ref={ref}
            position={position}
            onClick={(e) => {
                e.stopPropagation();
                setActive(false);
                onClick();
            }}
        >
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} transparent opacity={0.8} />
        </mesh>
    );
}

export default function Entrance() {
    const { metrics, updateMetric, changeScene } = useMuseum();

    const planetColor = useMemo(() => {
        const startColor = new THREE.Color("#2a4a5a");
        const endColor = new THREE.Color("#4a3a2a");
        return startColor.lerp(endColor, 1 - metrics.waterLevel / 100);
    }, [metrics.waterLevel]);

    const drops = useMemo(() => {
        return Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            position: [
                (Math.random() - 0.5) * 10,
                Math.random() * 15,
                (Math.random() - 0.5) * 5
            ]
        }));
    }, []);

    return (
        <group>
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                <Sphere args={[2.5, 64, 64]}>
                    <meshStandardMaterial
                        color={planetColor}
                        roughness={0.8 - (metrics.waterLevel / 200)}
                        metalness={0.1}
                    />
                </Sphere>
            </Float>

            {drops.map(drop => (
                <WaterDrop
                    key={drop.id}
                    position={drop.position}
                    onClick={() => updateMetric('waterLevel', prev => Math.max(0, prev - 5))}
                />
            ))}

            <mesh
                position={[0, -4, 0]}
                onClick={() => changeScene(SCENES.HALL)}
                onPointerOver={() => (document.body.style.cursor = 'pointer')}
                onPointerOut={() => (document.body.style.cursor = 'auto')}
            >
                <boxGeometry args={[3, 0.8, 0.2]} />
                <meshStandardMaterial color={metrics.waterLevel > 0 ? "var(--color-blue)" : "var(--color-red)"} />
            </mesh>
        </group>
    );
}
