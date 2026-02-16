import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const services = [
  {
    id: "01",
    title: "YouTube & Content Editing",
    desc: "High-retention editing style optimized for YouTube growth. Including pacing, sound design, and storytelling."
  },
  {
    id: "02",
    title: "Reels & Shorts Production",
    desc: "Fast-paced, engaging vertical content designed to stop the scroll. Captions, effects, and trending audio integration."
  },
  {
    id: "03",
    title: "Motion Graphics Animation",
    desc: "Custom animations, kinetic typography, and visual effects that elevate your brand's production value."
  },
  {
    id: "04",
    title: "Brand Identity Design",
    desc: "Complete visual identity packages including logos, color palettes, and typography systems for modern brands."
  }
];

const Services: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>("01");

  return (
    <section id="services" className="container mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 sticky top-32"
          >
            Services<br />
            <span className="text-purple-500 text-2xl md:text-3xl block mt-2 font-light tracking-wide">
              What I bring to the table
            </span>
          </motion.h2>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-4">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setActiveId(activeId === service.id ? null : service.id)}
              className={`glass-panel rounded-2xl p-6 md:p-8 cursor-pointer transition-all duration-500 ${
                activeId === service.id ? 'bg-white/10 border-purple-500/30' : 'hover:bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <span className={`text-xl font-mono ${activeId === service.id ? 'text-purple-400' : 'text-white/30'}`}>
                    {service.id}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold">{service.title}</h3>
                </div>
                <div className={`p-2 rounded-full bg-white/5 transition-transform duration-300 ${activeId === service.id ? 'rotate-45' : ''}`}>
                  {activeId === service.id ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </div>
              
              <AnimatePresence>
                {activeId === service.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pt-6 pl-12 text-white/70 text-lg leading-relaxed border-t border-white/10 mt-6">
                      {service.desc}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;