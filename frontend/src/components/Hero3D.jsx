import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float } from '@react-three/drei';

/* Floating particle field - representing data flow */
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
      <PointMaterial transparent color="#00e5ff" size={0.04} sizeAttenuation depthWrite={false} opacity={0.5} />
    </Points>
  );
};

/* Software/Data Blocks related element with scroll animation */
const TechCore = () => {
  const groupRef = useRef();
  const innerRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Base idle animation
    innerRef.current.rotation.x = t * 0.5;
    innerRef.current.rotation.y = t * 0.8;
    
    ringRef1.current.rotation.x = t * 0.2;
    ringRef1.current.rotation.y = t * 0.3;

    ringRef2.current.rotation.x = -t * 0.15;
    ringRef2.current.rotation.y = -t * 0.25;

    // Scroll based 3D animation
    const scrollY = window.scrollY;
    
    // Rotate the entire group based on scroll
    // React to scroll instantly but smooth it out 
    const targetRotationY = scrollY * 0.005;
    const targetRotationX = scrollY * 0.002;
    
    groupRef.current.rotation.y += (targetRotationY - groupRef.current.rotation.y) * 0.1;
    groupRef.current.rotation.x += (targetRotationX - groupRef.current.rotation.x) * 0.1;
    
    // Move the group slightly down/up on scroll
    groupRef.current.position.y = -scrollY * 0.002;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        {/* Inner Data Core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.2, 1]} />
          <meshBasicMaterial color="#6c63ff" wireframe opacity={0.3} transparent />
        </mesh>
        
        {/* Core Glow */}
        <mesh>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color="#00e5ff" emissive="#00e5ff" emissiveIntensity={2} />
        </mesh>

        {/* Orbiting Tech Rings */}
        <mesh ref={ringRef1} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.5, 0.02, 16, 100]} />
          <meshBasicMaterial color="#00e5ff" />
        </mesh>
        <mesh ref={ringRef2} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[3.2, 0.02, 16, 100]} />
          <meshBasicMaterial color="#a855f7" />
        </mesh>

        {/* Floating Data Blocks (Representing code/software modules) */}
        {[...Array(10)].map((_, i) => (
          <mesh 
             key={i} 
             position={[
                Math.sin((i / 10) * Math.PI * 2) * 4, 
                Math.cos((i / 5) * Math.PI) * 2, 
                Math.cos((i / 10) * Math.PI * 2) * 4
             ]}
             rotation={[Math.random() * Math.PI, Math.random() * Math.PI, 0]}
          >
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshStandardMaterial color="#6c63ff" wireframe />
          </mesh>
        ))}
        
        {/* Additional connections / smaller data nodes */}
        {[...Array(15)].map((_, i) => (
          <mesh 
             key={`node-${i}`} 
             position={[
                Math.cos((i / 15) * Math.PI * 2) * 3, 
                Math.sin((i / 3) * Math.PI) * 3, 
                Math.sin((i / 15) * Math.PI * 2) * 3
             ]}
          >
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshBasicMaterial color="#00e5ff" />
          </mesh>
        ))}
      </Float>
    </group>
  );
};

const Scene = () => (
  <>
    <ambientLight intensity={0.4} />
    <pointLight position={[10, 10, 10]} color="#6c63ff" intensity={1.5} />
    <pointLight position={[-10, -10, -5]} color="#00e5ff" intensity={1} />
    <ParticleField count={3000} />
    <TechCore />
  </>
);

const Hero3D = ({ mouseX, mouseY }) => (
  <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
      dpr={[1, 2]}
    >
      <Scene />
    </Canvas>
  </div>
);

export default Hero3D;
