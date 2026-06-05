import { motion } from 'framer-motion';
import { Upload, Zap, ChartLine } from 'lucide-react';

const steps = [
  { icon: Upload, step: '01', title: 'Connect Your Data', desc: 'Integrate with your existing tools and databases' },
  { icon: Zap, step: '02', title: 'AI Processes', desc: 'Our AI analyzes and extracts actionable insights' },
  { icon: ChartLine, step: '03', title: 'Get Results', desc: 'View beautiful dashboards and automate actions' },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--text-primary)]">How It Works</h2>
          <p className="text-xl text-[var(--text-secondary)]">Get started in 3 simple steps</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] rounded-full flex items-center justify-center shadow-lg shadow-[#6366f1]/30">
                <item.icon className="w-10 h-10 text-white" />
              </div>
              <div className="text-sm text-[#6366f1] font-semibold mb-2">{item.step}</div>
              <h3 className="text-2xl font-bold mb-3 text-[var(--text-primary)]">{item.title}</h3>
              <p className="text-[var(--text-secondary)]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;