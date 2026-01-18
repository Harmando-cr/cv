import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useSpring } from "@react-spring/three";
import { animated } from "@react-spring/three";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import CardFront from "./CardFront";
import CardBack from "./CardBack";

export default function Card3D({ profile, selectedStat, onStatClick, hasRevealed, onRevealComplete, onFlipTrigger }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [revealPhase, setRevealPhase] = useState(0);
  const prevIsFlipped = useRef(null);

  const isFlipped = selectedStat !== null;

  // Detect flip changes and trigger particle explosion
  useEffect(() => {
    if (prevIsFlipped.current !== null && prevIsFlipped.current !== isFlipped && hasRevealed) {
      onFlipTrigger?.(Date.now());
    }
    prevIsFlipped.current = isFlipped;
  }, [isFlipped, hasRevealed, onFlipTrigger]);

  // Reveal animation - only runs once on initial load
  useEffect(() => {
    if (!hasRevealed && revealPhase === 0) {
      const timer = setTimeout(() => setRevealPhase(1), 300);
      return () => clearTimeout(timer);
    }
  }, [hasRevealed, revealPhase]);

  const { revealScale, revealRotationY } = useSpring({
    revealScale: hasRevealed ? 1 : (revealPhase === 0 ? 0.1 : 1),
    revealRotationY: hasRevealed ? 0 : (revealPhase === 0 ? Math.PI * 2 : 0),
    config: { mass: 2, tension: 80, friction: 18 },
    onRest: () => {
      if (revealPhase === 1 && !hasRevealed) {
        onRevealComplete();
      }
    }
  });

  const { rotationY } = useSpring({
    rotationY: isFlipped ? Math.PI : 0,
    config: { mass: 1, tension: 150, friction: 20 },
  });

  useFrame(() => {
    if (groupRef.current && !isFlipped) {
      const targetX = mousePos.y * 0.1;
      const targetY = mousePos.x * 0.1;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.1
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.1
      );
    }
  });

  const handlePointerMove = (e) => {
    if (!isFlipped) {
      const x = (e.point.x / 1.5) * 2;
      const y = (e.point.y / 2) * 2;
      setMousePos({ x, y });
    }
  };

  // Combine reveal animation with regular animations
  const combinedScale = revealScale.to(rs => rs * (hovered ? 1.05 : 1));
  const combinedRotationY = revealRotationY.to((rry) => rry + (isFlipped ? Math.PI : 0));

  // Normalize mousePos for holographic effect (convert from -1..1 to 0..1)
  const normalizedMousePos = {
    x: (mousePos.x + 1) / 2,
    y: (mousePos.y + 1) / 2
  };

  return (
    <animated.group
      ref={groupRef}
      scale={combinedScale}
      rotation-y={hasRevealed ? rotationY : combinedRotationY}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false);
        setMousePos({ x: 0, y: 0 });
      }}
      onPointerMove={handlePointerMove}
    >
      {/* Front face content */}
      <group position={[0, 0, 0.02]}>
        <Html
          transform
          distanceFactor={2.0}
          position={[0, 0, 0]}
          wrapperClass="html-wrapper"
          style={{
            width: "380px",
            height: "560px",
            background: "transparent",
            pointerEvents: isFlipped ? "none" : "auto",
            opacity: isFlipped ? 0 : 1,
            transition: "opacity 0.3s",
          }}
        >
          <CardFront profile={profile} onStatClick={onStatClick} mousePosition={normalizedMousePos} isHovered={hovered} />
        </Html>
      </group>

      {/* Back face content (rotated 180 degrees) */}
      <group position={[0, 0, -0.02]} rotation={[0, Math.PI, 0]}>
        <Html
          transform
          distanceFactor={2.0}
          position={[0, 0, 0]}
          wrapperClass="html-wrapper"
          style={{
            width: "380px",
            height: "560px",
            background: "transparent",
            pointerEvents: !isFlipped ? "none" : "auto",
            opacity: !isFlipped ? 0 : 1,
            transition: "opacity 0.3s",
          }}
        >
          <CardBack
            profile={profile}
            selectedStat={selectedStat}
            onBack={() => onStatClick(null)}
          />
        </Html>
      </group>

    </animated.group>
  );
}
