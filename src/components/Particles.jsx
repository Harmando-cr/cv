import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Particles({ count = 50 }) {
  const mesh = useRef();
  const light = useRef();

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const time = Math.random() * 100;
      const factor = 20 + Math.random() * 100;
      const speed = 0.01 + Math.random() / 200;
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 10;

      temp.push({ time, factor, speed, x, y, z });
    }
    return temp;
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    particles.forEach((particle, i) => {
      let { time, factor, speed, x, y, z } = particle;

      time = particle.time += speed;

      const s = Math.cos(time);

      dummy.position.set(
        x + Math.sin((time / 10) * factor) * 0.5,
        y + Math.cos((time / 10) * factor) * 0.5,
        z + Math.sin((time / 10) * factor) * 0.5
      );

      dummy.scale.setScalar(Math.abs(s) * 0.03 + 0.01);
      dummy.updateMatrix();

      mesh.current.setMatrixAt(i, dummy.matrix);
    });

    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <pointLight ref={light} distance={40} intensity={2} color="#c9a227" />
      <instancedMesh ref={mesh} args={[null, null, count]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color="#c9a227"
          emissive="#c9a227"
          emissiveIntensity={2}
          toneMapped={false}
        />
      </instancedMesh>
    </>
  );
}
