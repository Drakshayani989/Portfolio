import { Canvas, useFrame } from "@react-three/fiber";
import {
  OrbitControls,
} from "@react-three/drei";

import { useRef } from "react";

import AIOrb from "./AIOrb";
import ParticlesBackground from "./ParticlesBackground";

const MovingLight = () => {
  const lightRef = useRef();

  useFrame(({ mouse }) => {
    if (lightRef.current) {
      lightRef.current.position.x = mouse.x * 5;
      lightRef.current.position.y = mouse.y * 5;
    }
  });

  return (
    <pointLight
      ref={lightRef}
      intensity={25}
      color="#22d3ee"
      position={[0, 0, 2]}
    />
  );
};

const HeroScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      
      {/* Lights */}
      <ambientLight intensity={0.5} />

      <directionalLight
        position={[2, 2, 5]}
        intensity={2}
      />

      <MovingLight />

      {/* Particles */}
      <ParticlesBackground />

      {/* Orb */}
      <AIOrb />

      {/* Controls */}
      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.5}
      />

    </Canvas>
  );
};

export default HeroScene;