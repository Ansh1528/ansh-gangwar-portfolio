import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import {
  createDashboardPanelTexture,
  createParticleGlowTexture,
  createSymbolBadgeTexture,
} from './proceduralTextures';

interface HeroSceneProps {
  enableMouseParallax: boolean;
  particleCount: number;
  dpr: [number, number];
}

const BAR_CONFIG = [
  { x: -1.5, baseHeight: 0.95, color: '#38BDF8', phase: 0.2 },
  { x: -0.9, baseHeight: 1.45, color: '#22D3EE', phase: 0.9 },
  { x: -0.3, baseHeight: 1.18, color: '#8B5CF6', phase: 1.6 },
  { x: 0.3, baseHeight: 1.85, color: '#38BDF8', phase: 2.3 },
  { x: 0.9, baseHeight: 1.52, color: '#22D3EE', phase: 3.0 },
  { x: 1.5, baseHeight: 2.15, color: '#8B5CF6', phase: 3.7 },
];

const NETWORK_NODES: [number, number, number][] = [
  [-2.1, 1.3, -0.7],
  [-1.2, 2.0, 0.2],
  [0.1, 2.25, -0.4],
  [1.4, 1.9, 0.5],
  [2.2, 1.0, -0.5],
  [1.9, -0.6, 0.7],
  [0.7, -1.35, -0.8],
  [-0.8, -1.25, 0.6],
  [-1.95, -0.3, 0.4],
  [0.0, 0.35, 1.15],
  [-0.4, 0.8, -1.2],
  [0.95, 0.45, -1.1],
];

const NETWORK_EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 8],
  [8, 0],
  [1, 9],
  [3, 9],
  [7, 9],
  [2, 10],
  [10, 11],
  [11, 4],
  [6, 11],
];

const AnalyticsCore: React.FC<{ enableMouseParallax: boolean; particleCount: number }> = ({
  enableMouseParallax,
  particleCount,
}) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const barRefs = useRef<(THREE.Mesh | null)[]>([]);
  const particlesRef = useRef<THREE.Points>(null);

  const textures = useMemo(() => {
    return {
      particle: createParticleGlowTexture(),
      sqlBadge: createSymbolBadgeTexture('SQL', 'SELECT · JOIN', '#22D3EE'),
      pythonBadge: createSymbolBadgeTexture('Python', 'Pandas · EDA', '#38BDF8'),
      panelLeft: createDashboardPanelTexture('KPI_TREND', [0.45, 0.68, 0.55, 0.85, 0.78, 0.94, 0.99]),
      panelRight: createDashboardPanelTexture('BI_SEGMENTS', [0.82, 0.62, 0.91, 0.48, 0.73, 0.88, 0.66]),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((tex) => tex.dispose());
    };
  }, [textures]);

  // 3D Spline Line Graph above the bars
  const lineCurveGeometry = useMemo(() => {
    const points = BAR_CONFIG.map(
      (b, idx) => new THREE.Vector3(b.x, b.baseHeight - 0.65 + Math.sin(idx) * 0.14, 0.52)
    );
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 44, 0.028, 8, false);
  }, []);

  // Network edge geometry
  const networkLinesGeometry = useMemo(() => {
    const positions = new Float32Array(NETWORK_EDGES.length * 6);
    NETWORK_EDGES.forEach(([aIdx, bIdx], i) => {
      const a = NETWORK_NODES[aIdx];
      const b = NETWORK_NODES[bIdx];
      positions[i * 6 + 0] = a[0];
      positions[i * 6 + 1] = a[1];
      positions[i * 6 + 2] = a[2];
      positions[i * 6 + 3] = b[0];
      positions[i * 6 + 4] = b[1];
      positions[i * 6 + 5] = b[2];
    });
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, []);

  // Glowing particle cloud
  const particleGeometry = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.1 + ((i * 73) % 100) * 0.025;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.8;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [particleCount]);

  useEffect(() => {
    return () => {
      lineCurveGeometry.dispose();
      networkLinesGeometry.dispose();
      particleGeometry.dispose();
    };
  }, [lineCurveGeometry, networkLinesGeometry, particleGeometry]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.24;
      sphereRef.current.rotation.x = Math.sin(t * 0.35) * 0.14;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.28;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= delta * 0.2;
    }

    barRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const cfg = BAR_CONFIG[idx];
      const pulse = 1 + Math.sin(t * 1.6 + cfg.phase) * 0.12;
      mesh.scale.y = pulse;
      mesh.position.y = -1.05 + (cfg.baseHeight * pulse) / 2;
    });

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.06;
    }

    if (rootGroupRef.current) {
      const targetRotY = enableMouseParallax ? state.pointer.x * 0.28 : Math.sin(t * 0.25) * 0.08;
      const targetRotX = enableMouseParallax ? -state.pointer.y * 0.16 : 0.05;
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(rootGroupRef.current.rotation.y, targetRotY, 0.05);
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(rootGroupRef.current.rotation.x, targetRotX, 0.05);
    }

    // Subtle camera drift
    if (enableMouseParallax) {
      state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 0.35, 0.04);
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.35 + state.pointer.y * 0.25, 0.04);
    } else {
      state.camera.position.x = Math.sin(t * 0.3) * 0.18;
      state.camera.position.y = 0.35 + Math.cos(t * 0.25) * 0.08;
    }
    state.camera.lookAt(0, 0.05, 0);
  });

  return (
    <group ref={rootGroupRef}>
      {/* Central Rotating Data Sphere */}
      <group position={[0, 0.15, -0.35]}>
        <mesh ref={sphereRef}>
          <icosahedronGeometry args={[1.15, 2]} />
          <meshBasicMaterial color="#38BDF8" wireframe transparent opacity={0.26} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.78, 24, 24]} />
          <meshStandardMaterial
            color="#0B1120"
            emissive="#1E3A8A"
            emissiveIntensity={0.45}
            roughness={0.35}
            metalness={0.6}
            transparent
            opacity={0.72}
          />
        </mesh>
        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[1.55, 0.014, 12, 96]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.5} />
        </mesh>
        <mesh ref={ringBRef} rotation={[-Math.PI / 3.2, -0.45, 0]}>
          <torusGeometry args={[1.82, 0.012, 12, 96]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.42} />
        </mesh>
      </group>

      {/* Connected Network Nodes */}
      <group>
        <lineSegments geometry={networkLinesGeometry}>
          <lineBasicMaterial color="#38BDF8" transparent opacity={0.28} />
        </lineSegments>
        {NETWORK_NODES.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[0.048, 12, 12]} />
            <meshBasicMaterial color={idx % 2 === 0 ? '#22D3EE' : '#8B5CF6'} />
          </mesh>
        ))}
      </group>

      {/* Floating 3D Bar Charts */}
      <group position={[0, 0, 0.55]}>
        {BAR_CONFIG.map((bar, idx) => (
          <mesh
            key={bar.x}
            ref={(el) => {
              barRefs.current[idx] = el;
            }}
            position={[bar.x, -1.05 + bar.baseHeight / 2, 0]}
          >
            <boxGeometry args={[0.28, bar.baseHeight, 0.28]} />
            <meshStandardMaterial
              color={bar.color}
              emissive={bar.color}
              emissiveIntensity={0.35}
              metalness={0.3}
              roughness={0.22}
              transparent
              opacity={0.88}
            />
          </mesh>
        ))}

        {/* Base grid plane under bars */}
        <mesh position={[0, -1.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.9, 0.9]} />
          <meshBasicMaterial color="#38BDF8" transparent opacity={0.09} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Animated Line Graph Ribbon & Nodes */}
      <group>
        <mesh geometry={lineCurveGeometry}>
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#22D3EE"
            emissiveIntensity={0.65}
            roughness={0.2}
          />
        </mesh>
        {BAR_CONFIG.map((b, idx) => (
          <mesh
            key={`node-${idx}`}
            position={[b.x, b.baseHeight - 0.65 + Math.sin(idx) * 0.14, 0.52]}
          >
            <sphereGeometry args={[0.068, 16, 16]} />
            <meshBasicMaterial color="#F8FAFC" />
          </mesh>
        ))}
      </group>

      {/* Transparent 3D Dashboard Glass Panels */}
      <Float speed={1.5} rotationIntensity={0.18} floatIntensity={0.35}>
        <mesh position={[-2.05, 0.85, -0.55]} rotation={[0.08, 0.42, -0.04]}>
          <planeGeometry args={[1.65, 1.02]} />
          <meshBasicMaterial
            map={textures.panelLeft}
            transparent
            opacity={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Float>

      <Float speed={1.35} rotationIntensity={0.15} floatIntensity={0.32}>
        <mesh position={[2.05, 0.72, -0.45]} rotation={[0.04, -0.42, 0.04]}>
          <planeGeometry args={[1.6, 0.98]} />
          <meshBasicMaterial
            map={textures.panelRight}
            transparent
            opacity={0.88}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Float>

      {/* Floating SQL & Python Symbol Badges */}
      <Float speed={1.9} rotationIntensity={0.22} floatIntensity={0.45}>
        <mesh position={[-1.65, 1.92, 0.45]} rotation={[0, 0.22, 0]}>
          <planeGeometry args={[1.15, 0.5]} />
          <meshBasicMaterial map={textures.sqlBadge} transparent side={THREE.DoubleSide} />
        </mesh>
      </Float>

      <Float speed={2.1} rotationIntensity={0.2} floatIntensity={0.42}>
        <mesh position={[1.7, 1.82, 0.5]} rotation={[0, -0.22, 0]}>
          <planeGeometry args={[1.22, 0.52]} />
          <meshBasicMaterial map={textures.pythonBadge} transparent side={THREE.DoubleSide} />
        </mesh>
      </Float>

      {/* Glowing Data Particles */}
      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          size={0.14}
          map={textures.particle}
          transparent
          opacity={0.78}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
};

export const HeroScene: React.FC<HeroSceneProps> = ({
  enableMouseParallax,
  particleCount,
  dpr,
}) => {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0.35, 6.2], fov: 46 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[5, 6, 5]} intensity={1.4} color="#F8FAFC" />
      <pointLight position={[-4, 2, 4]} intensity={1.3} color="#38BDF8" />
      <pointLight position={[4, -2, 3]} intensity={1.1} color="#8B5CF6" />
      <AnalyticsCore enableMouseParallax={enableMouseParallax} particleCount={particleCount} />
    </Canvas>
  );
};

export default HeroScene;
