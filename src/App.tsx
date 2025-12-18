/**
 * App Component
 * Main application entry point - Desktop experience only
 */

import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { MuseumScene } from "@/scenes";
import { InfoPanel, ControlsHelp, LoadingScreen } from "@/components/UI";
import { useExhibitStore } from "@/store";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { isLoading: exhibitsLoading } = useExhibitStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const showLoading = isLoading || exhibitsLoading;

  return (
    <>
      {showLoading && <LoadingScreen />}

      <Canvas
        camera={{
          position: [0, 1.6, 8],
          fov: 75,
          near: 0.1,
          far: 100,
        }}
        shadows
        gl={{
          antialias: true,
          powerPreference: "default",
        }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
        }}
      >
        <Suspense fallback={null}>
          <MuseumScene />
          <Preload all />
        </Suspense>
      </Canvas>

      {!showLoading && (
        <>
          <ControlsHelp />
          <InfoPanel />
        </>
      )}
    </>
  );
}

export default App;
