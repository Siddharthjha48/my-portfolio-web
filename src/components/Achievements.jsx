import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Trophy, Award, BookOpen, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Achievements = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo('.ach-item',
      { x: -30, opacity: 0 },
      {
        x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
      }
    );
  }, []);

  const items = [
    {
      icon: <Trophy className="w-6 h-6 text-yellow-400" />,
      title: "Top 24% Global Ranking",
      subtitle: "LeetCode",
      desc: "Max contest rating of 1,595 securing Global Rank 972 among 30,000+ participants."
    },
    {
      icon: <Star className="w-6 h-6 text-blue-400" />,
      title: "Participated in 8 Competitive Contests",
      subtitle: "CodeChef",
      desc: "Achieved highest rating of 1290 across these competitive programming contests.",
      image: "codechef-graph"
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "6th Position (Team Lead)",
      subtitle: "Code-E-Haunt Hackathon",
      desc: "Led the 24-hour development to solve a high-impact technical challenge."
    },
    {
      icon: <BookOpen className="w-6 h-6 text-emerald-400" />,
      title: "Advanced Certifications",
      subtitle: "Google, Univ. of Colorado & CipherSchools",
      desc: "Earned certifications in Full Stack Web Development, The Bits and Bytes of Computer Networking, and TCP/IP Advanced Topics."
    }
  ];

  return (
    <section ref={sectionRef} id="experience" className="py-24 px-6 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Experience & <span className="text-gradient">Achievements</span>
          </h2>
        </div>

        <div className="relative border-l border-white/10 md:ml-6 ml-4">
          {items.map((item, index) => (
            <div key={index} className="ach-item relative pl-10 md:pl-16 mb-12 last:mb-0 group will-change-transform">
              {/* Timeline Dot */}
              <div className="absolute left-[-20px] top-0 w-10 h-10 rounded-full bg-dark-bg border border-white/20 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.2)] group-hover:border-primary transition-colors">
                {item.icon}
              </div>
              
              <div className="glass p-6 md:p-8 rounded-2xl hover:bg-white/[0.08] transition-all transform group-hover:scale-[1.02] duration-300">
                <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-2 block">{item.subtitle}</span>
                <h3 className="text-xl md:text-2xl font-bold font-heading text-white mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">{item.desc}</p>
                {item.image === "codechef-graph" && (
                   <div className="mt-6 rounded-xl overflow-hidden border border-white/10 shadow-lg bg-white/5 p-2">
                     <img 
                       src="https://codechef_shared.s3.amazonaws.com/download/users/profile/rich_glade_78.png" 
                       alt="CodeChef Rating Graph" 
                       className="w-full h-auto rounded-lg opacity-90 hover:opacity-100 transition-opacity"
                       onError={(e) => {
                         // Fallback if direct image linking is blocked, use a proxy or placeholder or just hide
                         e.target.style.display = 'none';
                         e.target.parentElement.innerHTML = '<div class="text-xs text-center text-gray-500 py-4">Live rating graph enabled. Check CodeChef profile for updates.</div>'
                       }}
                     />
                   </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
