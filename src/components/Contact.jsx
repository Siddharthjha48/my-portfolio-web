import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Send, Linkedin, Github, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.fromTo('.contact-anim',
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} id="contact" className="py-24 px-6 relative z-10 bg-dark-bg/80 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        
        <div className="md:w-1/2 contact-anim">
          <h2 className="text-3xl lg:text-5xl font-heading font-medium mb-6 text-white text-balance">
            Let's build something.
          </h2>
          <p className="text-base text-gray-400 mb-12 max-w-sm leading-relaxed">
            I'm currently looking for new opportunities. If you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="space-y-6">
            <a href="mailto:siddharthjha79348@gmail.com" className="flex items-center gap-4 text-gray-400 hover:text-white group transition-colors">
              <Mail className="w-5 h-5" />
              <span className="text-sm font-mono">siddharthjha79348@gmail.com</span>
            </a>
            
            <a href="tel:+919508612405" className="flex items-center gap-4 text-gray-400 hover:text-white group transition-colors">
              <Phone className="w-5 h-5" />
              <span className="text-sm font-mono">+91 9508612405</span>
            </a>
            
            <div className="flex gap-6 pt-6 -ml-2">
              <a href="https://linkedin.com/in/siddharth-jha-aaa768295" target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com/Siddharthjha48" target="_blank" rel="noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="md:w-[55%] contact-anim">
          <form className="bg-white/[0.02] border border-white/5 p-8 md:p-10 rounded-2xl space-y-6">
            
            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-gray-500">Your Name</label>
              <input type="text" id="name" placeholder="Siddharth Jha" className="w-full bg-transparent border-b border-white/10 px-0 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-white transition-colors" />
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-gray-500">Your Email</label>
              <input type="email" id="email" placeholder="hello@example.com" className="w-full bg-transparent border-b border-white/10 px-0 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-white transition-colors" />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-gray-500">Message</label>
              <textarea id="message" rows="4" placeholder="How can I help you?" className="w-full bg-transparent border-b border-white/10 px-0 py-3 text-white placeholder-gray-700 focus:outline-none focus:border-white transition-colors resize-none"></textarea>
            </div>

            <button type="button" className="group mt-4 px-6 py-3 bg-white text-dark-bg font-medium rounded text-sm hover:bg-gray-200 transition-colors flex items-center gap-2">
              Send Message
              <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
