import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah L.",
    role: "Marketing Director",
    text: "Ajzal transformed our brand's social media presence with his motion graphics. The engagement on our reels skyrocketed.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "David K.",
    role: "Content Creator",
    text: "Fast, professional, and incredibly creative. He understands the YouTube algorithm and edits for retention.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Michael T.",
    role: "Founder, TechFlow",
    text: "The promo video Ajzal created for our product launch was nothing short of cinematic. Highly recommended.",
    image: "https://randomuser.me/api/portraits/men/85.jpg"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="container mx-auto px-6 py-20 overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Client Love</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-6 justify-center">
        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            className="glass-panel p-8 rounded-2xl flex-1 min-w-[300px] relative hover:bg-white/10 transition-colors duration-300"
          >
            <Quote className="text-purple-500 mb-6 opacity-50" size={40} />
            <p className="text-lg text-white/80 mb-6 italic leading-relaxed">"{item.text}"</p>
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-purple-500/30"
              />
              <div>
                <h4 className="font-bold">{item.name}</h4>
                <p className="text-xs text-white/50 uppercase tracking-wider">{item.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;