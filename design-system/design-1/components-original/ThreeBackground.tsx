'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useScroll } from 'framer-motion';
import { Mesh, MathUtils } from 'three';
import { Environment, Float } from '@react-three/drei';

function AbstractShape() {
  const meshRef = useRef<Mesh>(null);
  const { scrollYProgress } = useScroll();

  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Rotate based on time and scroll
    const time = state.clock.getElapsedTime();
    const scroll = scrollYProgress.get();
    
    meshRef.current.rotation.x = MathUtils.lerp(meshRef.current.rotation.x, time * 0.1 + scroll * 2, 0.1);
    meshRef.current.rotation.y = MathUtils.lerp(meshRef.current.rotation.y, time * 0.15 + scroll * Math.PI, 0.1);
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.5, 1]} />
        <meshStandardMaterial 
          color="#b9ff66" 
          wireframe 
          transparent 
          opacity={0.15}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
}

export function ThreeBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <AbstractShape />
      </Canvas>
    </div>
  );
}
