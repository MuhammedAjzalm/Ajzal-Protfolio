import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Volume2, VolumeX } from 'lucide-react';

const Showreel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  // Parallax effect for the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  // Simulate video play on hover/scroll interaction
  const togglePlay = () => {
    // In a real scenario, this would play the video
    setIsPlaying(!isPlaying);
  };

  return (
    <section id="showreel" ref={containerRef} className="py-20 px-6">
      <motion.div 
        style={{ scale, opacity }}
        className="container mx-auto relative rounded-3xl overflow-hidden shadow-2xl shadow-purple-900/20 aspect-video group"
      >
        {/* Placeholder for video - simulating a dark cinematic video thumbnail */}
        <div className="absolute inset-0 bg-gray-900">
           <img 
            src="https://picsum.photos/id/15/1920/1080" 
            alt="Showreel Thumbnail" 
            className="w-full h-full object-cover opacity-60"
          />
           {/* Scanlines overlay */}
           <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
        </div>

        {/* Controls Overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/10 transition-colors duration-500">
          <button 
            onClick={togglePlay}
            className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 group-hover:bg-purple-600/80 group-hover:border-purple-500"
          >
            <Play size={32} fill="currentColor" className="ml-1" />
          </button>
        </div>

        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 z-20">
          <h3 className="text-2xl md:text-4xl font-bold mb-2">2024 Showreel</h3>
          <p className="text-white/70">A compilation of my best motion work</p>
        </div>

        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-20 p-3 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/60 transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </motion.div>
    </section>
  );
};

export default Showreel;