import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

/* Floating particle field */
const ParticleField = ({ count = 3000 }) => {
  const ref = useRef();

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 0.08;
    ref.current.rotation.x = t * 0.5;
    ref.current.rotation.y = t;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#00e5ff"
        size={0.04}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
};

/* Central glowing orb */
const GlowOrb = ({ mouseX, mouseY }) => {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.y = t * 0.3;
    // Subtle mouse tracking
    meshRef.current.position.x = mouseX.current * 0.8;
    meshRef.current.position.y = -mouseY.current * 0.8;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#6c63ff"
          attach="material"
          distort={0.45}
          speed={3}
          roughness={0}
          metalness={0.8}
          emissive="#00e5ff"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </Float>
  );
};

/* Orbiting ring */
const OrbitRing = ({ radius, speed, color }) => {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.x = state.clock.getElapsedTime() * speed;
    ref.current.rotation.y = state.clock.getElapsedTime() * speed * 0.7;
  });
  return (
    <mesh ref={ref}>
      <torusGeometry args={[radius, 0.015, 16, 120]} />
      <meshBasicMaterial color={color} transparent opacity={0.5} />
    </mesh>
  );
};

/* Main 3D Scene */
const Scene = ({ mouseX, mouseY }) => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} color="#6c63ff" intensity={2} />
      <pointLight position={[-10, -10, -5]} color="#00e5ff" intensity={1.5} />

      <ParticleField count={3000} />
      <GlowOrb mouseX={mouseX} mouseY={mouseY} />
      <OrbitRing radius={2.5} speed={0.4} color="#00e5ff" />
      <OrbitRing radius={3.2} speed={-0.25} color="#6c63ff" />
      <OrbitRing radius={4.0} speed={0.15} color="#a855f7" />
    </>
  );
};

const Hero3D = ({ mouseX, mouseY }) => {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
      >
        <Scene mouseX={mouseX} mouseY={mouseY} />
      </Canvas>
    </div>
  );
};

export default Hero3D;
