/**
 * ExhibitsDisplay Component
 * Renders all exhibits - optimizado para performance
 */

import { useEffect } from "react";
import { useExhibitStore } from "@/store";
import { Filmina } from "./Filmina";
import { SectionSign } from "./SectionSign";
import { SECTION_CONFIGS } from "@/config";

export function ExhibitsDisplay() {
  const { exhibits, loadExhibits, isLoading, error } = useExhibitStore();

  useEffect(() => {
    loadExhibits();
  }, [loadExhibits]);

  if (isLoading || error) {
    return null;
  }

  return (
    <group name="exhibits-display">
      {/* Section signs */}
      {SECTION_CONFIGS.map((section) => (
        <SectionSign key={section.id} section={section} />
      ))}

      {/* All filminas - horizontal only */}
      {exhibits.map((exhibit) => (
        <Filmina key={exhibit.id} exhibit={exhibit} />
      ))}
    </group>
  );
}
