/**
 * Shelf Component
 * Industrial-style shelf/support for holding filminas
 * Estilo desgastado, oxidado, imperfecto
 */

interface ShelfProps {
  position: [number, number, number];
  width: number;
  color: string;
  rotation?: number; // Slight rotation for organic feel
}

export function Shelf({ position, width, color, rotation = 0 }: ShelfProps) {
  const shelfDepth = 0.5;
  const shelfThickness = 0.04;

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Main shelf surface - desgastada */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, shelfThickness, shelfDepth]} />
        <meshStandardMaterial color="#1a1a2a" metalness={0.5} roughness={0.8} />
      </mesh>

      {/* Neon accent strip - brilla tenue */}
      <mesh position={[0, 0.01, shelfDepth / 2 - 0.02]}>
        <boxGeometry args={[width * 0.8, 0.02, 0.03]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>

      {/* Glow from neon strip */}
      <pointLight
        position={[0, 0.1, shelfDepth / 2]}
        color={color}
        intensity={0.5}
        distance={3}
        decay={2}
      />

      {/* Rusty brackets */}
      {[-width / 2 + 0.2, width / 2 - 0.2].map((x, i) => (
        <group key={i} position={[x, -0.15, 0]}>
          <mesh>
            <boxGeometry args={[0.06, 0.3, 0.06]} />
            <meshStandardMaterial
              color="#2a2020"
              metalness={0.6}
              roughness={0.9}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/**
 * Easel/Caballete for displaying filminas on the floor
 */
export function Easel({
  position,
  rotation = 0,
}: {
  position: [number, number, number];
  rotation?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Front legs */}
      <mesh position={[-0.3, 0.6, 0.2]} rotation={[0.1, 0, -0.15]}>
        <cylinderGeometry args={[0.02, 0.02, 1.4, 6]} />
        <meshStandardMaterial color="#2a2a1a" roughness={0.9} />
      </mesh>
      <mesh position={[0.3, 0.6, 0.2]} rotation={[0.1, 0, 0.15]}>
        <cylinderGeometry args={[0.02, 0.02, 1.4, 6]} />
        <meshStandardMaterial color="#2a2a1a" roughness={0.9} />
      </mesh>

      {/* Back leg */}
      <mesh position={[0, 0.5, -0.3]} rotation={[-0.3, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1.2, 6]} />
        <meshStandardMaterial color="#2a2a1a" roughness={0.9} />
      </mesh>

      {/* Support bar */}
      <mesh position={[0, 0.3, 0.1]}>
        <boxGeometry args={[0.6, 0.03, 0.04]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.9} />
      </mesh>
    </group>
  );
}
