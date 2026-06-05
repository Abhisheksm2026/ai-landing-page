import { motion } from 'framer-motion';
import { MessageSquare, TrendingUp, FileText, Clock, Users, Shield } from 'lucide-react';

const useCases = [
  { icon: MessageSquare, title: 'AI Chatbots', desc: 'Build intelligent customer support chatbots that handle 80% of inquiries', color: 'from-blue-500 to-cyan-500' },
  { icon: TrendingUp, title: 'Predictive Analytics', desc: 'Forecast trends and make data-driven decisions with AI predictions', color: 'from-green-500 to-emerald-500' },
  { icon: FileText, title: 'Document Processing', desc: 'Automatically extract and organize data from PDFs and documents', color: 'from-orange-500 to-yellow-500' },
  { icon: Clock, title: 'Workflow Automation', desc: 'Automate repetitive tasks and save 20+ hours per week', color: 'from-purple-500 to-pink-500' },
  { icon: Users, title: 'Customer Segmentation', desc: 'Group customers automatically based on behavior and preferences', color: 'from-red-500 to-rose-500' },
  { icon: Shield, title: 'Fraud Detection', desc: 'Detect anomalies and prevent fraud in real-time with AI', color: 'from-indigo-500 to-violet-500' },
];

const UseCases = () => {
  return (
    <section id="use-cases" className="py-20 bg-[var(--bg-secondary)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--text-primary)]">AI Use Cases</h2>
          <p className="text-xl text-[var(--text-secondary)]">Solve real business problems with AI</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] hover:border-[#6366f1]/50 transition-all group"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[var(--text-primary)]">{item.title}</h3>
              <p className="text-[var(--text-secondary)]">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;