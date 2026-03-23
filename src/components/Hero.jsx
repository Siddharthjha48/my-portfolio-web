import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Github, Download } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
  const containerRef = useRef(null);
  const badgeRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const blobRef1 = useRef(null);
  const blobRef2 = useRef(null);
  
  // Profile specific refs
  const profileContainerRef = useRef(null);
  const profileImageRef = useRef(null);
  const profileBorderRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Text animations (Left side) - Snappier timing
    tl.fromTo(badgeRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' })
      .fromTo(title1Ref.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.2')
      .fromTo(title2Ref.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.4')
      .fromTo(descRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.4')
      .fromTo(buttonsRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.4');

    // Profile animations (Right side)
    tl.fromTo(profileContainerRef.current, 
        { x: 30, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 0.8, ease: 'power4.out' }, 
        '-=0.8'
      )
      .fromTo(profileBorderRef.current,
        { scale: 0.9, opacity: 0, rotation: -5 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: 'elastic.out(1, 0.5)' },
        '-=0.6'
      )
      .fromTo(profileImageRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'power2.out' },
        '-=0.8'
      );

    // Continuous floating animation for the profile container
    gsap.to(profileContainerRef.current, {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: 1 // Start floating after entrance
    });

    // Ambient background blob animations
    gsap.to(blobRef1.current, {
      x: '5vw',
      y: '5vh',
      rotation: 360,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
    
    gsap.to(blobRef2.current, {
      x: '-5vw',
      y: '-5vh',
      rotation: -360,
      duration: 25,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20"
      id="home"
    >
      {/* Background glowing blobs: removed mix-blend-screen for huge performance gains */}
      <div 
        ref={blobRef1} 
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[80px] -z-10 will-change-transform"
      ></div>
      <div 
        ref={blobRef2} 
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] -z-10 will-change-transform"
      ></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10 w-full">
        
        {/* Left Side: Content */}
        <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
          
          {/* Status Tracker */}
          <div ref={badgeRef} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-gray-400 font-mono">Status: Building full-stack web apps</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-[5rem] xl:text-[6rem] font-heading font-semibold mb-6 tracking-tight leading-[1.1]">
            <div ref={title1Ref} className="text-gray-400">Siddharth Jha.</div>
            <div ref={title2Ref} className="mt-2 text-white text-3xl md:text-5xl lg:text-5xl h-20 md:h-24">
              <TypeAnimation
                sequence={[
                  'Full Stack Developer.',
                  1000,
                  'MERN Stack Developer.',
                  1000,
                  'UI/UX Enthusiast.',
                  1000,
                  'Problem Solver.',
                  1000
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>
          </h1>

          {/* Short Description */}
          <div ref={descRef} className="text-lg text-gray-400 max-w-xl mb-12 font-sans leading-relaxed space-y-4">
            <p>
              I build scalable, interactive web platforms using the MERN Stack (MongoDB, Express, React, Node.js) and modern tools like TailwindCSS.
            </p>
            <p className="text-gray-500 text-base">
              Focused on robust backend architectures, dynamic frontends, and clean code. Based in India.
            </p>
          </div>

          {/* CTA Buttons */}
          <div ref={buttonsRef} className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a 
              href="https://github.com/Siddharthjha48" 
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/20 text-white font-medium rounded-lg hover:bg-white hover:text-dark-bg transition-all group"
            >
              <Github className="w-5 h-5 transition-transform" />
              <span>GitHub</span>
            </a>
            <a 
              href="https://drive.google.com/file/d/1KHoVseh6_IRUWtUZukxxQwq0bSEM_tcN/view?usp=sharing" 
              download="Siddharth_Jha_CV.pdf"
              target='_blank'
              className="flex items-center gap-2 px-6 py-3 bg-white text-dark-bg font-medium rounded-lg hover:bg-white/90 transition-all group border border-white"
            >
              <Download className="w-5 h-5 transition-transform group-hover:-translate-y-1" />
              <span>Download CV</span>
            </a>
          </div>
        </div>

        {/* Right Side: Animated Profile Image */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-16 lg:mt-0 perspective-1000">
          <div ref={profileContainerRef} className="relative w-72 h-72 md:w-96 md:h-96 will-change-transform">
            
            {/* Decorative animated border element */}
            <div 
              ref={profileBorderRef}
              className="absolute inset-[-1.5rem] md:inset-[-2rem] border-2 border-primary/30 rounded-[2rem] md:rounded-[3rem] -z-10 rotate-6"
            />
            <div className="absolute inset-[-1rem] md:inset-[-1rem] border border-white/10 rounded-[2rem] md:rounded-[3rem] -z-10 -rotate-3 bg-white/[0.02] backdrop-blur-xl" />

            <div className="w-full h-full rounded-3xl md:rounded-[2.5rem] overflow-hidden relative border border-white/20 shadow-2xl bg-dark-bg">
              {/* Actual user profile image */}
              <div ref={profileImageRef} className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/images/profile.jpeg')" }}>
                {/* Subtle overlay for better blending with the dark theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 via-transparent to-transparent"></div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
