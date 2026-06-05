import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useRef } from 'react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at TechStart',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face',
    content: 'AIStudio transformed our business. We reduced customer support costs by 60% and improved response times dramatically.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'CTO at DataFlow',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    content: 'The AI models are incredibly accurate. We processed 10M+ documents in the first month with 99.8% accuracy.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Product Manager at CloudCo',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    content: 'Implementation was straightforward. Our team was up and running in just 2 days. The ROI was immediate.',
    rating: 5,
  },
];

const Testimonials = () => {
  const isHovered = useRef(false);

  return (
    <section 
      id="testimonials" 
      className="py-20 bg-[var(--bg-secondary)] overflow-hidden transition-colors duration-300"
      onMouseEnter={() => { isHovered.current = true; }}
      onMouseLeave={() => { isHovered.current = false; }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--text-primary)]">Loved by Teams</h2>
          <p className="text-xl text-[var(--text-secondary)]">See what our customers say</p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          <div 
            className="flex gap-8 animate-carousel-slide"
            style={{
              animation: isHovered.current ? 'none' : 'carouselSlide 20s linear infinite',
            }}
            onMouseEnter={() => { isHovered.current = true; }}
            onMouseLeave={() => { isHovered.current = false; }}
          >
            {/* Original Testimonials */}
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full md:w-[400px] p-6 bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] hover:border-[#6366f1]/50 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                <p className="text-[var(--text-secondary)] mb-6 text-lg">"{testimonial.content}"</p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-[#6366f1]"
                  />
                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)]">{testimonial.name}</h4>
                    <p className="text-sm text-[var(--text-secondary)]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Duplicate Testimonials for Seamless Loop */}
            {testimonials.map((testimonial, index) => (
              <div
                key={`dup-${index}`}
                className="flex-shrink-0 w-full md:w-[400px] p-6 bg-[var(--card-bg)] rounded-xl border border-[var(--border-color)] hover:border-[#6366f1]/50 transition-colors"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                <p className="text-[var(--text-secondary)] mb-6 text-lg">"{testimonial.content}"</p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-[#6366f1]"
                  />
                  <div>
                    <h4 className="font-semibold text-[var(--text-primary)]">{testimonial.name}</h4>
                    <p className="text-sm text-[var(--text-secondary)]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add CSS animation via inline style */}
      <style>{`
        @keyframes carouselSlide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-carousel-slide {
          display: flex;
          gap: 2rem;
          animation: carouselSlide 20s linear infinite;
        }
        
        .animate-carousel-slide:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;