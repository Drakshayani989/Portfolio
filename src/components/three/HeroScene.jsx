import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import { useEffect, useRef } from "react";

import gsap from "gsap";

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

const CameraAnimation = () => {
  const { camera } = useThree();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      gsap.to(camera.position, {
        z: 5 - scrollY * 0.002,
        x: scrollY * 0.0005,
        duration: 1.5,
        ease: "power3.out",
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [camera]);

  return null;
};

const HeroScene = () => {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>

      {/* Camera Animation */}
      <CameraAnimation />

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
      <AIOrb position={[0, -0.8, 0]} />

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