import React from 'react';
import { motion } from 'framer-motion';
import { Video, Layers, PenTool, Zap, Aperture, Monitor } from 'lucide-react';

const skills = [
  { icon: Video, title: "Video Editing", desc: "Cinematic Edits, Reels, YouTube" },
  { icon: Zap, title: "Motion Graphics", desc: "Lyrics, Smooth Animations" },
  { icon: Layers, title: "After Effects", desc: "Liquid Glass, Track Matte" },
  { icon: PenTool, title: "Graphic Design", desc: "Brand Identity, Posters" },
  { icon: Aperture, title: "Visual Design", desc: "Photoshop & Illustrator" },
  { icon: Monitor, title: "VFX", desc: "UI-based Visual Effects" },
];

const Skills: React.FC = () => {
  return (
    <section className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">My Arsenal</h2>
        <p className="text-white/50">Tools & Technologies used to craft magic</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="group glass-panel p-8 rounded-2xl relative transition-all duration-300 hover:border-purple-500/30 hover:bg-white/10"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                <skill.icon className="text-white group-hover:text-purple-300" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">{skill.title}</h3>
              <p className="text-white/60 text-sm">{skill.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;