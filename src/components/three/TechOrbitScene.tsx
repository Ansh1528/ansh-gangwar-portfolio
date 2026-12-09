import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { orbitTechnologies } from '@/data/skills';
import { createOrbitPillTexture } from './proceduralTextures';

interface TechOrbitSceneProps {
  dpr: [number, number];
}

const OrbitRig: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const badgeRefs = useRef<(THREE.Sprite | null)[]>([]);

  const badgeTextures = useMemo(() => {
    return orbitTechnologies.map((tech) =>
      createOrbitPillTexture(tech.short, tech.name, tech.color)
    );
  }, []);

  useEffect(() => {
    return () => {
      badgeTextures.forEach((tex) => tex.dispose());
    };
  }, [badgeTextures]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4;
      coreRef.current.rotation.x += delta * 0.2;
    }

    badgeRefs.current.forEach((sprite, idx) => {
      if (!sprite) return;
      const angle = t * 0.42 + (idx / orbitTechnologies.length) * Math.PI * 2;
      const radius = idx % 2 === 0 ? 2.15 : 1.72;
      const yTilt = idx % 2 === 0 ? Math.sin(angle * 2) * 0.48 : Math.cos(angle * 2) * 0.58;
      sprite.position.set(Math.cos(angle) * radius, yTilt, Math.sin(angle) * radius);
    });

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Analytics Core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#38BDF8"
          emissive="#8B5CF6"
          emissiveIntensity={0.45}
          wireframe
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial
          color="#0B1120"
          emissive="#22D3EE"
          emissiveIntensity={0.55}
          roughness={0.25}
        />
      </mesh>

      {/* Orbital Rings */}
      <mesh rotation={[Math.PI / 2.2, 0.25, 0]}>
        <torusGeometry args={[2.15, 0.015, 12, 96]} />
        <meshBasicMaterial color="#38BDF8" transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 1.85, -0.35, 0]}>
        <torusGeometry args={[1.72, 0.015, 12, 96]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.35} />
      </mesh>

      {/* Orbiting Technology Sprites */}
      {orbitTechnologies.map((tech, idx) => (
        <sprite
          key={tech.name}
          ref={(el) => {
            badgeRefs.current[idx] = el;
          }}
          scale={[1.15, 0.5, 1]}
        >
          <spriteMaterial map={badgeTextures[idx]} transparent />
        </sprite>
      ))}
    </group>
  );
};

export const TechOrbitScene: React.FC<TechOrbitSceneProps> = ({ dpr }) => {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.55, 5.1], fov: 44 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.85} />
      <pointLight position={[3, 4, 4]} intensity={1.2} color="#38BDF8" />
      <pointLight position={[-3, -2, 3]} intensity={1} color="#8B5CF6" />
      <OrbitRig />
    </Canvas>
  );
};

export default TechOrbitScene;
