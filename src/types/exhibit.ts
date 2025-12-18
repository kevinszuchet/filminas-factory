/**
 * Exhibit Types
 * Represents a "filmina" in the museum - a presentation slide associated with a YouTube video
 */

// Raw exhibit data from exhibits.json
export interface ExhibitData {
  id: string;
  title?: string; // Optional - will be fetched from YouTube if not provided
  youtubeUrl: string;
  tags: string[];
  year?: number;
  section: ExhibitSection;
}

// Available sections in the warehouse
export type ExhibitSection =
  | "series"
  | "peliculas"
  | "clasicos"
  | "especiales"
  | "raros";

// Processed exhibit with resolved metadata
export interface Exhibit extends ExhibitData {
  title: string; // Guaranteed to have a title after processing
  videoId: string; // Extracted YouTube video ID
  thumbnailUrl: string; // YouTube thumbnail URL
  position?: [number, number, number]; // 3D position in the warehouse
  rotation?: [number, number, number]; // Organic rotation (x, y, z)
  scale?: number; // Size variation
}

// Section configuration for warehouse layout
export interface SectionConfig {
  id: ExhibitSection;
  label: string;
  position: [number, number, number]; // Center position of the section
  color: string; // Accent color for the section
}

// Store state for managing exhibits
export interface ExhibitStore {
  exhibits: Exhibit[];
  selectedExhibit: Exhibit | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadExhibits: () => Promise<void>;
  selectExhibit: (exhibit: Exhibit | null) => void;
  getExhibitsBySection: (section: ExhibitSection) => Exhibit[];
}
