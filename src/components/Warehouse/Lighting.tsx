/**
 * Lighting Component
 * Bright with neon purple-magenta aesthetic
 */

import { WAREHOUSE_CONFIG, NEON_COLORS } from "@/config";

export function Lighting() {
  const { width, depth, height } = WAREHOUSE_CONFIG;

  return (
    <group name="lighting">
      {/* Strong ambient with purple tint */}
      <ambientLight intensity={2.0} color="#e8d8ff" />

      {/* Main directional - warm white */}
      <directionalLight
        position={[15, height + 5, 15]}
        intensity={1.5}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      {/* Fill light - purple tinted */}
      <directionalLight
        position={[-15, height, -15]}
        intensity={0.8}
        color="#ff88ff"
      />

      {/* Hemisphere - purple sky, dark ground */}
      <hemisphereLight
        args={["#cc88ff", "#222244", 1.0]}
        position={[0, height, 0]}
      />

      {/* Center overhead - bright white */}
      <pointLight
        position={[0, height - 1, 0]}
        color="#ffffff"
        intensity={3}
        distance={60}
        decay={1.5}
      />

      {/* Neon corner lights - magenta/cyan theme */}
      <NeonLight
        position={[-width / 3, height - 2, -depth / 3]}
        color={NEON_COLORS.primary}
        intensity={4}
      />
      <NeonLight
        position={[width / 3, height - 2, -depth / 3]}
        color={NEON_COLORS.secondary}
        intensity={4}
      />
      <NeonLight
        position={[-width / 3, height - 2, depth / 3]}
        color={NEON_COLORS.primary}
        intensity={4}
      />
      <NeonLight
        position={[width / 3, height - 2, depth / 3]}
        color={NEON_COLORS.purple}
        intensity={4}
      />

      {/* Extra center neon accents */}
      <NeonLight
        position={[0, height - 2, -depth / 3]}
        color="#ff00ff"
        intensity={3}
      />
      <NeonLight
        position={[0, height - 2, depth / 3]}
        color="#ff66ff"
        intensity={3}
      />

      {/* Subtle purple fog */}
      <fog attach="fog" args={["#1a0a20", 40, 100]} />
    </group>
  );
}

/**
 * Neon point light
 */
function NeonLight({
  position,
  color,
  intensity = 3,
}: {
  position: [number, number, number];
  color: string;
  intensity?: number;
}) {
  return (
    <pointLight
      position={position}
      color={color}
      intensity={intensity}
      distance={40}
      decay={1.8}
    />
  );
}
