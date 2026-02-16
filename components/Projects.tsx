import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, Pause } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Project One",
    category: "Video Editing",
    video: "/project-1.mp4",
    color: "from-purple-500 to-indigo-500"
  },
  {
    id: 2,
    title: "Project Two",
    category: "Visual Storytelling",
    video: "/project-2.mp4",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 3,
    title: "Project Three",
    category: "Apple Style Video Editing",
    video: "/project-3.mp4",
    color: "from-emerald-500 to-teal-500"
  }
];

const Projects: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState<number | null>(null);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
    setIsPlaying(null);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setIsPlaying(null);
  };

  // Determine visible slides: previous, current, next
  const getSlideStyles = (index: number) => {
    const isActive = index === activeIndex;
    const isPrev = index === (activeIndex - 1 + projects.length) % projects.length;
    const isNext = index === (activeIndex + 1) % projects.length;

    if (isActive) return "z-20 scale-100 opacity-100 translate-x-0";
    if (isPrev) return "z-10 scale-90 opacity-60 -translate-x-3/4 blur-[2px]";
    if (isNext) return "z-10 scale-90 opacity-60 translate-x-3/4 blur-[2px]";
    return "z-0 scale-75 opacity-0 hidden"; // Hide others
  };

  const togglePlay = (index: number) => {
    if (isPlaying === index) {
      setIsPlaying(null);
      const video = document.getElementById(`video-${index}`) as HTMLVideoElement;
      if (video) video.pause();
    } else {
      setIsPlaying(index);
      const video = document.getElementById(`video-${index}`) as HTMLVideoElement;
      if (video) {
        video.currentTime = 0;
        video.play();
      }
    }
  };

  return (
    <section id="projects" className="py-20 md:py-32 overflow-hidden bg-black relative">
      <div className="container mx-auto px-6 relative z-10">

        {/* Header Section */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-2 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            <span className="text-purple-400 font-medium uppercase tracking-wider text-sm">Work</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400 max-w-3xl mx-auto leading-tight"
          >
            Explore our video editing <br className="hidden md:block" /> work and projects
          </motion.h2>
        </div>

        {/* Carousel Section */}
        <div className="relative h-[500px] md:h-[600px] flex items-center justify-center perspective-1000">

          {/* Navigation Buttons - Desktop */}
          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-4 lg:left-20 z-30 w-12 h-12 rounded-full bg-purple-600/20 hover:bg-purple-600 items-center justify-center transition-all duration-300 border border-purple-500/30 backdrop-blur-sm group"
          >
            <ArrowLeft className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-4 lg:right-20 z-30 w-12 h-12 rounded-full bg-purple-600/20 hover:bg-purple-600 items-center justify-center transition-all duration-300 border border-purple-500/30 backdrop-blur-sm group"
          >
            <ArrowRight className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
          </button>

          {/* Cards */}
          <div className="relative w-full max-w-md h-full flex items-center justify-center">
            {projects.map((project, index) => {
              const styles = getSlideStyles(index);
              const isActive = index === activeIndex;

              return (
                <motion.div
                  key={project.id}
                  className={`absolute w-full h-[80%] md:h-[90%] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 ease-out border border-white/10 ${styles}`}
                  initial={false}
                  onClick={() => isActive && togglePlay(index)}
                >
                  <div className="relative w-full h-full bg-gray-900 group">
                    {/* Video / Thumbnail */}
                    <div className="absolute inset-0 bg-black">
                      <video
                        id={`video-${index}`}
                        src={`${project.video}#t=0.001`}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        playsInline
                        loop
                        muted={false}
                        preload="metadata"
                        onEnded={() => setIsPlaying(null)}
                      />
                    </div>

                    {/* Overlay Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90 transition-opacity duration-300 ${isPlaying === index ? 'opacity-0' : 'opacity-100'}`} />

                    {/* Content */}
                    <div className={`absolute bottom-0 left-0 right-0 p-8 transform transition-all duration-300 ${isPlaying === index ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 bg-gradient-to-r ${project.color} text-white`}>
                        {project.category}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    </div>

                    {/* Play Button Overlay */}
                    <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${isPlaying === index ? 'opacity-0 scale-150 pointer-events-none' : 'opacity-100 group-hover:scale-110'}`}>
                      <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                        <Play className="w-6 h-6 text-white ml-1 fill-white" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Navigation */}
          <div className="absolute bottom-0 left-0 right-0 flex justify-center gap-4 md:hidden pb-4">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-purple-600/20 hover:bg-purple-600 flex items-center justify-center transition-all border border-purple-500/30"
            >
              <ArrowLeft className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-purple-600/20 hover:bg-purple-600 flex items-center justify-center transition-all border border-purple-500/30"
            >
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;