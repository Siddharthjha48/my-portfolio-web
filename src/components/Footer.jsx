import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 border-t border-white/5 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="text-gray-500 text-sm font-medium">
          © {new Date().getFullYear()} Siddharth Jha. All rights reserved.
        </div>

        <div className="flex items-center gap-1 text-sm text-gray-400">
          <span>Crafted with</span>
          <Heart className="w-4 h-4 text-red-500 animate-pulse fill-red-500" />
          <span>using React & GSAP</span>
        </div>

        <button 
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        
      </div>
    </footer>
  );
};

export default Footer;
