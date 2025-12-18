/**
 * Section Configuration
 * 5 áreas del museo - posicionadas para dejar spawn point libre
 * Spawn point está en (0, 1.6, 8)
 */

import type { SectionConfig } from "@/types";

export const SECTION_CONFIGS: SectionConfig[] = [
  {
    id: "series",
    label: "Series",
    position: [-18, 0, -15], // Fondo izquierda
    color: "#ff00ff",
  },
  {
    id: "peliculas",
    label: "Películas",
    position: [18, 0, -15], // Fondo derecha
    color: "#00ffff",
  },
  {
    id: "clasicos",
    label: "Clásicos",
    position: [-18, 0, 18], // Frente izquierda
    color: "#ffff00",
  },
  {
    id: "especiales",
    label: "Especiales",
    position: [18, 0, 18], // Frente derecha
    color: "#ff6600",
  },
  {
    id: "raros",
    label: "Raros",
    position: [0, 0, -20], // Fondo centro (lejos del spawn)
    color: "#9900ff",
  },
];

export const WAREHOUSE_CONFIG = {
  width: 55,
  depth: 55,
  height: 12,
  floorColor: "#1a1525",
  wallColor: "#201830",
  ambientIntensity: 1.5,
  maxVisibleExhibits: 200,
  lodDistance: 30,
};

export const NEON_COLORS = {
  primary: "#ff00ff",
  secondary: "#00ffff",
  accent: "#ff66ff",
  purple: "#6600ff",
  blue: "#0066ff",
  yellow: "#ffff00",
  orange: "#ff6600",
};
