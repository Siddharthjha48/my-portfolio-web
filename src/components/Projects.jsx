import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projectsData = [
  {
    title: "SpendSuite",
    subtitle: "Real-time Expense Tracker",
    problem: "Needed a financial dashboard that could handle rapid, concurrent updates without UI stutter while enforcing strict API rate limits.",
    solution: "Used Recharts for lightweight data visualization on the frontend, and built an Express gateway limiting brute-force attempts to 400/hour. Leveraged MongoDB aggregations to calculate KPIs like daily spend dynamically.",
    tech: ["React.js", "Node.js", "MongoDB", "TailwindCSS", "Recharts"],
    github: "https://github.com/Siddharthjha48/SpendSuite",
    live: "#",
    image: "/assets/projects/spendsuite.png",
    color: "from-blue-500/20 to-purple-500/20"
  },
  {
    title: "Careerflow",
    subtitle: "Job Board Platform",
    problem: "Recruiters struggled with unauthorized access risks and slow file handling for thousands of applicant resumes.",
    solution: "Instituted an RBAC system with JWT middleware for strict data isolation. Built a robust upload pipeline via Multer enabling 99.9% uptime for file handling, and engineered query schemas that reduced applicant filtering times by 40%.",
    tech: ["React.js", "Express", "MongoDB", "JWT Auth", "Multer"],
    github: "https://github.com/Siddharthjha48/Careerflow",
    live: "#",
    image: "/assets/projects/careerflow.png",
    color: "from-emerald-500/20 to-teal-500/20"
  },
  {
    title: "Grocery Suggestion App",
    subtitle: "Smart Recipe Assistant",
    problem: "Users were abandoning the platform due to irrelevant recipe suggestions and complex manual lists.",
    solution: "Refactored the recommendation algorithms using collaborative filtering, boosting engagement by 15%. Structured a normalized MongoDB schema to handle complex many-to-many recipe relationships, improving query speeds by 30%.",
    tech: ["React.js", "Node.js", "TailwindCSS", "Vite"],
    github: "https://github.com/Siddharthjha48/Grocery-Suggestion-App",
    live: "#",
    image: "/assets/projects/grocery.png",
    color: "from-orange-500/20 to-red-500/20"
  }
];

const Projects = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const cards = gsap.utils.toArray('.project-row');
    
    cards.forEach((card, i) => {
      const textCol = card.querySelector('.project-text');
      const imgCol = card.querySelector('.project-image-container');
      const img = card.querySelector('.project-image');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        }
      });

      // Staggered entrance (snappier)
      tl.fromTo(textCol, 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      )
      .fromTo(imgCol,
        { scale: 0.95, opacity: 0, rotationY: i % 2 === 0 ? 10 : -10 },
        { scale: 1, opacity: 1, rotationY: 0, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );

      // Parallax effect on the image itself
      gsap.to(img, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: imgCol,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    });
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-32 px-6 relative z-10 border-t border-white/5 bg-transparent overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[80px] pointer-events-none will-change-transform"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="mb-24 md:text-center">
          <h2 className="text-4xl md:text-6xl font-heading font-semibold text-white mb-6">Selected Work</h2>
          <p className="text-lg text-gray-400 font-sans max-w-2xl md:mx-auto">
            Recent projects focusing on full-stack architecture, performance, and user experience.
          </p>
        </div>

        <div className="flex flex-col gap-32" ref={wrapperRef}>
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={index}
                className={`project-row group relative flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center perspective-1000`}
              >
                
                {/* Project Info (Text Col) */}
                <div className="project-text w-full lg:w-1/2 space-y-8 relative z-10">
                  <div className="space-y-2">
                    <span className="text-primary font-mono text-sm tracking-wider uppercase backdrop-blur-md px-3 py-1 bg-primary/10 rounded-full border border-primary/20 inline-block mb-2">Project 0{index + 1}</span>
                    <h3 className="text-3xl md:text-4xl font-heading font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-xl text-gray-400 font-sans">{project.subtitle}</p>
                  </div>
                  
                  <div className="space-y-6 text-base text-gray-300 leading-relaxed bg-white/5 p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-sm relative overflow-hidden">
                     {/* Subtle gradient glow inside card */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} blur-[50px] -z-10 rounded-full opacity-50`}></div>
                    
                    <div>
                      <strong className="text-white font-semibold font-heading block mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span> Challenge
                      </strong> 
                      <p className="text-gray-400">{project.problem}</p>
                    </div>
                    <div>
                      <strong className="text-white font-semibold font-heading block mb-2 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> Implementation
                      </strong> 
                      <p className="text-gray-400">{project.solution}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="px-3 py-1.5 text-xs font-mono text-gray-300 bg-dark-bg rounded-lg border border-white/10 hover:border-primary/50 hover:text-white transition-colors cursor-default">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6 pt-4">
                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-primary transition-colors group/link">
                      <Github className="w-5 h-5 group-hover/link:-translate-y-1 transition-transform" /> Code
                    </a>
                  </div>
                </div>

                {/* Project Image (Visual Col) */}
                <div className="project-image-container w-full lg:w-1/2 relative group/image cursor-pointer will-change-transform">
                  {/* Decorative background blur */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} blur-[60px] opacity-20 group-hover/image:opacity-40 transition-opacity duration-700`}></div>
                  
                  {/* Image wrapper with glass border */}
                  <div className="relative w-full aspect-[4/3] rounded-2xl md:rounded-[2rem] overflow-hidden border border-white/15 bg-[#0a0a0a] shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform-style-3d group-hover/image:border-white/30 transition-colors duration-500">
                    
                    {/* Browser-like Header */}
                    <div className="absolute top-0 left-0 w-full h-10 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2 z-20 backdrop-blur-md">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-400/80"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400/80"></div>
                      </div>
                      <div className="mx-auto w-1/2 h-5 bg-white/5 rounded text-[10px] text-center text-gray-500 font-mono flex items-center justify-center border border-white/5">
                        {project.title.toLowerCase().replace(/\s+/g, '-')}.com
                      </div>
                    </div>

                    {/* Actual Image container with overflow hidden for parallax */}
                    <div className="absolute top-10 left-0 w-full h-[calc(100%-40px)] overflow-hidden">
                      <div 
                        className="project-image w-full h-[130%] bg-cover bg-center rounded-b-2xl md:rounded-b-[2rem] opacity-90 group-hover/image:opacity-100 transition-opacity duration-500 -mt-[15%]"
                        style={{ backgroundImage: `url(${project.image})` }}
                      ></div>
                    </div>

                  </div>
                </div>
                
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Projects;
