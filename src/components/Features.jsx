import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { Brain, Zap, Shield, BarChart3, Bot, Globe } from 'lucide-react';
import { useRef } from 'react';

const features = [
  { icon: Brain, title: 'AI-Powered Insights', desc: 'Deep learning algorithms that understand your data' },
  { icon: Zap, title: 'Lightning Fast', desc: 'Process millions of data points in seconds' },
  { icon: Shield, title: 'Enterprise Security', desc: 'Bank-grade encryption and compliance' },
  { icon: BarChart3, title: 'Advanced Analytics', desc: 'Beautiful dashboards and real-time reports' },
  { icon: Bot, title: 'Automated Workflows', desc: 'Set up AI agents to handle repetitive tasks' },
  { icon: Globe, title: 'Global Scale', desc: 'Deploy anywhere with our cloud infrastructure' },
];

const ThreeDCard = ({ children, index }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 15 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 15 });

  const handleMouseMove = (event) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000"
    >
      {children}
    </motion.div>
  );
};

const Features = () => {
  const { scrollYProgress } = useScroll();
  
  const yParallax = useTransform(scrollYProgress, [0, 1], ['0px', '-100px']);

  return (
    <section id="features" className="py-20 bg-[var(--bg-secondary)] relative overflow-hidden transition-colors duration-300">
      {/* Parallax background elements */}
      <motion.div 
        className="absolute top-20 left-10 w-64 h-64 bg-[#6366f1]/5 rounded-full blur-3xl"
        style={{ y: useTransform(scrollYProgress, [0, 1], ['0px', '200px']) }}
      />
      <motion.div 
        className="absolute bottom-20 right-10 w-96 h-96 bg-[#8b5cf6]/5 rounded-full blur-3xl"
        style={{ y: useTransform(scrollYProgress, [0, 1], ['0px', '-150px']) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--text-primary)]">Powerful AI Features</h2>
          <p className="text-xl text-[var(--text-secondary)]">Everything you need to succeed</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <ThreeDCard key={index} index={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                style={{ 
                  y: useTransform(scrollYProgress, [0, 1], [`${index * 20}px`, `${-index * 30}px`]) 
                }}
                className="p-6 bg-[var(--card-bg)] backdrop-blur-sm rounded-xl border border-[var(--border-color)] hover:border-[#6366f1]/50 transition-colors group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/10 to-[#8b5cf6]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <feature.icon 
                  className="w-12 h-12 text-[#6366f1] mb-4 group-hover:scale-110 transition-transform relative z-10" 
                  style={{ 
                    transform: 'translateZ(20px)',
                    transition: 'transform 0.3s ease'
                  }} 
                />
                <h3 className="text-xl font-semibold mb-2 text-[var(--text-primary)] relative z-10">{feature.title}</h3>
                <p className="text-[var(--text-secondary)] relative z-10">{feature.desc}</p>
              </motion.div>
            </ThreeDCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;