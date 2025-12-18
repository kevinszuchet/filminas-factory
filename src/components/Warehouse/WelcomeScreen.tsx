/**
 * WelcomeScreen Component
 * Large welcome banner at the entrance - estilo neón galpón
 */

import { Image, Text } from "@react-three/drei";
import { NEON_COLORS } from "@/config";

export function WelcomeScreen() {
  const screenWidth = 10;
  const screenHeight = 5.625; // 16:9 aspect ratio
  const screenY = 4.5;

  return (
    <group position={[0, screenY, -14]} name="welcome-screen">
      {/* Main welcome image */}
      <Image
        url="/welcome-banner.png"
        scale={[screenWidth, screenHeight]}
        transparent
      />

      {/* Neon frame glow */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[screenWidth + 0.4, screenHeight + 0.4]} />
        <meshBasicMaterial
          color={NEON_COLORS.primary}
          transparent
          opacity={0.2}
        />
      </mesh>

      {/* Frame border */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[screenWidth + 0.2, screenHeight + 0.2]} />
        <meshStandardMaterial color="#1a0a2a" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* Neon title */}
      <Text
        position={[0, screenHeight / 2 + 0.8, 0]}
        fontSize={0.8}
        color={NEON_COLORS.primary}
        anchorX="center"
        anchorY="bottom"
        fontWeight="bold"
      >
        FILMINAS FACTORY
      </Text>

      {/* Glow behind title */}
      <Text
        position={[0, screenHeight / 2 + 0.8, -0.05]}
        fontSize={0.85}
        color={NEON_COLORS.primary}
        anchorX="center"
        anchorY="bottom"
        fontWeight="bold"
        fillOpacity={0.3}
      >
        FILMINAS FACTORY
      </Text>

      {/* Subtitle */}
      <Text
        position={[0, -screenHeight / 2 - 0.5, 0]}
        fontSize={0.25}
        color={NEON_COLORS.secondary}
        anchorX="center"
        anchorY="top"
      >
        El museo donde viven las filminas
      </Text>

      {/* Neon accent lights */}
      <pointLight
        position={[-screenWidth / 2 - 1, 0, 2]}
        color={NEON_COLORS.primary}
        intensity={4}
        distance={10}
        decay={2}
      />
      <pointLight
        position={[screenWidth / 2 + 1, 0, 2]}
        color={NEON_COLORS.secondary}
        intensity={4}
        distance={10}
        decay={2}
      />
      <pointLight
        position={[0, screenHeight / 2 + 1, 2]}
        color={NEON_COLORS.accent}
        intensity={3}
        distance={8}
        decay={2}
      />
    </group>
  );
}
