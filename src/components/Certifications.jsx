import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certData = [
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "GOOGLE",
    date: "Issued recently",
    image: "/assets/certificates/google.png",
    link: "https://drive.google.com/file/d/1broQzBh6ks0JZJxCfWrmyDo6GzLRW1RA/view?usp=sharing"
  },
  {
    title: "TCP/IP Advanced Topics",
    issuer: "UNIVERSITY OF COLORADO",
    date: "Issued recently",
    image: "/assets/certificates/colorado.png",
    link: "https://drive.google.com/file/d/1le-wPSXB9styYF6HkDn01lDXRiqT1m-d/view?usp=sharing"
  },
  {
    title: "Full Stack Web Development",
    issuer: "CIPHERSCHOOLS",
    date: "Issued recently",
    image: "/assets/certificates/cipher.png",
    link: "https://drive.google.com/file/d/1vGWfJvjkOU9iiHwCRFVEo4ZcyyQKlj2O/view?usp=sharing"
  }
];

const Certifications = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(cardsRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%'
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="certifications" className="py-24 px-6 relative z-10 border-t border-white/5 bg-transparent">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Professional <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Official recognitions of my technical skills and continuous learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certData.map((cert, idx) => (
            <div 
              key={idx}
              ref={el => cardsRef.current[idx] = el}
              className="glass rounded-2xl overflow-hidden flex flex-col group hover:-translate-y-2 transition-transform duration-300 border border-white/10 hover:border-white/20"
            >
              {/* Image Thumbnail */}
              <div className="w-full h-48 sm:h-56 overflow-hidden relative bg-dark-bg/80 border-b border-white/5">
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent z-10" />
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow bg-white/[0.02]">
                <h3 className="text-xl md:text-2xl font-bold font-heading text-white leading-snug mb-3 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                
                <div className="mb-2">
                  <span className="text-sm font-bold tracking-widest text-[#d4af37] uppercase">
                    {cert.issuer}
                  </span>
                </div>
                
                <div className="mb-8">
                  <span className="text-sm text-gray-500 font-medium">
                    {cert.date}
                  </span>
                </div>

                {/* Download Button */}
                <div className="mt-auto pt-4 border-t border-white/10">
                  <a 
                    href={cert.link} 
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl border border-white/10 text-sm font-semibold tracking-wide text-gray-300 hover:text-white hover:bg-white/5 hover:border-white/30 transition-all group/btn"
                  >
                    <Download className="w-4 h-4 group-hover/btn:-translate-y-0.5 transition-transform" />
                    DOWNLOAD CERTIFICATE
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
