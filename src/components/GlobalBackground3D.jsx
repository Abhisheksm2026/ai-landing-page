import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Cloud, Sparkles } from '@react-three/drei';
import { useRef } from 'react';

const FloatingShapes = () => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.x = t * 0.1;
      groupRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={groupRef}>
        {/* Sphere */}
        <mesh position={[-3, 2, -5]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial color="#6366f1" wireframe transparent opacity={0.3} />
        </mesh>
        
        {/* Cube */}
        <mesh position={[4, -2, -6]}>
          <boxGeometry args={[0.8, 0.8, 0.8]} />
          <meshStandardMaterial color="#8b5cf6" wireframe transparent opacity={0.3} />
        </mesh>
        
        {/* Torus */}
        <mesh position={[-4, -3, -7]}>
          <torusGeometry args={[0.4, 0.15, 16, 32]} />
          <meshStandardMaterial color="#ec4899" wireframe transparent opacity={0.3} />
        </mesh>
        
        {/* Cone */}
        <mesh position={[3, 3, -8]}>
          <coneGeometry args={[0.5, 1, 32]} />
          <meshStandardMaterial color="#6366f1" wireframe transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  );
};

const GlobalBackground3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        
        {/* Animated shapes */}
        <FloatingShapes />
        
        {/* Stars */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {/* Sparkles */}
        <Sparkles 
          count={200} 
          scale={12} 
          size={3} 
          speed={0.5} 
          opacity={0.5} 
          color="#6366f1"
        />
        
        {/* Cloud effect */}
        <Cloud 
          opacity={0.1} 
          speed={0.3} 
          width={10} 
          depth={1.5} 
          segments={20} 
          color="#8b5cf6"
        />
      </Canvas>
    </div>
  );
};

export default GlobalBackground3D;