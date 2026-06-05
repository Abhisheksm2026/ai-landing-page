import { motion } from 'framer-motion';
import { Code2, Mail, Globe } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    product: ['Features', 'Pricing', 'API', 'Documentation'],
    company: ['About', 'Blog', 'Careers', 'Press'],
    resources: ['Community', 'Help Center', 'Partners', 'Status'],
    legal: ['Privacy', 'Terms', 'Cookie Policy', 'Security'],
  };

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl font-bold bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent animate-gradient-loop mb-4"
            >
              AIStudio
            </motion.div>
            <p className="text-[var(--text-secondary)] mb-6 max-w-sm">
              Transform your business with powerful AI tools. Build, deploy, and scale AI solutions in minutes.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[var(--border-color)] rounded-lg flex items-center justify-center hover:bg-[var(--bg-primary)] transition-colors"
                title="GitHub"
              >
                <Code2 className="w-5 h-5 text-[var(--text-secondary)]" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[var(--border-color)] rounded-lg flex items-center justify-center hover:bg-[var(--bg-primary)] transition-colors"
                title="Twitter"
              >
                <span className="text-[var(--text-secondary)] text-sm font-bold">X</span>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[var(--border-color)] rounded-lg flex items-center justify-center hover:bg-[var(--bg-primary)] transition-colors"
                title="LinkedIn"
              >
                <Globe className="w-5 h-5 text-[var(--text-secondary)]" />
              </a>
              <a 
                href="mailto:contact@aistudio.com"
                className="w-10 h-10 bg-[var(--border-color)] rounded-lg flex items-center justify-center hover:bg-[var(--bg-primary)] transition-colors"
                title="Email"
              >
                <Mail className="w-5 h-5 text-[var(--text-secondary)]" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h4 className="font-semibold text-[var(--text-primary)] mb-4 capitalize">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[var(--text-secondary)] hover:text-[#6366f1] transition-colors text-sm">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-[var(--border-color)] pt-8 text-center">
          <p className="text-[var(--text-secondary)] text-sm opacity-70">
            © 2026 AIStudio. All rights reserved. Built with ❤️ for the AI revolution.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;