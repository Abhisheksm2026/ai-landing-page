import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// ✅ 3D Logo Mesh Component (useFrame MUST be here, inside Canvas)
const LogoMesh = () => {
  const meshRef = useRef();
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = mouseY * 0.5 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
      meshRef.current.rotation.y = mouseX * 0.5 + Math.cos(state.clock.getElapsedTime() * 0.5) * 0.1;
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.05;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <>
      {/* Outer wireframe icosahedron */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial 
          color="#6366f1" 
          wireframe 
          transparent 
          opacity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Inner glowing core */}
      <mesh>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial 
          color="#ec4899" 
          emissive="#ec4899"
          emissiveIntensity={0.5}
          transparent
          opacity={0.8}
        />
      </mesh>
    </>
  );
};

// ✅ Logo Container (handles mouse move, renders Canvas)
const Logo3D = () => {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setMouseX(x);
    setMouseY(y);
  };

  return (
    <div 
      className="w-10 h-10 relative"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setMouseX(0); setMouseY(0); }}
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        
        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
          <LogoMesh /> {/* ✅ useFrame is now inside Canvas */}
        </Float>
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 backdrop-blur-md border-b transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-[#0f0f1a]/90 border-white/10' 
        : 'bg-white/90 border-gray-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <Logo3D />
            <span className="text-2xl font-bold bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent animate-gradient-loop">
              AIStudio
            </span>
          </motion.div>

          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                href={item.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`transition-colors duration-300 text-sm font-medium ${
                  theme === 'dark' 
                    ? 'text-gray-300 hover:text-[#6366f1]' 
                    : 'text-gray-700 hover:text-[#6366f1]'
                }`}
              >
                {item.name}
              </motion.a>
            ))}
            
            <motion.button
              onClick={toggleTheme}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark' 
                  ? 'bg-white/10 hover:bg-white/20 text-white' 
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
              }`}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="px-6 py-2 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-lg font-semibold text-white hover:opacity-90 transition-opacity text-sm"
            >
              Get Started
            </motion.button>
          </div>

          <button 
            className={`md:hidden ${theme === 'dark' ? 'text-white' : 'text-gray-800'}`} 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className={`md:hidden border-t transition-colors duration-300 ${
            theme === 'dark' 
              ? 'bg-[#0f0f1a] border-white/10' 
              : 'bg-white border-gray-200'
          }`}
        >
          <div className="px-4 py-4 space-y-3">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`block transition-colors text-sm font-medium ${
                  theme === 'dark' 
                    ? 'text-gray-300 hover:text-[#6366f1]' 
                    : 'text-gray-700 hover:text-[#6366f1]'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            
            <button
              onClick={toggleTheme}
              className={`w-full p-2 rounded-lg transition-colors flex items-center justify-center gap-2 ${
                theme === 'dark' 
                  ? 'bg-white/10 text-white' 
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
            
            <button className="w-full px-6 py-2 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-lg font-semibold text-white text-sm">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;