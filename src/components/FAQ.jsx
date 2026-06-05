import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    question: 'How fast can I get started with AIStudio?',
    answer: 'You can get started in minutes. Sign up, connect your data sources, and your first AI model will be ready within 24 hours. Most teams are fully operational within 2-3 days.',
  },
  {
    question: 'Do I need technical expertise to use AIStudio?',
    answer: 'No technical expertise required! Our platform is designed for non-technical users. The intuitive interface and pre-built templates make it easy to get started. Our support team is also available 24/7.',
  },
  {
    question: 'Is my data secure?',
    answer: 'Absolutely. We use enterprise-grade encryption (AES-256) for data at rest and TLS 1.3 for data in transit. We are SOC 2 Type II certified and comply with GDPR, HIPAA, and CCPA.',
  },
  {
    question: 'Can I integrate AIStudio with my existing tools?',
    answer: 'Yes! We offer native integrations with Slack, Salesforce, HubSpot, Google Workspace, Microsoft 365, and 100+ other tools via our API. Custom integrations are also supported.',
  },
  {
    question: 'What happens if I need to scale up?',
    answer: 'Scaling is instantaneous. You can upgrade your plan at any time, and your increased limits will be applied immediately. Our infrastructure automatically handles millions of requests without any downtime.',
  },
  {
    question: 'Do you offer a free trial?',
    answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required. You can also start with our free tier that includes 1,000 AI requests per month.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section id="faq" className="py-20 bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--text-primary)]">Frequently Asked Questions</h2>
          <p className="text-xl text-[var(--text-secondary)]">Everything you need to know</p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex justify-between items-center text-left hover:bg-[var(--bg-secondary)] transition-colors"
              >
                <span className="font-semibold text-[var(--text-primary)] text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-[#6366f1]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[var(--text-secondary)]" />
                )}
              </button>

              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 pb-4"
                >
                  <p className="text-[var(--text-secondary)] leading-relaxed">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;