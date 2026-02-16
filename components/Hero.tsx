import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Play, MessageCircle } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
      <div className="container mx-auto flex flex-col items-center text-center z-10">

        {/* Profile Image with Rim Light */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-32 h-32 md:w-40 md:h-40 mb-8 rounded-full p-[2px] bg-gradient-to-tr from-purple-500 via-white/50 to-transparent"
        >
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-black/50 relative group cursor-pointer">
            <img
              src="/profile.png"
              alt="Ajzal M"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "https://picsum.photos/id/64/400/400";
              }}
            />
            <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          {/* Glowing blur behind image */}
          <div className="absolute -inset-4 bg-purple-500/30 blur-2xl -z-10 rounded-full" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          Crafting Visual
          <br />
          <span className="text-gradient">Stories That Move.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mb-10"
        >
          Cinematic Video Editing | Motion Graphics | Brand Identity Design
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#projects"
            className="group relative px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600/0 via-purple-600/30 to-purple-600/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <span className="relative font-semibold text-white">View My Work</span>
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 px-8 py-3.5 rounded-full text-white/80 hover:text-white transition-colors"
          >
            <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
              <MessageCircle size={16} />
            </span>
            <span className="font-medium">Contact Now</span>
          </a>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, delay: 1, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
      >
        <ArrowDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;