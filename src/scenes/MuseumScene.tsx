/**
 * Museum Scene
 * Main 3D scene - Desktop only experience
 */

import { useEffect } from "react";
import { Warehouse } from "@/components/Warehouse";
import { ExhibitsDisplay } from "@/components/Exhibits";
import { DesktopControls } from "@/components/Player";
import { useExhibitStore } from "@/store";

export function MuseumScene() {
  const loadExhibits = useExhibitStore((state) => state.loadExhibits);

  useEffect(() => {
    loadExhibits();
  }, [loadExhibits]);

  return (
    <>
      <Warehouse />
      <ExhibitsDisplay />
      <DesktopControls />
    </>
  );
}
