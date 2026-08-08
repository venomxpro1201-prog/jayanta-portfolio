import React, { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// Interactive Rotating Wireframe Object + Particles
function AbstractCore({ mouse }: { mouse: React.RefObject<{ x: number; y: number }> }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const innerMeshRef = useRef<THREE.Mesh>(null!);
  const particlesRef = useRef<THREE.Points>(null!);

  // Generate ~2000 random floating star/dust particles in a sphere
  const particlesCount = 1800;
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(particlesCount * 3);
    const col = new Float32Array(particlesCount * 3);

    const color1 = new THREE.Color('#6366F1'); // Indigo
    const color2 = new THREE.Color('#A855F7'); // Purple
    const color3 = new THREE.Color('#EC4899'); // Pink

    for (let i = 0; i < particlesCount; i++) {
      // Sphere distribution
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 4.5 + 1.2;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Color gradient selection
      const mixRatio = Math.random();
      const c = mixRatio < 0.5 ? color1.clone().lerp(color2, mixRatio * 2) : color2.clone().lerp(color3, (mixRatio - 0.5) * 2);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return [pos, col];
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Slow auto rotation
    meshRef.current.rotation.x += delta * 0.15;
    meshRef.current.rotation.y += delta * 0.22;

    if (innerMeshRef.current) {
      innerMeshRef.current.rotation.x -= delta * 0.18;
      innerMeshRef.current.rotation.y += delta * 0.3;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.05;
      particlesRef.current.rotation.x += delta * 0.02;
    }

    // Cursor tilt lerp (smoothly tilt object toward mouse)
    const targetX = (mouse.current.y * Math.PI) / 6;
    const targetY = (mouse.current.x * Math.PI) / 6;

    meshRef.current.rotation.x += (targetX - meshRef.current.rotation.x) * 0.05;
    meshRef.current.rotation.y += (targetY - meshRef.current.rotation.y) * 0.05;
  });

  return (
    <group>
      {/* Outer Floating Wireframe Icosahedron */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={meshRef} scale={2.2}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            wireframe
            color="#A855F7"
            emissive="#6366F1"
            emissiveIntensity={0.4}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Inner Dense Core */}
      <Float speed={2.5} rotationIntensity={0.8} floatIntensity={0.8}>
        <mesh ref={innerMeshRef} scale={1.2}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            wireframe
            color="#EC4899"
            emissive="#A855F7"
            emissiveIntensity={0.6}
            roughness={0.1}
          />
        </mesh>
      </Float>

      {/* Particle Swarm */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          vertexColors
          transparent
          opacity={0.7}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export const Scene3D: React.FC = () => {
  const mouse = useRef({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    // Detect reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleMotionChange);

    // Detect WebGL capability
    try {
      const canvas = document.createElement('canvas');
      const isSupported = Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
      setHasWebGL(isSupported);
    } catch {
      setHasWebGL(false);
    }

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse to -1 to +1
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      mediaQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Fallback for prefers-reduced-motion or unsupported WebGL
  if (reducedMotion || !hasWebGL) {
    return (
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-600 blur-[100px] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-30 md:opacity-40 lg:opacity-50 transition-opacity duration-1000">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#A855F7" />
        <pointLight position={[-10, -10, -10]} intensity={1.0} color="#6366F1" />
        <directionalLight position={[0, 5, 5]} intensity={1.2} />
        <AbstractCore mouse={mouse} />
      </Canvas>
    </div>
  );
};

export default Scene3D;
