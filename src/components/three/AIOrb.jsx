import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";

const AIOrb = ({ position = [0, 0, 0] }) => {
  return (
    <Float
      position={position}
      speed={2}
      rotationIntensity={1.5}
      floatIntensity={2}
    >
      <Sphere args={[1.4, 128, 128]}>
        <MeshDistortMaterial
          color="#22d3ee"
          attach="material"
          distort={0.4}
          speed={2}
          roughness={0}
        />
      </Sphere>
    </Float>
  );
};

export default AIOrb;