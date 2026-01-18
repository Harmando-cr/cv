import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { EffectComposer, DepthOfField, Bloom, Vignette } from "@react-three/postprocessing";
import Card3D from "./Card3D";
import Particles from "./Particles";
import FlipParticles from "./FlipParticles";

// Dynamic lighting based on time of day
function useDynamicLighting() {
  const [lighting, setLighting] = useState(getLightingPreset());

  useEffect(() => {
    const updateLighting = () => setLighting(getLightingPreset());
    const interval = setInterval(updateLighting, 60000);
    return () => clearInterval(interval);
  }, []);

  return lighting;
}

function getLightingPreset() {
  const hour = new Date().getHours();

  if (hour >= 6 && hour < 12) {
    // Morning - warm, energetic
    return {
      ambient: { intensity: 0.4, color: "#fff5e6" },
      main: { intensity: 1.2, color: "#ffb347", position: [10, 10, 10] },
      fill: { intensity: 0.4, color: "#87ceeb", position: [-10, -5, -10] },
      spot: { intensity: 0.9, color: "#ffd700", position: [0, 5, 5] },
    };
  } else if (hour >= 12 && hour < 18) {
    // Afternoon - neutral, balanced
    return {
      ambient: { intensity: 0.35, color: "#ffffff" },
      main: { intensity: 1, color: "#fff8e7", position: [10, 10, 10] },
      fill: { intensity: 0.5, color: "#4a9eff", position: [-10, -10, -10] },
      spot: { intensity: 1, color: "#c9a227", position: [0, 5, 5] },
    };
  } else if (hour >= 18 && hour < 21) {
    // Evening - warm sunset tones
    return {
      ambient: { intensity: 0.28, color: "#ffecd2" },
      main: { intensity: 0.9, color: "#ff7f50", position: [10, 5, 10] },
      fill: { intensity: 0.6, color: "#9370db", position: [-10, -10, -10] },
      spot: { intensity: 1.3, color: "#daa520", position: [0, 5, 5] },
    };
  } else {
    // Night - cool, dramatic
    return {
      ambient: { intensity: 0.18, color: "#1a1a3e" },
      main: { intensity: 0.7, color: "#b4c5e4", position: [10, 10, 10] },
      fill: { intensity: 0.7, color: "#4169e1", position: [-10, -10, -10] },
      spot: { intensity: 1.5, color: "#c9a227", position: [0, 5, 5] },
    };
  }
}

export default function Scene({ profile, selectedStat, onStatClick, hasRevealed, onRevealComplete, background }) {
  const [flipTrigger, setFlipTrigger] = useState(null);
  const lighting = useDynamicLighting();

  const bgGradient = background?.gradient || "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)";
  const bgEnvironment = background?.environment || "city";

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ background: bgGradient, transition: "background 0.5s ease" }}
    >
      {/* Dynamic lighting based on time of day */}
      <ambientLight intensity={lighting.ambient.intensity} color={lighting.ambient.color} />
      <pointLight
        position={lighting.main.position}
        intensity={lighting.main.intensity}
        color={lighting.main.color}
      />
      <pointLight
        position={lighting.fill.position}
        intensity={lighting.fill.intensity}
        color={lighting.fill.color}
      />
      <spotLight
        position={lighting.spot.position}
        angle={0.3}
        penumbra={1}
        intensity={lighting.spot.intensity}
        color={lighting.spot.color}
        castShadow
      />

      <Card3D
        profile={profile}
        selectedStat={selectedStat}
        onStatClick={onStatClick}
        hasRevealed={hasRevealed}
        onRevealComplete={onRevealComplete}
        onFlipTrigger={setFlipTrigger}
      />

      <FlipParticles trigger={flipTrigger} position={[0, 0, 0]} />
      <Particles count={50} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2 + 0.3}
        minPolarAngle={Math.PI / 2 - 0.3}
        maxAzimuthAngle={Math.PI / 6}
        minAzimuthAngle={-Math.PI / 6}
      />

      <Environment preset={bgEnvironment} />

      {/* Post-processing effects */}
      <EffectComposer>
        <DepthOfField
          focusDistance={0}
          focalLength={0.04}
          bokehScale={3}
          height={480}
        />
        <Bloom
          intensity={0.4}
          luminanceThreshold={0.8}
          luminanceSmoothing={0.9}
          height={300}
        />
        <Vignette
          offset={0.3}
          darkness={0.5}
          eskil={false}
        />
      </EffectComposer>
    </Canvas>
  );
}
