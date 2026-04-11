import { useState } from "react";
import { Html } from "@react-three/drei";

export default function Interaction({ position, title, description, onInteract, children }) {
    const [hovered, setHovered] = useState(false);

    return (
        <group
            position={position}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onClick={() => onInteract({ title, description })}
        >
            {children}

            {hovered && (
                <Html distanceFactor={10}>
                    <div style={{
                        background: "rgba(0,0,0,0.8)",
                        color: "white",
                        padding: "5px 10px",
                        borderRadius: "5px",
                        border: "1px solid #00d2ff",
                        whiteSpace: "nowrap",
                        pointerEvents: "none"
                    }}>
                        Cliquer pour interagir
                    </div>
                </Html>
            )}
        </group>
    );
}
