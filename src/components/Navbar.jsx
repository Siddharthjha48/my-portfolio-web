import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const navRef = useRef(null);
  const [isOpen, setIsOpen] = React.useState(false);

  useEffect(() => {
    gsap.fromTo(navRef.current, 
      { y: -100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  const links = ['About', 'Skills', 'Projects', 'Experience', 'Certifications'];

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      <div className="absolute inset-0 glass opacity-90 backdrop-blur-lg"></div>
      <div className="max-w-7xl mx-auto px-6 py-4 relative flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-heading font-bold tracking-tighter">
          <span className="text-white">Siddharth</span>
          <span className="text-primary">.</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300"
            >
              {link}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-5 py-2 rounded-full bg-primary/20 text-primary border border-primary/50 hover:bg-primary hover:text-white transition-all duration-300 text-sm font-medium shadow-[0_0_15px_rgba(168,85,247,0.4)]"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-gray-300 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-dark-bg/95 border-b border-white/10 backdrop-blur-xl md:hidden flex flex-col items-center py-6 gap-6">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`}
              className="text-lg font-medium text-gray-300 hover:text-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
