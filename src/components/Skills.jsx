import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers, Database, Code, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "Frontend & Animation",
    icon: <Layers className="w-5 h-5 text-primary" />,
    skills: [
      { name: "React.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "HTML5/CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "GSAP", icon: "https://cdn.simpleicons.org/greensock/88CE02" }
    ]
  },
  {
    title: "Backend Services",
    icon: <Terminal className="w-5 h-5 text-secondary" />,
    skills: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "https://cdn.simpleicons.org/express/white" },
      { name: "PHP", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" },
      { name: "REST APIs", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
      { name: "JWT Auth", icon: "https://cdn.simpleicons.org/jsonwebtokens/white" }
    ]
  },
  {
    title: "Databases & Tools",
    icon: <Database className="w-5 h-5 text-green-400" />,
    skills: [
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" },
      { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
      { name: "Git/GitHub", icon: "https://cdn.simpleicons.org/github/white" },
      { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vitejs/vitejs-original.svg" }
    ]
  },
  {
    title: "Languages & Core",
    icon: <Code className="w-5 h-5 text-orange-400" />,
    skills: [
      { name: "C/C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
      { name: "Data Structures", icon: "https://cdn.simpleicons.org/thealgorithms/white" },
      { name: "System Design", icon: "https://cdn.simpleicons.org/diagramsdotnet/white" }
    ]
  }
];

const Skills = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const categoryRefs = useRef([]);

  useEffect(() => {
    // Header animation
    gsap.fromTo(headerRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: headerRef.current, start: 'top 85%' }
      }
    );

    // Categories grid animation
    gsap.fromTo(categoryRefs.current,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="py-24 px-6 relative z-10 bg-dark-bg/50">
      <div className="max-w-6xl mx-auto">
        
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit that allows me to build full-stack architectures, craft interactive UIs, and solve complex algorithms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <div 
              key={idx}
              ref={el => categoryRefs.current[idx] = el}
              className="glass rounded-2xl p-6 group hover:-translate-y-2 transition-transform duration-300 will-change-transform"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  {category.icon}
                </div>
                <h3 className="font-heading font-semibold text-white whitespace-nowrap">{category.title}</h3>
              </div>
              
              <ul className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-2 text-gray-300 bg-dark-bg/50 border border-white/10 px-3 py-2 rounded-xl group-hover:bg-white/5 group-hover:border-white/20 transition-all cursor-default">
                    {skill.icon && <img src={skill.icon} alt={skill.name} className="w-4 h-4 object-contain" />}
                    <span className="text-sm font-medium">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
