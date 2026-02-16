import React from 'react';
import { Instagram, Twitter, Linkedin, Youtube, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur-md pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          <div className="text-center md:text-left">
             <h2 className="text-2xl font-bold tracking-tighter mb-2">
              AJZAL<span className="text-purple-500">.</span>M
            </h2>
            <p className="text-white/40 text-sm">Visual Stories That Move.</p>
          </div>

          <div className="flex gap-4">
            {[Instagram, Twitter, Linkedin, Youtube].map((Icon, index) => (
              <a 
                key={index}
                href="#"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:text-white hover:bg-purple-600 hover:shadow-[0_0_15px_rgba(147,51,234,0.5)] transition-all duration-300"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-sm font-medium text-white/50 hover:text-white transition-colors"
          >
            Back to Top
            <span className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 text-xs text-white/30">
          <p>© 2024 Ajzal M. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;