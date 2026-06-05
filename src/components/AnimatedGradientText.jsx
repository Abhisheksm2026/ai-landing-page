import { motion } from 'framer-motion';

const AnimatedGradientText = ({ children, className = '' }) => {
  return (
    <motion.span
      className={`inline-block bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] via-[#06b6d4] to-[#6366f1] bg-[length:400%_auto] bg-clip-text text-transparent ${className}`}
      animate={{
        backgroundPosition: ['0% center', '100% center', '0% center'],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{
        backgroundSize: '400% auto',
      }}
    >
      {children}
    </motion.span>
  );
};

export default AnimatedGradientText;