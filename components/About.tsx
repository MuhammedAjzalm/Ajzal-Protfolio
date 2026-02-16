import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="container mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden max-w-4xl mx-auto"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] -z-10" />

        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Hi, I'm <span className="text-purple-400">Ajzal.</span>
            </h2>
            <p className="text-lg md:text-xl leading-relaxed text-white/80">
              I am a 17-year-old creative professional specializing in <span className="text-white font-semibold">cinematic storytelling</span> and <span className="text-white font-semibold">high-impact visual design</span>.
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-white/80 mt-6">
              I combine motion graphics, brand strategy, and modern aesthetics to create powerful digital experiences for brands and creators.
            </p>
          </div>

          <div className="hidden md:block w-px h-32 bg-gradient-to-b from-transparent via-white/20 to-transparent" />

          <div className="flex-shrink-0 flex gap-8 md:flex-col md:gap-4 text-white/60 text-sm font-medium uppercase tracking-widest">
            <div>
              <span className="block text-white text-2xl font-bold">17</span>
              Years Old
            </div>
            <div>
              <span className="block text-white text-2xl font-bold">India</span>
              Based
            </div>
            <div>
              <span className="block text-white text-2xl font-bold">3+</span>
              Years Exp
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;