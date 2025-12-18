/**
 * Filmina Component
 * A single exhibit/filmina - con thumbnail de YouTube
 * Optimizado para performance
 */

import { useState, useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import type { Exhibit } from "@/types";
import { useExhibitStore } from "@/store";
import * as THREE from "three";
import { NEON_COLORS } from "@/config";

interface FilminaProps {
  exhibit: Exhibit;
}

const FRAME_COLORS = [
  "#6a5a7a",
  "#5a6a7a",
  "#7a5a6a",
  "#5a7a7a",
  "#6a6a5a",
  "#7a6a5a",
  "#5a5a7a",
];

export function Filmina({ exhibit }: FilminaProps) {
  const [hovered, setHovered] = useState(false);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { selectExhibit, selectedExhibit } = useExhibitStore();

  const isSelected = selectedExhibit?.id === exhibit.id;
  const position = exhibit.position || [0, 1.5, 0];
  const rotation = exhibit.rotation || [0, 0, 0];
  const scale = exhibit.scale || 1;

  // Memoize frame color
  const frameColor = useMemo(() => {
    const frameColorIndex =
      exhibit.id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) %
      FRAME_COLORS.length;
    return FRAME_COLORS[frameColorIndex];
  }, [exhibit.id]);

  // Cargar textura manualmente con crossOrigin
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    loader.crossOrigin = "anonymous";

    loader.load(
      exhibit.thumbnailUrl,
      (loadedTexture) => {
        loadedTexture.colorSpace = THREE.SRGBColorSpace;
        setTexture(loadedTexture);
      },
      undefined,
      () => {
        // Silently fail - use placeholder color
        setTexture(null);
      }
    );

    return () => {
      if (texture) {
        texture.dispose();
      }
    };
  }, [exhibit.thumbnailUrl]);

  // Simplified animation - only when hovered/selected
  useFrame(() => {
    if (groupRef.current && (hovered || isSelected)) {
      const targetScale = scale * 1.05;
      groupRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.15
      );
    } else if (groupRef.current) {
      groupRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.15);
    }
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    selectExhibit(exhibit);
  };

  const frameWidth = 1.6;
  const frameHeight = 0.9;
  const frameDepth = 0.05;

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      scale={scale}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={handleClick}
    >
      {/* Simple frame - less geometry */}
      <mesh castShadow>
        <boxGeometry args={[frameWidth + 0.1, frameHeight + 0.1, frameDepth]} />
        <meshStandardMaterial
          color={
            isSelected ? NEON_COLORS.primary : hovered ? "#8a7a9a" : frameColor
          }
          emissive={
            isSelected ? NEON_COLORS.primary : hovered ? "#5a3a6a" : "#3a2a4a"
          }
          emissiveIntensity={isSelected ? 0.6 : 0.35}
        />
      </mesh>

      {/* Thumbnail */}
      <mesh position={[0, 0, frameDepth / 2 + 0.001]}>
        <planeGeometry args={[frameWidth, frameHeight]} />
        {texture ? (
          <meshBasicMaterial map={texture} toneMapped={false} />
        ) : (
          <meshBasicMaterial color="#4a3a5a" />
        )}
      </mesh>

      {/* Glow only when selected - less lights */}
      {isSelected && (
        <pointLight
          color={NEON_COLORS.primary}
          intensity={3}
          distance={4}
          decay={2}
        />
      )}
    </group>
  );
}
