import { Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as random from "maath/random/dist/maath-random.esm";

const ParticlesBackground = () => {
  const ref = useRef();

  const sphere = useMemo(() => {
    return random.inSphere(new Float32Array(5000), {
      radius: 8,
    });
  }, []);

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      
      <Points
        ref={ref}
        positions={sphere}
        stride={3}
        frustumCulled
      >
        <PointMaterial
          transparent
          color="#22d3ee"
          size={0.02}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>

    </group>
  );
};

export default ParticlesBackground;