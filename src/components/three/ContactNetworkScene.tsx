import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createParticleGlowTexture } from './proceduralTextures';

interface ContactNetworkSceneProps {
  dpr: [number, number];
}

const NetworkGlobe: React.FC = () => {
  const globeRef = useRef<THREE.Group>(null);
  const particleTex = useMemo(() => createParticleGlowTexture(), []);

  const nodePositions = useMemo(() => {
    const count = 48;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.08;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, []);

  useEffect(() => {
    return () => {
      particleTex.dispose();
      nodePositions.dispose();
    };
  }, [particleTex, nodePositions]);

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
      globeRef.current.rotation.x += delta * 0.03;
    }
  });

  return (
    <group ref={globeRef} position={[1.4, 0, -0.5]}>
      <mesh>
        <icosahedronGeometry args={[2.05, 2]} />
        <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0.2, 0]}>
        <torusGeometry args={[2.45, 0.01, 10, 96]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.28} />
      </mesh>
      <points geometry={nodePositions}>
        <pointsMaterial
          size={0.16}
          map={particleTex}
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export const ContactNetworkScene: React.FC<ContactNetworkSceneProps> = ({ dpr }) => {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.7} />
      <NetworkGlobe />
    </Canvas>
  );
};

export default ContactNetworkScene;
