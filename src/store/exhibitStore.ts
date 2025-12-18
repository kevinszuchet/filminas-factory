/**
 * Exhibit Store
 * Manages exhibits - optimizado para performance
 */

import { create } from "zustand";
import type { Exhibit, ExhibitSection, ExhibitData } from "@/types";
import { processExhibitData } from "@/adapters/youtube";
import { SECTION_CONFIGS } from "@/config/sections";

interface ExhibitState {
  exhibits: Exhibit[];
  selectedExhibit: Exhibit | null;
  isLoading: boolean;
  error: string | null;
}

interface ExhibitActions {
  loadExhibits: () => Promise<void>;
  selectExhibit: (exhibit: Exhibit | null) => void;
  getExhibitsBySection: (section: ExhibitSection) => Exhibit[];
  clearSelection: () => void;
}

type ExhibitStore = ExhibitState & ExhibitActions;

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

/**
 * Calculate positions avoiding spawn point (0, 1.6, 8)
 */
function calculatePositions(
  exhibits: Exhibit[],
  sectionConfig: (typeof SECTION_CONFIGS)[number],
  sectionIndex: number
): Exhibit[] {
  return exhibits.map((exhibit, index) => {
    const seed = sectionIndex * 1000 + index;

    const baseX = sectionConfig.position[0];
    const baseZ = sectionConfig.position[2];

    // Grid layout
    const row = Math.floor(index / 6);
    const col = index % 6;

    const gridX = (col - 2.5) * 2.5;
    const gridZ = row * 2.8;

    // Slight variation
    const xOffset = gridX + (seededRandom(seed) - 0.5) * 0.8;
    const zOffset = gridZ + (seededRandom(seed * 2) - 0.5) * 0.6;

    // Height variation
    const heights = [0.8, 1.1, 1.4, 1.7, 2.0, 1.0];
    const yPos = heights[index % heights.length] + seededRandom(seed * 3) * 0.3;

    // Rotation variation
    const rotationY = (seededRandom(seed * 4) - 0.5) * 0.4;

    // Scale variation
    const scale = 0.7 + seededRandom(seed * 5) * 0.4;

    return {
      ...exhibit,
      position: [baseX + xOffset, yPos, baseZ + zOffset] as [
        number,
        number,
        number
      ],
      rotation: [0, rotationY, 0] as [number, number, number],
      scale,
    };
  });
}

export const useExhibitStore = create<ExhibitStore>((set, get) => ({
  exhibits: [],
  selectedExhibit: null,
  isLoading: false,
  error: null,

  loadExhibits: async () => {
    set({ isLoading: true, error: null });

    try {
      const response = await fetch("/exhibits.json");
      if (!response.ok) throw new Error("Failed to load exhibits.json");

      const rawExhibits: ExhibitData[] = await response.json();
      console.log(`Loading ${rawExhibits.length} exhibits...`);

      const processedExhibits = await Promise.all(
        rawExhibits.map(processExhibitData)
      );

      const exhibitsWithPositions: Exhibit[] = [];

      SECTION_CONFIGS.forEach((sectionConfig, sectionIndex) => {
        const sectionExhibits = processedExhibits.filter(
          (e) => e.section === sectionConfig.id
        );
        console.log(`${sectionConfig.label}: ${sectionExhibits.length}`);

        const positioned = calculatePositions(
          sectionExhibits,
          sectionConfig,
          sectionIndex
        );
        exhibitsWithPositions.push(...positioned);
      });

      set({ exhibits: exhibitsWithPositions, isLoading: false });
      console.log(`Total: ${exhibitsWithPositions.length} exhibits`);
    } catch (error) {
      console.error("Failed to load exhibits:", error);
      set({
        error: error instanceof Error ? error.message : "Unknown error",
        isLoading: false,
      });
    }
  },

  selectExhibit: (exhibit) => set({ selectedExhibit: exhibit }),
  clearSelection: () => set({ selectedExhibit: null }),
  getExhibitsBySection: (section) =>
    get().exhibits.filter((e) => e.section === section),
}));
