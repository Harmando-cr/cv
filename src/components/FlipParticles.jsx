import { useRef, useMemo, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function FlipParticles({ trigger, position = [0, 0, 0] }) {
  const mesh = useRef();
  const [isActive, setIsActive] = useState(false);
  const [startTime, setStartTime] = useState(0);

  const count = 60;
  const duration = 1.2;

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Generate particles with radial velocities
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      // Random angle on sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      // Radial velocity
      const speed = 3 + Math.random() * 4;
      const vx = Math.sin(phi) * Math.cos(theta) * speed;
      const vy = Math.sin(phi) * Math.sin(theta) * speed * 0.8;
      const vz = Math.cos(phi) * speed;

      // Random size and rotation
      const size = 0.015 + Math.random() * 0.025;
      const rotationSpeed = (Math.random() - 0.5) * 15;

      temp.push({
        vx,
        vy,
        vz,
        size,
        rotationSpeed,
        gravity: -3 - Math.random() * 2,
        drag: 0.96 + Math.random() * 0.02,
      });
    }
    return temp;
  }, []);

  // Current positions stored in ref
  const currentPositions = useRef(
    particles.map(() => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0 }))
  );

  // Detect flip trigger change
  useEffect(() => {
    if (trigger !== null && trigger !== undefined) {
      setIsActive(true);
      setStartTime(Date.now());
      // Reset positions
      particles.forEach((p, i) => {
        currentPositions.current[i] = {
          x: position[0],
          y: position[1],
          z: position[2],
          vx: p.vx,
          vy: p.vy,
          vz: p.vz,
        };
      });
    }
  }, [trigger, particles, position]);

  useFrame((state, delta) => {
    if (!isActive || !mesh.current) return;

    const elapsed = (Date.now() - startTime) / 1000;

    if (elapsed > duration) {
      setIsActive(false);
      // Hide particles
      particles.forEach((_, i) => {
        dummy.position.set(0, -100, 0);
        dummy.scale.setScalar(0);
        dummy.updateMatrix();
        mesh.current.setMatrixAt(i, dummy.matrix);
      });
      mesh.current.instanceMatrix.needsUpdate = true;
      return;
    }

    const progress = elapsed / duration;
    const fadeOut = 1 - Math.pow(progress, 1.5);

    particles.forEach((particle, i) => {
      const pos = currentPositions.current[i];

      // Apply physics
      pos.vx *= particle.drag;
      pos.vy *= particle.drag;
      pos.vz *= particle.drag;
      pos.vy += particle.gravity * delta;

      pos.x += pos.vx * delta;
      pos.y += pos.vy * delta;
      pos.z += pos.vz * delta;

      dummy.position.set(pos.x, pos.y, pos.z);
      dummy.scale.setScalar(particle.size * fadeOut);
      dummy.rotation.x += particle.rotationSpeed * delta;
      dummy.rotation.y += particle.rotationSpeed * delta * 0.7;
      dummy.updateMatrix();

      mesh.current.setMatrixAt(i, dummy.matrix);
    });

    mesh.current.instanceMatrix.needsUpdate = true;
  });

  if (!isActive) return null;

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color="#c9a227"
        emissive="#c9a227"
        emissiveIntensity={3}
        toneMapped={false}
        transparent
        opacity={0.9}
      />
    </instancedMesh>
  );
}
