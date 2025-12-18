/**
 * Walls Component
 * Industrial warehouse walls - OPTIMIZADO para performance
 */

import { WAREHOUSE_CONFIG, NEON_COLORS } from "@/config";

interface WallsProps {
  width: number;
  depth: number;
  height: number;
}

export function Walls({ width, depth, height }: WallsProps) {
  const wallColor = WAREHOUSE_CONFIG.wallColor;

  return (
    <group name="walls">
      {/* Back wall */}
      <BrickWall
        position={[0, height / 2, -depth / 2]}
        rotation={[0, 0, 0]}
        width={width}
        height={height}
        color={wallColor}
        windowCount={3}
      />

      {/* Front wall */}
      <BrickWall
        position={[0, height / 2, depth / 2]}
        rotation={[0, Math.PI, 0]}
        width={width}
        height={height}
        color={wallColor}
        windowCount={2}
      />

      {/* Left wall */}
      <BrickWall
        position={[-width / 2, height / 2, 0]}
        rotation={[0, Math.PI / 2, 0]}
        width={depth}
        height={height}
        color={wallColor}
        windowCount={4}
      />

      {/* Right wall */}
      <BrickWall
        position={[width / 2, height / 2, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={depth}
        height={height}
        color={wallColor}
        windowCount={4}
      />

      {/* Minimal neon accents */}
      <NeonAccent
        position={[0, height - 1.5, -depth / 2 + 0.3]}
        color={NEON_COLORS.primary}
      />
    </group>
  );
}

/**
 * Simplified brick wall with windows
 */
function BrickWall({
  position,
  rotation,
  width,
  height,
  color,
  windowCount,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  width: number;
  height: number;
  color: string;
  windowCount: number;
}) {
  const windowSpacing = width / (windowCount + 1);
  const windowPositions = Array.from({ length: windowCount }, (_, i) => {
    return -width / 2 + windowSpacing * (i + 1);
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Main wall - single mesh */}
      <mesh receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color={color} roughness={0.95} metalness={0.05} />
      </mesh>

      {/* Simplified brick texture - just horizontal lines */}
      {[0.25, 0.5, 0.75].map((y, i) => (
        <mesh key={i} position={[0, height * (y - 0.5), 0.005]}>
          <planeGeometry args={[width, 0.02]} />
          <meshBasicMaterial color="#0a0815" transparent opacity={0.4} />
        </mesh>
      ))}

      {/* Windows - simplified */}
      {windowPositions.map((x, i) => (
        <SimpleWindow key={i} position={[x, height * 0.1, 0.02]} />
      ))}
    </group>
  );
}

/**
 * Simplified window - less geometry
 */
function SimpleWindow({ position }: { position: [number, number, number] }) {
  const width = 3.5;
  const height = 4.5;

  return (
    <group position={position}>
      {/* Window frame */}
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial color="#0a0a15" />
      </mesh>

      {/* Glass */}
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[width - 0.3, height - 0.3]} />
        <meshBasicMaterial color="#1a1535" transparent opacity={0.85} />
      </mesh>

      {/* Glow from outside */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[width - 0.6, height - 0.6]} />
        <meshBasicMaterial color="#3a2855" transparent opacity={0.4} />
      </mesh>

      {/* Cross bars - just 2 meshes */}
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[0.08, height, 0.03]} />
        <meshBasicMaterial color="#151520" />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <boxGeometry args={[width, 0.08, 0.03]} />
        <meshBasicMaterial color="#151520" />
      </mesh>
    </group>
  );
}

/**
 * Single neon accent
 */
function NeonAccent({
  position,
  color,
}: {
  position: [number, number, number];
  color: string;
}) {
  return (
    <group position={position}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 8, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>
      <pointLight color={color} intensity={2} distance={8} decay={2} />
    </group>
  );
}
