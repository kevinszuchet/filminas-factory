/**
 * Warehouse Component
 * Main 3D environment - OPTIMIZADO para performance
 */

import { WAREHOUSE_CONFIG, NEON_COLORS } from "@/config";
import { Floor } from "./Floor";
import { Walls } from "./Walls";
import { Lighting } from "./Lighting";
import { WelcomeScreen } from "./WelcomeScreen";

export function Warehouse() {
  const { width, depth, height } = WAREHOUSE_CONFIG;

  return (
    <group name="warehouse">
      <Floor width={width} depth={depth} />
      <Walls width={width} depth={depth} height={height} />
      <Lighting />
      <WelcomeScreen />
      <CeilingBeams width={width} depth={depth} height={height} />
      <CornerColumns width={width} depth={depth} height={height} />
    </group>
  );
}

/**
 * Simplified ceiling beams - fewer meshes
 */
function CeilingBeams({
  width,
  depth,
  height,
}: {
  width: number;
  depth: number;
  height: number;
}) {
  return (
    <group name="ceiling-beams">
      {/* Just 4 main beams */}
      {[-0.3, 0.3].map((zFactor, i) =>
        [-0.3, 0.3].map((xFactor, j) => (
          <mesh
            key={`${i}-${j}`}
            position={[width * xFactor, height - 0.2, depth * zFactor]}
          >
            <boxGeometry args={[0.4, 0.4, depth * 0.5]} />
            <meshStandardMaterial color="#1a1a28" />
          </mesh>
        ))
      )}
    </group>
  );
}

/**
 * Corner columns only - 4 total
 */
function CornerColumns({
  width,
  depth,
  height,
}: {
  width: number;
  depth: number;
  height: number;
}) {
  const corners = [
    [-width / 2 + 2, -depth / 2 + 2],
    [width / 2 - 2, -depth / 2 + 2],
    [-width / 2 + 2, depth / 2 - 2],
    [width / 2 - 2, depth / 2 - 2],
  ];

  return (
    <group name="columns">
      {corners.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, height / 2, 0]}>
            <boxGeometry args={[0.5, height, 0.5]} />
            <meshStandardMaterial color="#1a1a28" />
          </mesh>
          {/* Single neon strip per column */}
          <mesh position={[0.3, height / 2, 0]}>
            <boxGeometry args={[0.03, height - 2, 0.08]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? NEON_COLORS.primary : NEON_COLORS.secondary}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
