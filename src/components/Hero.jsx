import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars } from '@react-three/drei';
import { useRef } from 'react';

// ✅ 3D Mesh Component (useFrame MUST be here, inside Canvas)
const HeroMesh = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial 
          color="#6366f1" 
          wireframe 
          transparent 
          opacity={0.15}
        />
      </mesh>
    </Float>
  );
};

// ✅ 3D Container (renders Canvas, does NOT use useFrame)
const Hero3D = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        
        <HeroMesh /> {/* ✅ useFrame is now inside Canvas */}
        
        <Sparkles 
          count={300} 
          scale={10} 
          size={2} 
          speed={0.4} 
          opacity={0.4} 
          color="#8b5cf6"
        />
        
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1}
        />
      </Canvas>
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 bg-[var(--bg-primary)]">
      <Hero3D />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-[var(--text-primary)]"
        >
          Transform Your Business
          <br />
          <span className="bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent animate-gradient-loop">
            with AI
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-[var(--text-secondary)] mb-8 max-w-3xl mx-auto"
        >
          Harness the power of artificial intelligence to automate workflows, 
          gain insights, and scale your business faster than ever.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="px-8 py-4 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-lg font-semibold text-lg text-white hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
            Get Started Free <ArrowRight size={20} />
          </button>
          <button className="px-8 py-4 bg-[var(--card-bg)] backdrop-blur-md border border-[var(--border-color)] rounded-lg font-semibold text-lg text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors flex items-center justify-center gap-2">
            <Play size={20} /> Watch Demo
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 text-[var(--text-secondary)]"
        >
          <p className="text-sm">Trusted by 10,000+ companies worldwide</p>
          <div className="flex justify-center gap-8 mt-4 opacity-60 text-sm font-medium">
            <span>Google</span>
            <span>Microsoft</span>
            <span>Amazon</span>
            <span>Meta</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;