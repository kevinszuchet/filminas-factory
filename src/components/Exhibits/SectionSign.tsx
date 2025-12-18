/**
 * SectionSign Component
 * Neon-style signage for each section - estilo galpón
 */

import { Text } from "@react-three/drei";
import type { SectionConfig } from "@/types";

interface SectionSignProps {
  section: SectionConfig;
}

export function SectionSign({ section }: SectionSignProps) {
  const signHeight = 4; // Lower, more intimate

  return (
    <group position={[section.position[0], signHeight, section.position[2]]}>
      {/* Neon text - glowing */}
      <Text
        position={[0, 0, 0]}
        fontSize={0.5}
        color={section.color}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
      >
        {section.label.toUpperCase()}
      </Text>

      {/* Glow effect behind text */}
      <Text
        position={[0, 0, -0.05]}
        fontSize={0.52}
        color={section.color}
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        fillOpacity={0.3}
      >
        {section.label.toUpperCase()}
      </Text>

      {/* Point light for neon glow */}
      <pointLight color={section.color} intensity={3} distance={8} decay={2} />

      {/* Subtle secondary glow */}
      <pointLight
        position={[0, -0.5, 1]}
        color={section.color}
        intensity={1}
        distance={5}
        decay={2}
      />
    </group>
  );
}
