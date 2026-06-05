import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    description: 'Perfect for small teams getting started with AI',
    features: ['5,000 AI requests/month', '2 AI models', 'Basic analytics', 'Email support', 'API access'],
    popular: false,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/month',
    description: 'For growing businesses needing more power',
    features: ['50,000 AI requests/month', '10 AI models', 'Advanced analytics', 'Priority support', 'API access', 'Custom integrations', 'Team collaboration'],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: '$499',
    period: '/month',
    description: 'Full-featured solution for large organizations',
    features: ['Unlimited AI requests', 'All AI models', 'Custom analytics', '24/7 phone support', 'API access', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee', 'On-premise deployment'],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-20 bg-[var(--bg-primary)] relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--text-primary)]">Simple Pricing</h2>
          <p className="text-xl text-[var(--text-secondary)]">Choose the plan that fits your needs</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, z: -50 }}
              whileInView={{ opacity: 1, y: 0, z: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, z: 20 }}
              className={`relative p-8 bg-[var(--card-bg)] backdrop-blur-sm rounded-2xl border ${
                plan.popular ? 'border-[#6366f1] ring-2 ring-[#6366f1]/20' : 'border-[var(--border-color)]'
              } transform-style-3d`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                  <span className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white text-sm font-semibold px-4 py-1 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="relative z-10" style={{ transform: 'translateZ(30px)' }}>
                <h3 className="text-2xl font-bold mb-2 text-[var(--text-primary)]">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-5xl font-bold text-[var(--text-primary)]">{plan.price}</span>
                  <span className="text-[var(--text-secondary)]">{plan.period}</span>
                </div>
                <p className="text-[var(--text-secondary)] mb-6 text-sm">{plan.description}</p>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#6366f1] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--text-secondary)] text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white hover:opacity-90 shadow-lg shadow-[#6366f1]/30'
                      : 'bg-[var(--border-color)] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                  }`}
                  style={{ transform: 'translateZ(20px)' }}
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;