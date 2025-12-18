/**
 * Floor Component
 * Simple industrial floor - optimizado
 */

import { WAREHOUSE_CONFIG } from "@/config";

interface FloorProps {
  width: number;
  depth: number;
}

export function Floor({ width, depth }: FloorProps) {
  const floorColor = WAREHOUSE_CONFIG.floorColor;

  return (
    <group name="floor">
      {/* Main floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial
          color={floorColor}
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Simple center cross marking */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[0.08, 15]} />
        <meshBasicMaterial color="#ff00ff" transparent opacity={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.01, 0]}>
        <planeGeometry args={[0.08, 15]} />
        <meshBasicMaterial color="#00ffff" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}
