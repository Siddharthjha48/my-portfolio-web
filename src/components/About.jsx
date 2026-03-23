import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Briefcase, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const el = sectionRef.current;
    
    gsap.fromTo(textRef.current.children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
        }
      }
    );

    gsap.fromTo(cardsRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el.querySelector('.cards-container'),
          start: 'top 85%',
        }
      }
    );
  }, []);

  const highlights = [
    {
      title: "Full Stack Development",
      desc: "Building end-to-end applications with the MERN stack (MongoDB, Express, React, Node.js) for scalable performance."
    },
    {
      title: "Backend Architecture",
      desc: "Structuring RESTful APIs and database schemas (Node/MongoDB) with a focus on quick query resolution and robust security models."
    },
    {
      title: "Interactive UIs",
      desc: "Architecting dynamic user interfaces using React, tailwind css, and modern animation libraries to ensure engaging user experiences."
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-32 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          
          <div ref={textRef} className="lg:w-1/2 space-y-8">
            <h2 className="text-3xl font-heading font-medium text-white mb-2">
              Background
            </h2>
            
            <div className="space-y-6 text-gray-400 font-sans leading-relaxed text-base">
              <p>
                I'm a Full Stack Developer currently completing my B.Tech in CSE. I specialize in the MERN stack, bridging the gap between robust backend systems and intuitive frontend interfaces.
              </p>
              <p>
                During my internship at Team Green, I was responsible for overhauling the UI/UX flows across key pages, managing API integrations, and improving application performance metrics significantly. 
              </p>
              <p>
                Whether it's designing complex data models in MongoDB, building secure REST APIs in Express/Node.js, or crafting scalable UIs with React, I enjoy solving problems across the entire stack.
              </p>
            </div>
            
            <div className="pt-6 grid grid-cols-2 gap-8 border-t border-white/5">
              <div className="space-y-1">
                <span className="block text-2xl font-mono text-white">15+</span>
                <span className="text-sm text-gray-500">Repositories pushed</span>
              </div>
              <div className="space-y-1">
                <span className="block text-2xl font-mono text-white">Top 24%</span>
                <span className="text-sm text-gray-500">LeetCode</span>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 cards-container flex flex-col gap-6 mt-12 lg:mt-0">
            {highlights.map((item, index) => (
              <div 
                key={index}
                ref={el => cardsRef.current[index] = el}
                className="pl-6 border-l border-white/10 hover:border-white/30 transition-colors will-change-transform"
              >
                <h3 className="text-lg font-heading text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
